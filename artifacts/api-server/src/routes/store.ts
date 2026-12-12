import { Router, type IRouter } from "express";
import Stripe from "stripe";
import {
  CreateStoreCheckoutSessionBody,
  GetStoreCheckoutSessionParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const products = {
  postcards: { priceIdEnv: "STRIPE_PRICE_POSTCARDS", expectedAmount: 1800 },
  "sadu-magnet": { priceIdEnv: "STRIPE_PRICE_SADU_MAGNET", expectedAmount: 2900 },
  "pearl-keychain": { priceIdEnv: "STRIPE_PRICE_PEARL_KEYCHAIN", expectedAmount: 4500 },
  "dhow-keepsake": { priceIdEnv: "STRIPE_PRICE_DHOW_KEEPSAKE", expectedAmount: 6800 },
} as const;

type ProductId = keyof typeof products;

function getReturnOrigin(): string | null {
  const configured = process.env.STORE_RETURN_ORIGIN;
  if (!configured) return null;

  try {
    const url = new URL(configured);
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      (url.protocol === "http:" && url.hostname !== "localhost")
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function isCheckoutConfigured(): boolean {
  return process.env.SOUVENIR_CHECKOUT_ENABLED === "true"
    && Boolean(process.env.STRIPE_SECRET_KEY)
    && Boolean(getReturnOrigin())
    && Object.values(products).every(({ priceIdEnv }) => Boolean(process.env[priceIdEnv]));
}

function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) throw new Error("Stripe secret key is not configured");
  return new Stripe(secretKey);
}

router.get("/store/checkout", (_req, res) => {
  res.json({ enabled: isCheckoutConfigured() });
});

router.post("/store/checkout-sessions", async (req, res): Promise<void> => {
  const parsed = CreateStoreCheckoutSessionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid cart" });
    return;
  }

  if (!isCheckoutConfigured()) {
    res.status(503).json({ error: "Checkout is not configured" });
    return;
  }

  const ids = parsed.data.items.map((item) => item.productId);
  if (new Set(ids).size !== ids.length) {
    res.status(400).json({ error: "Cart contains duplicate products" });
    return;
  }

  const stripe = getStripe();
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const item of parsed.data.items) {
    const productId = item.productId as ProductId;
    const productConfig = products[productId];
    const priceId = process.env[productConfig.priceIdEnv];
    if (!priceId) {
      res.status(503).json({ error: "Checkout is not configured" });
      return;
    }

    const price = await stripe.prices.retrieve(priceId);
    if (
      !price.active ||
      price.currency !== "aed" ||
      price.unit_amount !== productConfig.expectedAmount ||
      price.type !== "one_time"
    ) {
      req.log.error({ productId }, "Configured Stripe price does not match the souvenir catalog");
      res.status(503).json({ error: "Checkout price configuration is invalid" });
      return;
    }

    lineItems.push({ price: price.id, quantity: item.quantity });
  }

  const returnOrigin = getReturnOrigin();
  if (!returnOrigin) {
    res.status(503).json({ error: "Checkout return URL is not configured" });
    return;
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${returnOrigin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${returnOrigin}/?checkout=cancelled`,
  });

  if (!session.url) {
    res.status(502).json({ error: "Stripe did not return a checkout URL" });
    return;
  }

  res.json({ url: session.url });
});

router.get("/store/checkout-sessions/:sessionId", async (req, res): Promise<void> => {
  const parsed = GetStoreCheckoutSessionParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid checkout session" });
    return;
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    res.status(503).json({ error: "Checkout is not configured" });
    return;
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(parsed.data.sessionId);
    res.json({ paymentStatus: session.payment_status });
  } catch (error) {
    if (error instanceof Stripe.errors.StripeInvalidRequestError) {
      res.status(404).json({ error: "Checkout session not found" });
      return;
    }
    throw error;
  }
});

export default router;
