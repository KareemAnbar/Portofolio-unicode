import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { ArrowDown, ArrowUpRight, AtSign, Check, Cpu, Mail, MapPin, Menu, Phone, Send, X } from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

type Language = 'ar' | 'en';

const content = {
  ar: {
    nav: ['نبذة', 'الخبرات', 'المهارات', 'التواصل'],
    eyebrow: 'مهندس · مطوّر · معلّم',
    hello: 'أهلاً، أنا',
    name: 'كريم عنبر',
    statement: 'أبني جسوراً بين',
    line1: 'الأنظمة',
    line2: 'والبرمجيات.',
    intro: 'مهندس أجهزة دقيقة في شركة نفط الكويت، ومساعد تدريس لتطوير الويب بالذكاء الاصطناعي في CODED. أتنقّل بين موثوقية الأنظمة الصناعية وفضول بناء المنتجات الرقمية.',
    location: 'الكويت',
    scroll: 'اكتشف حكايتي',
    currently: 'حالياً',
    roleOil: 'مهندس أجهزة دقيقة',
    roleCode: 'مساعد تدريس · CODED',
    aboutLabel: '01 / المنظور',
    aboutTitle: 'عقلية مهندس.\\nفضول مطوّر.',
    aboutText: 'بدأت رحلتي من الإلكترونيات، حيث الدقة والاعتمادية ليستا خياراً. واليوم أطبّق هذا المنظور على البرمجيات أيضاً — من الأنظمة الميدانية إلى الواجهات التي يتفاعل معها الناس.',
    aboutText2: 'أعمل عند تقاطع الطاقة والتقنية والتعليم. هذا المزيج يمنحني طريقة مختلفة لرؤية التحديات: أفهم ما وراء الإشارة، وأهتم بالتجربة التي تصل إلى المستخدم.',
    stat1: 'سنوات في النفط والغاز',
    stat2: 'ماجستير وبكالوريوس',
    stat3: 'الجامعة',
    experienceLabel: '02 / المسار المهني',
    experienceTitle: 'أدوار، لا عناوين.',
    experienceSub: 'خبرات متنوّعة في الصناعة والتطوير والتعليم.',
    experience: [
      { date: 'الحاضر', role: 'مهندس أجهزة دقيقة', org: 'شركة نفط الكويت', type: 'النفط والغاز', desc: 'عمل هندسي ضمن قطاع الطاقة في الكويت.' },
      { date: 'الحاضر', role: 'مساعد تدريس — تطوير الويب بالذكاء الاصطناعي', org: 'CODED Kuwait', type: 'التعليم التقني', desc: 'مساندة المتعلمين في مسار تطوير الويب المدعوم بالذكاء الاصطناعي.' },
      { date: '2025', role: 'محكّم مسابقة', org: 'YPA', type: 'مجتمع التقنية', desc: 'المشاركة في تقييم مشاريع مسابقة YPA.' },
      { date: '2022', role: 'مطوّر ويب', org: 'MyHome', type: 'تطوير الويب', desc: 'تجربة تطوير ويب ضمن مشروع MyHome.' },
      { date: '2021', role: 'تدريب تطوير البرمجيات', org: 'IBM / PIFSS', type: 'تدريب', desc: 'تدريب في تطوير البرمجيات بالتعاون بين IBM وPIFSS.' },
    ],
    workLabel: '03 / عمل موثّق',
    workTitle: 'مشاريع وخبرات.',
    workIntro: 'تعرض هذه البطاقات محطات موثّقة في سيرتي الذاتية، دون إضافة تفاصيل أو نتائج مشاريع غير مذكورة.',
    workCards: [
      { category: 'تطوير ويب · خبرة عملية', title: 'MyHome', description: 'عمل تطوير ويب موثّق عام 2022. تفاصيل المنتج والمساهمات التقنية غير محددة في السيرة الذاتية.', meta: '2022 · تطوير ويب', mark: 'MH', status: 'موثّق في السيرة' },
      { category: 'تعليم تقني · CODED Kuwait', title: 'AI Web Development', description: 'مساعد تدريس في مسار تطوير الويب بالذكاء الاصطناعي خلال 2026.', meta: '2026 · تعليم تقني', mark: 'AI', status: 'موثّق في السيرة' },
      { category: 'أجهزة دقيقة · شركة نفط الكويت', title: 'الأنظمة الصناعية', description: 'مهندس أجهزة دقيقة في شركة نفط الكويت منذ 2021، مع خبرة تزيد على خمس سنوات في قطاع النفط والغاز.', meta: '2021–الآن · النفط والغاز', mark: 'KOC', status: 'خبرة مهنية' },
    ],
    educationLabel: '04 / الأساس الأكاديمي',
    educationTitle: 'إلكترونيات، من ساوثهامبتون.',
    educationText: 'درجتان في الهندسة الإلكترونية — كلتاهما بتقدير الدرجة الأولى — من جامعة ساوثهامبتون.',
    masters: 'ماجستير في الهندسة الإلكترونية',
    bachelors: 'بكالوريوس في الهندسة الإلكترونية',
    first: 'الدرجة الأولى',
    skillsLabel: '05 / صندوق الأدوات',
    skillsTitle: 'متعدّد الأدوات.\\nمترابط التفكير.',
    skillGroups: [
      { title: 'الويب والتطبيقات', items: 'React · React Native · Angular · Node.js' },
      { title: 'البرمجة والبيانات', items: 'Python · Java · Kotlin · C / C++ · SQL' },
      { title: 'الهندسة والنمذجة', items: 'PowerApps · AutoDesk Fusion' },
      { title: 'الإلكترونيات العملية', items: 'Arduino · تصميم لوحات PCB' },
    ],
    contactLabel: '06 / لنتحدث',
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
    required: 'يرجى تعبئة الحقول المطلوبة.',
    invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
  },
  en: {
    nav: ['About', 'Experience', 'Skills', 'Contact'],
    eyebrow: 'ENGINEER · DEVELOPER · EDUCATOR',
    hello: 'Hello, I’m',
    name: 'Kareem Anbar',
    statement: 'Building bridges between',
    line1: 'systems',
    line2: 'and software.',
    intro: 'Instrumentation Engineer at Kuwait Oil Company, and AI Web Development Teaching Assistant at CODED Kuwait. I move between the reliability of industrial systems and the curiosity of building digital products.',
    location: 'Kuwait',
    scroll: 'Explore my story',
    currently: 'CURRENTLY',
    roleOil: 'Instrumentation Engineer',
    roleCode: 'Teaching Assistant · CODED',
    aboutLabel: '01 / PERSPECTIVE',
    aboutTitle: 'An engineer’s mind.\\nA developer’s curiosity.',
    aboutText: 'My path began in electronics, where precision and reliability are non-negotiable. I bring that perspective to software too — from field systems to the interfaces people use.',
    aboutText2: 'I work at the intersection of energy, technology, and education. It gives me a different way to approach challenges: understanding what sits behind the signal, while caring about the experience at the other end.',
    stat1: 'years in oil & gas',
    stat2: 'MSc & BEng',
    stat3: 'university',
    experienceLabel: '02 / CAREER',
    experienceTitle: 'Roles, not headlines.',
    experienceSub: 'A varied path across industry, development, and education.',
    experience: [
      { date: 'PRESENT', role: 'Instrumentation Engineer', org: 'Kuwait Oil Company', type: 'OIL & GAS', desc: 'Engineering work within Kuwait’s energy sector.' },
      { date: 'PRESENT', role: 'AI Web Development Teaching Assistant', org: 'CODED Kuwait', type: 'TECH EDUCATION', desc: 'Supporting learners in an AI-assisted web development track.' },
      { date: '2025', role: 'Competition Judge', org: 'YPA', type: 'TECH COMMUNITY', desc: 'Contributed to judging projects for the YPA competition.' },
      { date: '2022', role: 'Web Developer', org: 'MyHome', type: 'WEB DEVELOPMENT', desc: 'A web development role within the MyHome project.' },
      { date: '2021', role: 'Software Development Training', org: 'IBM / PIFSS', type: 'TRAINING', desc: 'Software development training with IBM and PIFSS.' },
    ],
    workLabel: '03 / DOCUMENTED WORK',
    workTitle: 'Work & experience.',
    workIntro: 'These cards reflect documented work from my CV; no project details or outcomes have been added beyond what is listed.',
    workCards: [
      { category: 'WEB DEVELOPMENT · EXPERIENCE', title: 'MyHome', description: 'A documented web-development role from 2022. Product details and technical contributions are not specified in the CV.', meta: '2022 · WEB', mark: 'MH', status: 'DOCUMENTED IN CV' },
      { category: 'TECH EDUCATION · CODED KUWAIT', title: 'AI Web Development', description: 'Teaching Assistant for an AI Web Development track in 2026.', meta: '2026 · EDUCATION', mark: 'AI', status: 'DOCUMENTED IN CV' },
      { category: 'INSTRUMENTATION · KUWAIT OIL COMPANY', title: 'Industrial systems', description: 'Instrumentation Engineer at Kuwait Oil Company since 2021, with 5+ years of engineering experience in the oil and gas industry.', meta: '2021–PRESENT · OIL & GAS', mark: 'KOC', status: 'PROFESSIONAL EXPERIENCE' },
    ],
    educationLabel: '04 / ACADEMIC FOUNDATION',
    educationTitle: 'Electronics, at Southampton.',
    educationText: 'Two degrees in Electronic Engineering — both awarded first-class results — from the University of Southampton.',
    masters: 'MSc Electronic Engineering',
    bachelors: 'BEng Electronic Engineering',
    first: 'FIRST CLASS',
    skillsLabel: '05 / TOOLKIT',
    skillsTitle: 'Many tools.\\nConnected thinking.',
    skillGroups: [
      { title: 'WEB & APPLICATIONS', items: 'React · React Native · Angular · Node.js' },
      { title: 'LANGUAGES & DATA', items: 'Python · Java · Kotlin · C / C++ · SQL' },
      { title: 'ENGINEERING & MODELLING', items: 'PowerApps · AutoDesk Fusion' },
      { title: 'HANDS-ON ELECTRONICS', items: 'Arduino · PCB design' },
    ],
    contactLabel: '06 / SAY HELLO',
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
    required: 'Please complete the required fields.',
    invalidEmail: 'Please enter a valid email address.',
  },
} as const;

