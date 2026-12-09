/* global React, ReactDOM, Hero, Metrics, LiveDemo, Projects, Experience, Skills, Footer,
          TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle, useTweaks */
const { useEffect, useState } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#f6c177",
  "density": "regular",
  "dark": true
}/*EDITMODE-END*/;

function Nav({ dark, onToggle }) {
  return (
    <nav className="wrap nav-inner" aria-label="Primary">
      <ul className="nav-links">
        <li><a href="#ask">Ask</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#stack">Stack</a></li>
      </ul>
      <div className="nav-actions">
        <button type="button" className="nav-theme-toggle" onClick={onToggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
          <span className={`nav-theme-icon ${dark ? "is-dark" : "is-light"}`} aria-hidden="true" />
          <span className="nav-theme-label">{dark ? "Dark" : "Light"}</span>
        </button>
        <a className="nav-cta" href="#contact">Get in touch</a>
      </div>
    </nav>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.dataset.theme = t.dark ? "dark" : "light";
  }, [t.dark]);

  // The Tweaks panel is intentionally not rendered (kept in tweaks-panel.js, harmless).
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <Nav dark={t.dark} onToggle={() => setTweak("dark", !t.dark)} />
      </header>
      <main id="main">
        <Hero />
        <Metrics />
        <LiveDemo />
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
