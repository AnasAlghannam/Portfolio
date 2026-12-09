/* global React, ReactDOM, Hero, Metrics, LiveDemo, Projects, Experience, Skills, ContactPage, SiteFooter, Explore,
          TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle, useTweaks */
const { useEffect, useState, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#7fc8c2",
  "density": "regular",
  "dark": false
}/*EDITMODE-END*/;

const PAGES = [
  { path: "ask", k: "ask", d: "descAsk", C: () => <LiveDemo /> },
  { path: "work", k: "work", d: "descWork", C: () => <Projects /> },
  { path: "experience", k: "experience", d: "descExp", C: () => <Experience /> },
  { path: "stack", k: "stack", d: "descStack", C: () => <Skills /> },
  { path: "contact", k: "contact", d: "descContact", C: () => <ContactPage /> }
];

function getRoute() {
  const r = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return PAGES.some((p) => p.path === r) ? r : "home";
}

function QatarFlag() {
  return (
    <svg className="flag" width="22" height="14" viewBox="0 0 22 14" aria-hidden="true" focusable="false">
      <rect width="22" height="14" fill="#8A1538" />
      <path d="M0 0H8L5.6 0.0 8 1.17 5.6 2.33 8 3.5 5.6 4.67 8 5.83 5.6 7 8 8.17 5.6 9.33 8 10.5 5.6 11.67 8 12.83 5.6 14H0Z" fill="#fff" />
    </svg>
  );
}
function UKFlag() {
  return (
    <svg className="flag" width="22" height="14" viewBox="0 0 60 30" aria-hidden="true" focusable="false">
      <clipPath id="uk"><rect width="60" height="30" /></clipPath>
      <g clipPath="url(#uk)">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="3" />
        <path d="M30 0V30M0 15H60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0V30M0 15H60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="theme-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg className="theme-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M21 14.5A9 9 0 0 1 9.5 3a9 9 0 1 0 11.5 11.5z" />
    </svg>
  );
}

function Nav({ route, dark, onToggle, lang, onLang }) {
  const link = (path, label) => (
    <li key={path}>
      <a href={path ? `#/${path}` : "#/"} aria-current={route === (path || "home") ? "page" : undefined}>{label}</a>
    </li>
  );
  return (
    <nav className="wrap nav-inner" aria-label="Primary">
      <ul className="nav-links">
        {link("", UI.home)}
        {PAGES.map((p) => link(p.path, UI[p.k]))}
      </ul>
      <div className="nav-actions">
        <button type="button" className="nav-theme-toggle nav-lang" onClick={onLang} aria-label={UI.toLang} lang={lang === "ar" ? "en" : "ar"}>
          {lang === "ar" ? <UKFlag /> : <QatarFlag />}
          <span className="nav-theme-label">{UI.langLabel}</span>
        </button>
        <button type="button" className="nav-theme-toggle" onClick={onToggle} aria-label={dark ? UI.toLight : UI.toDark}>
          {dark ? <MoonIcon /> : <SunIcon />}
          <span className="nav-theme-label">{dark ? UI.themeDark : UI.themeLight}</span>
        </button>
      </div>
    </nav>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useState(getRoute());
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") === "ar" ? "ar" : "en"; } catch { return "en"; }
  });
  window.applyLanguage(lang); // sets PORTFOLIO_DATA, UI, <html lang/dir> before children render
  const [switching, setSwitching] = useState(false);
  const onLang = () => {
    if (switching) return;
    const next = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", next); } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setLang(next); return; }
    setSwitching(true);               // overlay fades in
    setTimeout(() => setLang(next), 380);   // swap content while covered
    setTimeout(() => setSwitching(false), 900);
  };

  const firstTheme = useRef(true);
  useEffect(() => {
    document.documentElement.dataset.theme = t.dark ? "dark" : "light";
    if (firstTheme.current) { firstTheme.current = false; return; }
    const M = window.Motion;
    const icon = document.querySelector(".nav-theme-toggle:not(.nav-lang) .theme-icon");
    if (M && icon && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      M.animate(icon, { transform: ["rotate(-120deg) scale(0.4)", "rotate(0deg) scale(1)"], opacity: [0, 1] }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
    }
  }, [t.dark]);

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const page = PAGES.find((p) => p.path === route);
    document.title = page ? `${UI[page.k]} | ${PORTFOLIO_DATA.name === "Anas AlGhannam" && lang === "ar" ? "أنس الغنّام" : "Anas AlGhannam"}` : (lang === "ar" ? "أنس الغنّام | مهندس ذكاء اصطناعي" : "Anas AlGhannam | AI/ML Engineer");
    window.scrollTo(0, 0);
    const main = document.getElementById("main");
    if (main) main.focus({ preventScroll: true });
  }, [route, lang]);

  // Scroll-reveal motion (Motion, vendored in vendor/motion.js). Skipped for reduced motion.
  useEffect(() => {
    const M = window.Motion;
    const main = document.getElementById("main");
    if (!M || !main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SEL = ".hero .wrap > *, .section-head, .demo-prompts, .demo-input-wrap, .project, .exp, .skill-row, .subhead, .plain-list li, .badge-group, .explore-list li, .contact-form, .footer-links, .footer-title";
    const els = [...main.querySelectorAll(SEL)];
    els.forEach((el) => { el.style.opacity = "0"; });
    let n = 0;
    const stops = els.map((el) => {
      const delay = Math.min(n++, 6) * 0.07;
      return M.inView(el, () => {
        const a = M.animate(el, { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] });
        a.finished.then(() => { el.style.opacity = ""; el.style.transform = ""; });
      }, { amount: 0.1, margin: "0px 0px -6% 0px" });
    });
    return () => { stops.forEach((stop) => stop && stop()); els.forEach((el) => { el.style.opacity = ""; el.style.transform = ""; }); };
  }, [route]);

  const page = PAGES.find((p) => p.path === route);
  return (
    <>
      <a className="skip-link" href="#main">{UI.skip}</a>
      <header className="site-header">
        <Nav route={route} dark={t.dark} onToggle={() => setTweak("dark", !t.dark)} lang={lang} onLang={onLang} />
      </header>
      <main id="main" tabIndex={-1} className={route === "home" ? "page page-home" : "page"}>
        {page ? page.C() : (<><Hero /><Explore pages={PAGES.map((p) => ({ path: p.path, label: UI[p.k], desc: UI[p.d] }))} /></>)}
      </main>
      <SiteFooter />
      <div className={`lang-overlay ${switching ? "on" : ""}`} aria-hidden="true">
        <span className="lang-spinner" />
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