function SignalMark() {
  return <svg viewBox="0 0 500 500" aria-hidden="true" className="hero-schematic">
    <circle cx="250" cy="250" r="190" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
    <circle cx="250" cy="250" r="145" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="250" cy="250" r="100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1 6" />
    <path d="M250 38v424M38 250h424M100 100l300 300M400 100L100 400" stroke="currentColor" strokeWidth="1" opacity=".35" />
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
  const t = content[language];
  const rtl = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.body.classList.toggle('arabic', rtl);
  }, [language, rtl]);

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
    <a href={`#${id}`} onClick={() => close && setMenuOpen(false)}>{label}</a>
  );

  return (
    <div className="futuristic-theme">
      <main className={rtl ? 'arabic portfolio' : 'portfolio'} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Kareem Anbar home">
          <span className="wordmark-symbol">K<span>.</span></span>
          <span className="wordmark-name">KAREEM ANBAR<small>ENGINEERING / SOFTWARE</small></span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {sectionLink('about', t.nav[0], true)}
          {sectionLink('experience', t.nav[1], true)}
          {sectionLink('skills', t.nav[2], true)}
          {sectionLink('contact', t.nav[3], true)}
        </nav>
        <div className="header-actions">
          <button className="language-toggle" onClick={() => { setLanguage(rtl ? 'en' : 'ar'); setMenuOpen(false); }} aria-label={rtl ? 'Switch to English' : 'التبديل إلى العربية'}>
            <span className="language-glyph">文</span>{t.language}
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow reveal"><span className="eyebrow-dot" />{t.eyebrow}</div>
          <p className="hero-hello reveal reveal-delay-1">{t.hello}</p>
          <h1 className="hero-name reveal reveal-delay-1">{t.name}<span className="period">.</span></h1>
          <div className="hero-statement reveal reveal-delay-2">{t.statement}<br /><span>{t.line1}</span> {t.line2}</div>
          <p className="hero-intro reveal reveal-delay-3">{t.intro}</p>
          <a className="hero-scroll reveal reveal-delay-3" href="#about"><span className="scroll-icon"><ArrowDown size={16} /></span>{t.scroll}</a>
        </div>
        <div className="hero-art" aria-label={rtl ? 'رسم تخطيطي هندسي للكويت' : 'Geometric signal map of Kuwait'}>
          <div className="art-caption mono">FIELD NOTE&nbsp; 001<br />29°22′ N / 47°59′ E</div>
          <SignalMark />
          <div className="art-tag"><span className="tag-rule" />SIGNAL / SYSTEM / HUMAN</div>
          <div className="art-coordinate mono">KWT—01</div>
        </div>
        <div className="hero-bottom">
          <span><MapPin size={14} />{t.location}</span>
          <span className="availability"><i />{t.currently}</span>
          <span>{t.roleOil}</span>
          <span className="hero-bottom-dot">/</span>
          <span>{t.roleCode}</span>
        </div>
        <div className="hero-index mono">01—06</div>
      </section>

      <section className="about section-pad" id="about">
        <div className="section-rail"><span className="section-id mono">{t.aboutLabel}</span><span className="rail-line" /></div>
        <div className="about-grid">
          <h2 className="section-title">{t.aboutTitle.split('\\n').map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2>
          <div className="about-copy"><p>{t.aboutText}</p><p>{t.aboutText2}</p>
            <div className="facts-strip">
              <div className="fact"><strong>5<span>+</span></strong><small>{t.stat1}</small></div>
              <div className="fact"><strong>2</strong><small>{t.stat2}</small></div>
              <div className="fact"><strong className="fact-word">UoS</strong><small>{t.stat3}</small></div>
            </div>
          </div>
        </div>
        <div className="quote-band"><span className="quote-mark">“</span><p>{rtl ? 'الإشارة لا تخبرك بكل شيء. لكن فهم النظام يغيّر طريقة الاستماع.' : 'A signal never tells the whole story. Understanding the system changes how you listen.'}</p><span className="quote-credit mono">FIELD NOTES / K.A.</span></div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-rail"><span className="section-id mono">{t.experienceLabel}</span><span className="rail-line" /></div>
        <div className="section-heading-row"><div><h2 className="section-title">{t.experienceTitle}</h2><p className="section-subtitle">{t.experienceSub}</p></div><span className="heading-aside mono">2021—NOW<br />KUWAIT / UK</span></div>
        <div className="timeline">
          {t.experience.map((item, index) => (
            <article className="timeline-item" key={item.org}>
              <div className="timeline-mark"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
              <div className="timeline-date mono">{item.date}</div>
              <div className="timeline-content">
                <div className="timeline-meta"><span className="role-tag">{item.type}</span></div>
                <h3>{item.role}</h3><div className="timeline-org">{item.org}</div><p>{item.desc}</p>
              </div>
              <ArrowUpRight className="timeline-arrow" size={18} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-rail"><span className="section-id mono">{t.workLabel}</span><span className="rail-line" /></div>
        <div className="work-intro"><h2 className="section-title">{t.workTitle}</h2><p>{t.workIntro}</p></div>
        <div className="work-cards">
          {t.workCards.map((item, index) => (
            <article className="project-card" key={item.title}>
              <div className="project-visual">
                <div className="project-grid grid-lines" />
                <div className="project-circle circle-a" /><div className="project-circle circle-b" />
                <div className="project-mark">{item.mark}</div>
                <div className="project-visual-label mono">{item.meta}</div>
                <div className="project-visual-corner mono">{String(index + 1).padStart(2, '0')} / 03</div>
              </div>
              <div className="project-details">
                <div className="project-kicker mono">{item.category}</div>
                <h3>{item.title}<span>.</span></h3>
                <p>{item.description}</p>
                <div className="project-footer"><span><Check size={14} />{item.status}</span><span className="project-number mono">{String(index + 1).padStart(2, '0')} / 03</span></div>
              </div>
            </article>
          ))}
        </div>
        <div className="work-footnote"><span className="footnote-symbol">+</span><p>{rtl ? 'الخبرات المهنية الأخرى مفصّلة في المسار المهني أعلاه.' : 'Other professional experience is detailed in the career timeline above.'}</p></div>
      </section>

      <section className="education section-pad" id="education">
        <div className="section-rail"><span className="section-id mono">{t.educationLabel}</span><span className="rail-line" /></div>
        <div className="education-layout">
          <div className="education-copy"><h2 className="section-title">{t.educationTitle}</h2><p>{t.educationText}</p><div className="uni-lockup"><span className="uni-seal">S</span><span>UNIVERSITY OF<br />SOUTHAMPTON</span><small>UNITED KINGDOM</small></div></div>
          <div className="degree-list">
            <article className="degree"><span className="degree-index mono">01</span><div><span className="degree-label mono">MSc</span><h3>{t.masters}</h3><p>University of Southampton</p></div><span className="degree-grade">{t.first}</span></article>
            <article className="degree"><span className="degree-index mono">02</span><div><span className="degree-label mono">BEng</span><h3>{t.bachelors}</h3><p>University of Southampton</p></div><span className="degree-grade">{t.first}</span></article>
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="section-rail"><span className="section-id mono">{t.skillsLabel}</span><span className="rail-line" /></div>
        <div className="skills-layout">
          <h2 className="section-title">{t.skillsTitle.split('\\n').map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2>
          <div className="skills-list">
            {t.skillGroups.map((group, index) => <div className="skill-row" key={group.title}><span className="skill-index mono">0{index + 1}</span><div><h3>{group.title}</h3><p>{group.items}</p></div><span className="skill-cross">+</span></div>)}
          </div>
        </div>
        <div className="skills-legend mono"><Cpu size={15} />HARDWARE / SOFTWARE / PEOPLE</div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-rail"><span className="section-id mono">{t.contactLabel}</span><span className="rail-line" /></div>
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
        <a className="footer-brand" href="#top"><span>K<span>.</span></span><small>KAREEM ANBAR</small></a>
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
