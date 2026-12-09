/* global React, PORTFOLIO_DATA */
const { useState, useEffect, useRef } = React;

// Reveal is intentionally a plain wrapper: no scroll animation, no hidden content.
function Reveal({ children, as: Tag = "div", className = "", delay, ...rest }) {
  return <Tag className={className} {...rest}>{children}</Tag>;
}

function SectionHead({ id, title, lede }) {
  return (
    <div className="section-head">
      <h2 className="section-title" id={id}>{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}

function Avatar({ name }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img className="avatar" src="assets/profile.jpg?v=1" alt={name} width="120" height="120" decoding="async" onError={() => setOk(false)} />;
}

function Hero() {
  const d = PORTFOLIO_DATA;
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="wrap">
        <Avatar name={d.name} />
        <h1 className="hero-name" id="hero-name">{d.name}</h1>
        <p className="hero-roles">{d.roles.join(" · ")}</p>
        <p className="hero-tagline">
          {d.tagline.pre} <span className="accent">{d.tagline.accent}</span> {d.tagline.post}
        </p>
        <p className="hero-meta">{d.location} · {d.education.degree}{UI.sep}{d.education.school}</p>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="metrics" aria-label="Selected metrics">
      <div className="wrap">
        <ul className="metrics-grid">
          {PORTFOLIO_DATA.metrics.map((m, i) => (
            <li key={i}>
              <div className="metric-num">{m.value}</div>
              <div className="metric-label">{m.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Live AI demo, uses window.claude.complete
// ────────────────────────────────────────────────────────────────────────────

function buildSystemPrompt() {
  const d = PORTFOLIO_DATA;
  return [
    `You are an assistant embedded in the portfolio site of ${d.name}, an AI/ML Engineer and Research Assistant based in ${d.location}.`,
    `Answer questions about his background, work and skills based ONLY on the facts below. Be concise (2-4 short sentences max), warm but professional, and never invent details.`,
    "",
    "## Summary",
    d.summary,
    "",
    "## Roles",
    d.roles.join(", "),
    "",
    "## Experience",
    ...d.experience.map(e => `- ${e.role} at ${e.org} (${e.period}): ${e.bullets.join(" ")}`),
    "",
    "## Featured Projects",
    ...d.projects.map(p => `- ${p.title} (${p.year}): ${p.summary} Stack: ${p.stack.join(", ")}.`),
    "",
    "## Skills",
    ...Object.entries(d.skills).map(([k, v]) => `- ${k}: ${v.join(", ")}`),
    "",
    "## Education",
    `${d.education.degree}, ${d.education.school}, ${d.education.period}.`,
    "",
    "If asked something outside this scope (politics, unrelated chitchat, hypothetical opinions), politely redirect to his work."
  ].join("\n");
}

function LiveDemo() {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  async function ask(prompt) {
    const question = (prompt ?? q).trim();
    if (!question || loading) return;
    setTouched(true);
    setLoading(true);
    setA("");
    try {
      const res = await fetch("https://portfolio-ai-proxy.anas-alghannam00.workers.dev", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "user", content: `${buildSystemPrompt()}\n\n## Question\n${question}${UI.answerIn}` }
          ]
        })
      });
      if (!res.ok) throw new Error(await res.text());
      const { text } = await res.json();
      // Simulated typing
      let i = 0;
      const out = String(text || "").trim();
      const step = () => {
        i = Math.min(out.length, i + Math.max(1, Math.round(out.length / 80)));
        setA(out.slice(0, i));
        if (i < out.length) setTimeout(step, 18);
      };
      step();
    } catch (err) {
      setA(UI.askError + PORTFOLIO_DATA.contact.email + ".");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section" id="ask" aria-labelledby="ask-title">
      <div className="wrap">
        <SectionHead
          id="ask-title"
          title={UI.askTitle}
          lede={UI.askLede}
        />
        <div className="demo-prompts">
          {UI.prompts.map((p) => (
            <button key={p} className="demo-chip" onClick={() => { setQ(p); ask(p); }} disabled={loading}>{p}</button>
          ))}
        </div>
        <form className="demo-input-wrap" onSubmit={(e) => { e.preventDefault(); ask(); }}>
          <input
            className="demo-input"
            aria-label={UI.yourQuestion}
            placeholder={UI.askPlaceholder}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            disabled={loading}
          />
          <button className="demo-send" type="submit" disabled={loading}>{loading ? UI.asking : UI.askBtn}</button>
        </form>
        <div className={`demo-output ${!touched ? "empty" : ""}`} aria-live="polite">
          {!touched && UI.askEmpty}
          {touched && a}
        </div>
        <p className="demo-credit">Powered by Groq</p>
      </div>
    </section>
  );
}

function Project({ project, isOpen, onToggle }) {
  const btnId = `proj-btn-${project.id}`;
  const panelId = `proj-panel-${project.id}`;
  return (
    <li className="project">
      <h3>
        <button type="button" id={btnId} className="project-toggle" aria-expanded={isOpen} aria-controls={panelId} onClick={onToggle}>
          <span className="project-title">{project.title}</span>
          <span className="project-meta">{project.year}</span>
          <span className="project-summary">{project.summary}</span>
          <span className="project-chevron" aria-hidden="true" />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={btnId} className="project-detail" hidden={!isOpen}>
        <p className="detail-label">{UI.whatItDoes}</p>
        <ul className="detail-bullets">
          {project.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
        <p className="detail-label">{UI.stackLabel}</p>
        <p className="stack-text">{project.stack.join(" · ")}</p>
        <p className="detail-role">{UI.roleLabel}{project.role}</p>
      </div>
    </li>
  );
}

function Projects() {
  const [openId, setOpenId] = useState(PORTFOLIO_DATA.projects[0].id);
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead
          id="work-title"
          title={UI.workTitle}
          lede={UI.workLede}
        />
        <ul className="projects-list">
          {PORTFOLIO_DATA.projects.map((p) => (
            <Project key={p.id} project={p} isOpen={openId === p.id} onToggle={() => setOpenId(openId === p.id ? null : p.id)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHead
          id="exp-title"
          title={UI.expTitle}
          lede={UI.expLede}
        />
        <ul className="exp-list">
          {PORTFOLIO_DATA.experience.map((e, i) => (
            <li className="exp" key={i}>
              <div className="exp-period">{e.period}</div>
              <div>
                <h3 className="exp-role">{e.role}</h3>
                <p className="exp-org">{e.org} · {e.type}</p>
                <ul className="exp-bullets">
                  {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  const skills = PORTFOLIO_DATA.skills;
  const badgeCount = PORTFOLIO_DATA.badges.reduce((n, g) => n + g.items.length, 0);
  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <SectionHead
          id="stack-title"
          title={UI.stackTitle}
          lede={UI.stackLede}
        />
        <dl className="skills-list">
          {Object.keys(skills).map((cat) => (
            <div className="skill-row" key={cat}>
              <dt>{cat}</dt>
              <dd>{skills[cat].join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h3 className="subhead">{UI.certs}</h3>
        <ul className="plain-list">
          {PORTFOLIO_DATA.certificates.map((c) => (
            <li key={c.title}>
              <span className="li-title">{c.title}<span className="li-sub">{c.issuer}</span></span>
              <span className="li-date">{c.date}</span>
            </li>
          ))}
        </ul>

        <h3 className="subhead">{UI.badges} <span style={{ color: "var(--text-dim)", fontWeight: 400 }}>({badgeCount})</span></h3>
        {PORTFOLIO_DATA.badges.map((group) => (
          <details key={group.issuer} className="badge-group">
            <summary>
              <span className="sum-left">{group.issuer}<span className="count">{group.items.length} {UI.badgesN}</span></span>
            </summary>
            <ul className="plain-list">
              {group.items.map((b) => (
                <li key={b.title}>
                  <span className="li-title">{b.title}</span>
                  <span className="li-date">{b.date}</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Footer / contact
// ────────────────────────────────────────────────────────────────────────────
function ContactPage() {
  const c = PORTFOLIO_DATA.contact;
  const [form, setForm] = React.useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = React.useState("idle"); // idle | sending | sent | error
  const [sentTo, setSentTo] = React.useState("");
  const okRef = React.useRef(null);
  React.useEffect(() => {
    if (status === "sent" && okRef.current) {
      okRef.current.focus();
      const M = window.Motion;
      if (M && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) M.animate(okRef.current, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
    }
  }, [status]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "50db71c7-5f69-4447-913d-cb6c55b8305a",
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSentTo(form.email);
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fields = [
    ["name", UI.name, "text", UI.phName, "name"],
    ["email", UI.email, "email", UI.phEmail, "email"],
    ["subject", UI.subject, "text", UI.phSubject, "off"]
  ];
  const field = (k) => fields.find((f) => f[0] === k);
  const input = (k) => {
    const [, label, type, ph, ac] = field(k);
    return (
      <div className="contact-field">
        <label className="contact-label" htmlFor={`c-${k}`}>{label}</label>
        <input id={`c-${k}`} className="contact-input" type={type} placeholder={ph} autoComplete={ac}
          value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required />
      </div>
    );
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 className="footer-title" id="contact-title">{UI.contactTitle}</h2>
        <div className="footer-grid">
          <ul className="footer-links">
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
            <li><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></li>
            <li><a href={c.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a href={c.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            <li><a href={c.credlyUrl} target="_blank" rel="noreferrer">Credly ↗</a></li>
            <li><span>{c.location}</span></li>
          </ul>
          {status === "sent" ? (
          <div className="contact-success" role="status" tabIndex={-1} ref={okRef}>
            <svg className="success-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6.5" /></svg>
            <h3>{UI.sentTitle}</h3>
            <p>{UI.sentText}<strong dir="ltr">{sentTo}</strong>.</p>
            <button type="button" className="contact-submit" onClick={() => setStatus("idle")}>{UI.sentAgain}</button>
          </div>
          ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-row">{input("name")}{input("email")}</div>
            {input("subject")}
            <div className="contact-field">
              <label className="contact-label" htmlFor="c-message">{UI.message}</label>
              <textarea id="c-message" className="contact-input contact-textarea" placeholder={UI.phMessage}
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            </div>
            <button className="contact-submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? UI.sending : UI.send}
            </button>
            <p role="status">{status === "error" && <span className="contact-error">{UI.sendError}</span>}</p>
          </form>
          )}
        </div>
      </div>
    </section>
  );
}

function HomeAbout() {
  const d = PORTFOLIO_DATA;
  const [ra, roypow] = [d.experience[0], d.experience[1]];
  const steps = [
    { period: ra.period, title: `${ra.role}, ${ra.org}`, text: ra.bullets[0] },
    { period: roypow.period, title: `${roypow.role}, ${roypow.org}`, text: roypow.bullets[0] },
    { period: d.education.period, title: UI.gradTitle, text: `${d.education.degree}${UI.sep}${d.education.school}` }
  ];
  return (
    <>
      <section className="section about" aria-labelledby="about-title">
        <div className="wrap">
          <h2 className="section-title" id="about-title">{UI.aboutTitle}</h2>
          <div className="about-body">
            {UI.about.map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </div>
      </section>
      <section className="section about" aria-labelledby="since-title">
        <div className="wrap">
          <SectionHead id="since-title" title={UI.sinceTitle} lede={UI.sinceLede} />
          <ol className="timeline">
            {steps.map((st, i) => (
              <li key={i}>
                <span className="tl-period">{st.period}</span>
                <span className="tl-body"><strong>{st.title}</strong><span className="tl-text">{st.text}</span></span>
              </li>
            ))}
          </ol>
          <p className="tl-before">{UI.before}</p>
        </div>
      </section>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap"><p>© {new Date().getFullYear()} Anas AlGhannam</p></div>
    </footer>
  );
}

Object.assign(window, { Reveal, Hero, Metrics, LiveDemo, Projects, Experience, Skills, ContactPage, SiteFooter, HomeAbout });
