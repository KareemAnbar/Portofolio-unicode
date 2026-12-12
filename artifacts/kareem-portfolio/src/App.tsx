import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import './souvenir-store.css';
import { ArrowDown, ArrowUpRight, AtSign, Mail, MapPin, Menu, Moon, Phone, Send, Sun, X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

type Language = 'ar' | 'en';
type Theme = 'light' | 'dark';
type ThemePreference = Theme | 'system';

const themeStorageKey = 'kareem-portfolio-theme';

const content = {
  ar: {
    nav: ['نبذة', 'الخبرات', 'المشاريع', 'المتجر', 'التعليم', 'المهارات', 'التواصل'],
    hello: 'أهلاً، أنا',
    name: 'كريم عنبر',
    statement: 'أبني جسوراً بين',
    line1: 'الأنظمة',
    line2: 'والبرمجيات.',
    intro: 'مهندس أجهزة دقيقة في شركة نفط الكويت، ومساعد تدريس لتطوير الويب بالذكاء الاصطناعي في CODED. أتنقّل بين موثوقية الأنظمة الصناعية وفضول بناء المنتجات الرقمية.',
    location: 'الكويت',
    scroll: 'اكتشف حكايتي',
    aboutTitle: 'عقلية مهندس.\\nفضول مطوّر.',
    aboutText: 'بدأت رحلتي من الإلكترونيات، حيث الدقة والاعتمادية ليستا خياراً. واليوم أطبّق هذا المنظور على البرمجيات أيضاً — من الأنظمة الميدانية إلى الواجهات التي يتفاعل معها الناس.',
    aboutText2: 'أعمل عند تقاطع الطاقة والتقنية والتعليم. هذا المزيج يمنحني طريقة مختلفة لرؤية التحديات: أفهم ما وراء الإشارة، وأهتم بالتجربة التي تصل إلى المستخدم.',
    experienceTitle: 'أدوار، لا عناوين.',
    experience: [
      { date: 'الحاضر', role: 'مهندس أجهزة دقيقة', org: 'شركة نفط الكويت', desc: 'عمل هندسي ضمن قطاع الطاقة في الكويت.' },
      { date: 'الحاضر', role: 'مساعد تدريس — تطوير الويب بالذكاء الاصطناعي', org: 'CODED Kuwait', desc: 'تعليم طلاب المرحلة الثانوية والجامعية بناء مواقع ويب متكاملة باستخدام الذكاء الاصطناعي.' },
      { date: '2025', role: 'محكّم مسابقة', org: 'YPA', desc: 'المشاركة في تقييم مشاريع مسابقة YPA.' },
      { date: '2022', role: 'مطوّر ويب', org: 'MyHome', desc: 'المساهمة أساساً في تطوير الواجهة الأمامية للموقع واختباره.' },
      { date: '2021', role: 'تدريب تطوير البرمجيات', org: 'IBM / PIFSS', desc: 'تدريب في تطوير البرمجيات بالتعاون بين IBM وPIFSS.' },
    ],
    workTitle: 'مساهمات تطويرية.',
    workCards: [
      { category: 'مطوّر ويب · 2022', title: 'MyHome', description: 'المساهمة أساساً في تطوير الواجهة الأمامية للموقع واختباره.' },
      { category: 'شركة نفط الكويت', title: 'حلول لموظفي الميدان', description: 'المساهمة في بناء حلول مؤسسية لموظفي الميدان في شركة نفط الكويت.' },
    ],
    educationTitle: 'إلكترونيات، من ساوثهامبتون.',
    educationText: 'كلتا الدرجتين بتقدير الدرجة الأولى.',
    masters: 'ماجستير في الهندسة الإلكترونية',
    bachelors: 'بكالوريوس في الهندسة الإلكترونية',
    skillsTitle: 'متعدّد الأدوات.\\nمترابط التفكير.',
    skillGroups: [
      { title: 'الويب والتطبيقات', items: 'React · React Native · Angular · Node.js' },
      { title: 'البرمجة والبيانات', items: 'Python · Java · Kotlin · C / C++ · SQL' },
      { title: 'الهندسة والنمذجة', items: 'PowerApps · AutoDesk Fusion' },
      { title: 'الإلكترونيات العملية', items: 'Arduino · تصميم لوحات PCB' },
    ],
    contactTitle: 'ما الفكرة التي\\nتعمل عليها؟',
    contactText: 'يسعدني التواصل حول الهندسة، تطوير الويب، التعليم التقني، أو فرص التعاون.',
    nameLabel: 'اسمك',
    emailLabel: 'بريدك الإلكتروني',
    messageLabel: 'رسالتك',
    namePlaceholder: 'كيف أناديك؟',
    emailPlaceholder: 'you@example.com',
    messagePlaceholder: 'أخبرني قليلاً عمّا تفكر به...',
    send: 'جهّز رسالة بريد',
    handoff: 'سيفتح هذا النموذج تطبيق البريد لديك مع رسالة جاهزة للإرسال. لا يتم تخزين أي بيانات على هذا الموقع.',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    sent: 'تم تجهيز الرسالة — أكمل الإرسال من تطبيق البريد.',
    footer: 'صُنع بتأنٍ في الكويت.',
    language: 'English',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    required: 'يرجى تعبئة الحقول المطلوبة.',
    invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    storeTitle: 'تذكارات من الكويت.',
    storeIntro: 'قطع صغيرة تحمل إشارة إلى المكان — كتالوج تجريبي ضمن هذا الموقع.',
    sampleLabel: 'كتالوج وأسعار تجريبية',
    cartLabel: 'حقيبتك',
    reviewCart: 'راجع الحقيبة',
    add: 'أضف إلى الحقيبة',
    subtotal: 'المجموع الفرعي',
    emptyCart: 'لم تضف أي تذكارات بعد.',
    remove: 'إزالة',
    checkout: 'إتمام الشراء',
    checkoutNote: 'الدفع غير متاح حتى اعتماد المنتجات والأسعار وإعداد Stripe.',
    checkoutCancelled: 'تم إلغاء الدفع. لم يتم تحصيل أي مبلغ.',
    checkoutPaid: 'أكد Stripe نجاح الدفع.',
    checkoutPending: 'لم يؤكد Stripe الدفع. لم يتم تحديث الطلب.',
    checkoutError: 'تعذر بدء الدفع. حاول مرة أخرى لاحقاً.',
    sampleNote: 'الأسعار والمخزون أمثلة توضيحية وليست عروضاً مؤكدة.',
    products: [
      { id: 'postcards', name: 'مجموعة بطاقات أبراج الكويت', price: 18 },
      { id: 'sadu-magnet', name: 'مغناطيس بنقشة السدو', price: 29 },
      { id: 'pearl-keychain', name: 'ميدالية غواص اللؤلؤ', price: 45 },
      { id: 'dhow-keepsake', name: 'تذكار مركب شراعي خشبي', price: 68 },
    ],
  },
  en: {
    nav: ['About', 'Experience', 'Projects', 'Store', 'Education', 'Skills', 'Contact'],
    hello: 'Hello, I’m',
    name: 'Kareem Anbar',
    statement: 'Building bridges between',
    line1: 'systems',
    line2: 'and software.',
    intro: 'Instrumentation Engineer at Kuwait Oil Company, and AI Web Development Teaching Assistant at CODED Kuwait. I move between the reliability of industrial systems and the curiosity of building digital products.',
    location: 'Kuwait',
    scroll: 'Explore my story',
    aboutTitle: 'An engineer’s mind.\\nA developer’s curiosity.',
    aboutText: 'My path began in electronics, where precision and reliability are non-negotiable. I bring that perspective to software too — from field systems to the interfaces people use.',
    aboutText2: 'I work at the intersection of energy, technology, and education. It gives me a different way to approach challenges: understanding what sits behind the signal, while caring about the experience at the other end.',
    experienceTitle: 'Roles, not headlines.',
    experience: [
      { date: 'PRESENT', role: 'Instrumentation Engineer', org: 'Kuwait Oil Company', desc: 'Engineering work within Kuwait’s energy sector.' },
      { date: 'PRESENT', role: 'AI Web Development Teaching Assistant', org: 'CODED Kuwait', desc: 'Taught high-school and university students to build fully functional websites using AI.' },
      { date: '2025', role: 'Competition Judge', org: 'YPA', desc: 'Contributed to judging projects for the YPA competition.' },
      { date: '2022', role: 'Web Developer', org: 'MyHome', desc: 'Worked mainly on the website’s front end and testing.' },
      { date: '2021', role: 'Software Development Training', org: 'IBM / PIFSS', desc: 'Software development training with IBM and PIFSS.' },
    ],
    workTitle: 'Development contributions.',
    workCards: [
      { category: 'WEB DEVELOPER · 2022', title: 'MyHome', description: 'Contributed mainly to front-end development of the website and its testing.' },
      { category: 'KUWAIT OIL COMPANY', title: 'Field staff solutions', description: 'Contributed to building corporate solutions for field staff at Kuwait Oil Company.' },
    ],
    educationTitle: 'Electronics, at Southampton.',
    educationText: 'Both degrees awarded first-class results.',
    masters: 'MSc Electronic Engineering',
    bachelors: 'BEng Electronic Engineering',
    skillsTitle: 'Many tools.\\nConnected thinking.',
    skillGroups: [
      { title: 'WEB & APPLICATIONS', items: 'React · React Native · Angular · Node.js' },
      { title: 'LANGUAGES & DATA', items: 'Python · Java · Kotlin · C / C++ · SQL' },
      { title: 'ENGINEERING & MODELLING', items: 'PowerApps · AutoDesk Fusion' },
      { title: 'HANDS-ON ELECTRONICS', items: 'Arduino · PCB design' },
    ],
    contactTitle: 'What are you\\nworking on?',
    contactText: 'I’m glad to connect about engineering, web development, technical education, or opportunities to collaborate.',
    nameLabel: 'YOUR NAME',
    emailLabel: 'YOUR EMAIL',
    messageLabel: 'YOUR MESSAGE',
    namePlaceholder: 'What should I call you?',
    emailPlaceholder: 'you@example.com',
    messagePlaceholder: 'Tell me a little about what you have in mind...',
    send: 'Prepare email',
    handoff: 'This form opens your email app with a ready-to-send message. Nothing is stored on this site.',
    email: 'EMAIL',
    phone: 'PHONE',
    sent: 'Email prepared — finish sending it in your mail app.',
    footer: 'Made with care in Kuwait.',
    language: 'العربية',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    required: 'Please complete the required fields.',
    invalidEmail: 'Please enter a valid email address.',
    storeTitle: 'Keepsakes from Kuwait.',
    storeIntro: 'Small pieces with a signal from the place — a sample catalog within this portfolio.',
    sampleLabel: 'Sample catalog & prices',
    cartLabel: 'Your bag',
    reviewCart: 'Review bag',
    add: 'Add to bag',
    subtotal: 'Subtotal',
    emptyCart: 'No keepsakes in your bag yet.',
    remove: 'Remove',
    checkout: 'Checkout',
    checkoutNote: 'Checkout stays off until products, prices, and Stripe settings are confirmed.',
    checkoutCancelled: 'Checkout was cancelled. No payment was taken.',
    checkoutPaid: 'Stripe confirmed the payment.',
    checkoutPending: 'Stripe has not confirmed payment. The order was not updated.',
    checkoutError: 'Checkout could not start. Please try again later.',
    sampleNote: 'Prices and inventory are illustrative examples, not confirmed offers.',
    products: [
      { id: 'postcards', name: 'Kuwait Towers postcard set', price: 18 },
      { id: 'sadu-magnet', name: 'Sadu-pattern magnet', price: 29 },
      { id: 'pearl-keychain', name: 'Pearl-diver keychain', price: 45 },
      { id: 'dhow-keepsake', name: 'Wooden dhow keepsake', price: 68 },
    ],
  },
} as const;

type CartLine = { id: string; quantity: number };
const cartStorageKey = 'kareem-portfolio-souvenir-cart';

function SignalMark() {
  return <svg viewBox="0 0 500 500" aria-hidden="true" className="hero-schematic">
    <circle cx="250" cy="250" r="145" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M250 70v360M70 250h360" stroke="currentColor" strokeWidth="1" opacity=".35" />
    <path d="M250 250 363 137M250 250l-22-143M250 250l117 65" stroke="#d96643" strokeWidth="2" />
    <circle cx="250" cy="250" r="9" fill="#d96643" />
    <circle cx="363" cy="137" r="4" fill="#d96643" />
    <circle cx="228" cy="107" r="4" fill="#d96643" />
    <circle cx="367" cy="315" r="4" fill="#d96643" />
    <text x="250" y="25" textAnchor="middle">29°22′ N</text>
    <text x="250" y="488" textAnchor="middle">47°59′ E</text>
    <text x="23" y="255" textAnchor="middle">KUWAIT</text>
  </svg>;
}

function Home() {
  const [language, setLanguage] = useState<Language>('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [checkoutAvailable, setCheckoutAvailable] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState('');
  const [cart, setCart] = useState<CartLine[]>(() => {
    try {
      const saved = window.localStorage.getItem(cartStorageKey);
      const parsed = saved ? JSON.parse(saved) as CartLine[] : [];
      return Array.isArray(parsed)
        ? parsed.filter((line) => typeof line.id === 'string' && Number.isInteger(line.quantity) && line.quantity > 0)
        : [];
    } catch {
      return [];
    }
  });
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => {
    try {
      const saved = window.localStorage.getItem(themeStorageKey);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Use the device preference when browser storage is unavailable.
    }
    return 'system';
  });
  const [systemTheme, setSystemTheme] = useState<Theme>(() => (
    typeof window !== 'undefined'
      && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  ));
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const t = content[language];
  const rtl = language === 'ar';
  const theme = themePreference === 'system' ? systemTheme : themePreference;
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const cartSubtotal = cart.reduce((sum, line) => {
    const product = t.products.find((item) => item.id === line.id);
    return sum + (product ? product.price * line.quantity : 0);
  }, 0);

  useEffect(() => {
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    } catch {
      // Cart remains usable for this session if local storage is unavailable.
    }
  }, [cart]);

  useEffect(() => {
    let active = true;
    fetch('/api/store/checkout')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Checkout status unavailable')))
      .then((data: { enabled?: unknown }) => {
        if (active) setCheckoutAvailable(data.enabled === true);
      })
      .catch(() => {
        if (active) setCheckoutAvailable(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    const checkoutResult = url.searchParams.get('checkout');
    if (!checkoutResult) return;

    const sessionId = url.searchParams.get('session_id');
    url.searchParams.delete('checkout');
    url.searchParams.delete('session_id');
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);

    if (checkoutResult === 'cancelled') {
      setCheckoutNotice(t.checkoutCancelled);
      return;
    }
    if (checkoutResult !== 'success' || !sessionId) {
      setCheckoutNotice(t.checkoutPending);
      return;
    }

    let active = true;
    fetch(`/api/store/checkout-sessions/${encodeURIComponent(sessionId)}`)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Payment status unavailable')))
      .then((data: { paymentStatus?: string }) => {
        if (!active) return;
        if (data.paymentStatus === 'paid' || data.paymentStatus === 'no_payment_required') {
          setCart([]);
          setCheckoutNotice(t.checkoutPaid);
        } else {
          setCheckoutNotice(t.checkoutPending);
        }
      })
      .catch(() => {
        if (active) setCheckoutNotice(t.checkoutPending);
      });
    return () => { active = false; };
  }, [language, t.checkoutCancelled, t.checkoutPaid, t.checkoutPending]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.body.classList.toggle('arabic', rtl);
  }, [language, rtl]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const syncSystemTheme = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    setSystemTheme(media.matches ? 'dark' : 'light');
    media.addEventListener('change', syncSystemTheme);
    return () => media.removeEventListener('change', syncSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();
    if (!name || !email || !message) {
      setNotice(t.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice(t.invalidEmail);
      return;
    }
    const subject = encodeURIComponent(`${rtl ? 'رسالة من' : 'Message from'} ${name}`);
    const body = encodeURIComponent(`${rtl ? 'الاسم' : 'Name'}: ${name}\n${rtl ? 'البريد الإلكتروني' : 'Email'}: ${email}\n\n${message}`);
    window.location.href = `mailto:kareemanbar98@gmail.com?subject=${subject}&body=${body}`;
    setNotice(t.sent);
  };

  const sectionLink = (id: string, label: string, close = false) => (
    <a href={`#${id}`} onClick={() => close && setMenuOpen(false)} data-testid={id === 'souvenirs' ? 'link-store' : undefined}>{label}</a>
  );

  const addToCart = (id: string) => {
    setCart((current) => {
      const existing = current.find((line) => line.id === id);
      return existing
        ? current.map((line) => line.id === id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { id, quantity: 1 }];
    });
  };

  const changeQuantity = (id: string, delta: number) => {
    setCart((current) => current
      .map((line) => line.id === id ? { ...line, quantity: line.quantity + delta } : line)
      .filter((line) => line.quantity > 0));
  };

  const removeFromCart = (id: string) => setCart((current) => current.filter((line) => line.id !== id));

  const startCheckout = async () => {
    if (!checkoutAvailable || cart.length === 0 || checkoutBusy) return;
    setCheckoutBusy(true);
    setCheckoutNotice('');
    try {
      const response = await fetch('/api/store/checkout-sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart.map(({ id, quantity }) => ({ productId: id, quantity })) }),
      });
      if (!response.ok) throw new Error('Checkout request failed');
      const result = await response.json() as { url?: string };
      if (!result.url || !result.url.startsWith('https://checkout.stripe.com/')) {
        throw new Error('Invalid Stripe checkout URL');
      }
      window.location.assign(result.url);
    } catch {
      setCheckoutNotice(t.checkoutError);
      setCheckoutBusy(false);
    }
  };

  return (
      <div className="futuristic-theme" data-theme={theme}>
      <main className={rtl ? 'arabic portfolio' : 'portfolio'} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={rtl ? 'كريم عنبر — الرئيسية' : 'Kareem Anbar home'}>
          <span className="wordmark-symbol">K<span>.</span></span>
          <span className="wordmark-name">KAREEM ANBAR</span>
        </a>
        <nav id="primary-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label={rtl ? 'التنقل الرئيسي' : 'Main navigation'}>
          {sectionLink('about', t.nav[0], true)}
          {sectionLink('experience', t.nav[1], true)}
          {sectionLink('work', t.nav[2], true)}
          {sectionLink('souvenirs', t.nav[3], true)}
          {sectionLink('education', t.nav[4], true)}
          {sectionLink('skills', t.nav[5], true)}
          {sectionLink('contact', t.nav[6], true)}
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
            aria-pressed={theme === 'dark'}
            onClick={() => {
              const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
              setThemePreference(nextTheme);
              try {
                window.localStorage.setItem(themeStorageKey, nextTheme);
              } catch {
                // The selected theme still applies for this session.
              }
            }}
          >
            {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            <span>{theme === 'dark' ? t.lightMode : t.darkMode}</span>
          </button>
        </nav>
        <div className="header-actions">
          <button className="language-toggle" onClick={() => { setLanguage(rtl ? 'en' : 'ar'); setMenuOpen(false); }} aria-label={rtl ? 'Switch to English' : 'التبديل إلى العربية'}>
            <span className="language-glyph">文</span>{t.language}
          </button>
          <button ref={menuButtonRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? (rtl ? 'إغلاق قائمة التنقل' : 'Close navigation') : (rtl ? 'فتح قائمة التنقل' : 'Open navigation')} aria-controls="primary-navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hero-hello reveal">{t.hello}</p>
          <h1 className="hero-name reveal reveal-delay-1">{t.name}<span className="period">.</span></h1>
          <div className="hero-statement reveal reveal-delay-2">{t.statement}<br /><span>{t.line1}</span> {t.line2}</div>
          <p className="hero-intro reveal reveal-delay-3">{t.intro}</p>
          <div className="hero-actions reveal reveal-delay-3">
            <a className="hero-scroll" href="#about"><span className="scroll-icon"><ArrowDown size={16} /></span>{t.scroll}</a>
            <span className="hero-location"><MapPin size={15} aria-hidden="true" />{t.location}</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <SignalMark />
        </div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-grid">
          <h2 className="section-title">{t.aboutTitle.split('\\n').map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2>
          <div className="about-copy">
            <p>{t.aboutText}</p>
            <p>{t.aboutText2}</p>
          </div>
        </div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-heading-row"><h2 className="section-title">{t.experienceTitle}</h2></div>
        <div className="timeline">
          {t.experience.map((item) => (
            <article className="timeline-item" key={item.org}>
              <div className="timeline-date mono">{item.date}</div>
              <div className="timeline-content">
                <h3>{item.role}</h3><div className="timeline-org">{item.org}</div><p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <h2 className="section-title">{t.workTitle}</h2>
        <div className="work-list">
          {t.workCards.map((item) => (
            <article className="work-item" key={item.title}>
              <p className="work-category">{item.category}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="souvenir-store section-pad" id="souvenirs">
        <div className="store-heading">
          <div>
            <p className="store-eyebrow mono">{rtl ? 'إشارة من الكويت / ٠٤ عناصر' : 'A SIGNAL FROM KUWAIT / 04 OBJECTS'}</p>
            <h2 className="section-title">{t.storeTitle}</h2>
            <p className="store-intro">{t.storeIntro}</p>
          </div>
          <p className="sample-catalog-note" data-testid="text-sample-catalog">{t.sampleLabel}<br /><span>{t.sampleNote}</span></p>
        </div>
        <div className="store-cart-summary" aria-label={t.cartLabel}>
          <div className="store-summary-mark"><ShoppingBag size={18} aria-hidden="true" /></div>
          <div className="store-summary-copy">
            <strong>{t.cartLabel}</strong>
            <span data-testid="text-cart-count">{cartCount} {rtl ? 'عنصر' : cartCount === 1 ? 'item' : 'items'}</span>
          </div>
          <strong className="store-summary-total" data-testid="text-cart-subtotal">{cartSubtotal} AED</strong>
          <a className="store-review-link" href="#souvenir-cart" data-testid="link-review-cart">{t.reviewCart}<ArrowDown size={15} aria-hidden="true" /></a>
        </div>
        <div className="store-product-list" aria-label={rtl ? 'المنتجات التذكارية' : 'Souvenir catalog'}>
          {t.products.map((product, index) => {
            const line = cart.find((item) => item.id === product.id);
            return (
              <article className="store-product" key={product.id} data-testid={`row-product-${product.id}`}>
                <span className="store-product-index mono" aria-hidden="true">0{index + 1}</span>
                <div className="store-product-copy">
                  <h3 data-testid={`text-product-name-${product.id}`}>{product.name}</h3>
                  <span className="store-price" data-testid={`text-product-price-${product.id}`}>{product.price} AED</span>
                </div>
                <button className="store-add-button" type="button" onClick={() => addToCart(product.id)} data-testid={`button-add-${product.id}`}>
                  <Plus size={15} aria-hidden="true" /><span>{line ? `${t.add} · ${line.quantity}` : t.add}</span>
                </button>
              </article>
            );
          })}
        </div>
        <section className="store-cart" id="souvenir-cart" aria-labelledby="store-cart-title">
          <div className="store-cart-heading">
            <h3 id="store-cart-title">{t.cartLabel}</h3>
            <span className="store-cart-count mono" data-testid="text-cart-count-detail">{cartCount.toString().padStart(2, '0')}</span>
          </div>
          {cart.length === 0 ? (
            <p className="store-empty" data-testid="text-cart-empty">{t.emptyCart}</p>
          ) : (
            <ul className="store-cart-lines">
              {cart.map((line) => {
                const product = t.products.find((item) => item.id === line.id);
                if (!product) return null;
                return (
                  <li className="store-cart-line" key={line.id} data-testid={`row-cart-${line.id}`}>
                    <div className="store-cart-product">
                      <strong>{product.name}</strong>
                      <span data-testid={`text-line-total-${line.id}`}>{product.price * line.quantity} AED</span>
                    </div>
                    <div className="store-quantity" aria-label={`${product.name} ${rtl ? 'الكمية' : 'quantity'}`}>
                      <button type="button" aria-label={rtl ? `تقليل كمية ${product.name}` : `Decrease ${product.name} quantity`} onClick={() => changeQuantity(line.id, -1)} data-testid={`button-decrease-${line.id}`}><Minus size={14} aria-hidden="true" /></button>
                      <span data-testid={`text-quantity-${line.id}`}>{line.quantity}</span>
                      <button type="button" aria-label={rtl ? `زيادة كمية ${product.name}` : `Increase ${product.name} quantity`} onClick={() => changeQuantity(line.id, 1)} data-testid={`button-increase-${line.id}`}><Plus size={14} aria-hidden="true" /></button>
                    </div>
                    <button className="store-remove" type="button" aria-label={`${t.remove} ${product.name}`} onClick={() => removeFromCart(line.id)} data-testid={`button-remove-${line.id}`}><Trash2 size={15} aria-hidden="true" /><span>{t.remove}</span></button>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="store-subtotal">
            <span>{t.subtotal}</span><strong data-testid="text-cart-subtotal-detail">{cartSubtotal} AED</strong>
          </div>
          <div className="store-checkout-wrap">
            <button className="store-checkout" type="button" disabled={!checkoutAvailable || checkoutBusy || cart.length === 0} onClick={startCheckout} data-testid="button-checkout">{checkoutBusy ? '…' : t.checkout}</button>
            <p data-testid="text-checkout-unavailable">{checkoutNotice || t.checkoutNote}</p>
          </div>
        </section>
      </section>

      <section className="education section-pad" id="education">
        <div className="education-layout">
          <div className="education-copy"><h2 className="section-title">{t.educationTitle}</h2><p>{t.educationText}</p></div>
          <div className="degree-list">
            <article className="degree"><h3>{t.masters}</h3><p>University of Southampton</p></article>
            <article className="degree"><h3>{t.bachelors}</h3><p>University of Southampton</p></article>
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="skills-layout">
          <h2 className="section-title">{t.skillsTitle.split('\\n').map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2>
          <div className="skills-list">
            {t.skillGroups.map((group) => <div className="skill-row" key={group.title}><h3>{group.title}</h3><p>{group.items}</p></div>)}
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-layout">
          <div className="contact-copy"><h2 className="section-title">{t.contactTitle.split('\\n').map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2><p>{t.contactText}</p>
            <div className="contact-direct">
              <a href="mailto:kareemanbar98@gmail.com"><span className="contact-icon"><AtSign size={16} /></span><span><small>{t.email}</small>kareemanbar98@gmail.com</span><ArrowUpRight size={16} /></a>
              <a href="tel:+96550448574"><span className="contact-icon"><Phone size={16} /></span><span><small>{t.phone}</small><bdi>+965 50448574</bdi></span><ArrowUpRight size={16} /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContact} noValidate>
            <label>{t.nameLabel}<input name="name" autoComplete="name" placeholder={t.namePlaceholder} required /></label>
            <label>{t.emailLabel}<input name="email" type="email" autoComplete="email" placeholder={t.emailPlaceholder} required /></label>
            <label>{t.messageLabel}<textarea name="message" rows={4} placeholder={t.messagePlaceholder} required /></label>
            <button className="submit-button" type="submit"><span>{t.send}</span><Send size={16} /></button>
            <p className="form-note"><Mail size={14} />{t.handoff}</p>
            {notice && <p className="form-status" role="status">{notice}</p>}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <span className="footer-note">{t.footer}</span>
        <a className="back-top mono" href="#top">{rtl ? 'إلى الأعلى' : 'BACK TO TOP'} <ArrowUpRight size={14} /></a>
        <span className="footer-year mono">© {new Date().getFullYear()}</span>
      </footer>
      </main>
    </div>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
