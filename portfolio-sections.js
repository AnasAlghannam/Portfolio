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

function Hero() {
  const d = PORTFOLIO_DATA;
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const opts = { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Qatar", hour12: false };
      setTime(new Date().toLocaleTimeString("en-GB", opts) + " AST");
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="wrap">
        <h1 className="hero-name" id="hero-name">{d.name}</h1>
        <p className="hero-roles">{d.roles.join(" · ")}</p>
        <p className="hero-tagline">
          {d.tagline.pre} <span className="accent">{d.tagline.accent}</span> {d.tagline.post}
        </p>
        <dl className="hero-meta">
          <div><dt>Based</dt><dd>{d.location}</dd></div>
          <div><dt>Local time</dt><dd>{time}</dd></div>
          <div><dt>Education</dt><dd>{d.education.degree} · {d.education.school}</dd></div>
          <div><dt>Latest</dt><dd>Research Assistant — Qatar University</dd></div>
        </dl>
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
// Live AI demo — uses window.claude.complete
// ────────────────────────────────────────────────────────────────────────────
const SUGGESTED_PROMPTS = [
  "What kinds of AI projects has Anas built?",
  "Summarise his reinforcement-learning research.",
  "Is he a good fit for an AI Engineering role?",
  "What's his strongest technical stack?"
];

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
            { role: "user", content: `${buildSystemPrompt()}\n\n## Question\n${question}` }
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
      setA("Couldn't reach the model just now — try again, or email Anas directly at " + PORTFOLIO_DATA.contact.email + ".");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section" id="ask" aria-labelledby="ask-title">
      <div className="wrap">
        <SectionHead
          id="ask-title"
          title="Ask anything"
          lede="AI-powered, embedded right here in the page. Ask about Anas's research, projects, or stack and get an answer grounded in his actual work. The model only knows what's on this page."
        />
        <div className="demo-prompts">
          {SUGGESTED_PROMPTS.map((p) => (
            <button key={p} className="demo-chip" onClick={() => { setQ(p); ask(p); }} disabled={loading}>{p}</button>
          ))}
        </div>
        <form className="demo-input-wrap" onSubmit={(e) => { e.preventDefault(); ask(); }}>
          <input
            className="demo-input"
            aria-label="Your question"
            placeholder="Ask about a project, paper, or skill…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            disabled={loading}
          />
          <button className="demo-send" type="submit" disabled={loading}>{loading ? "Asking…" : "Ask"}</button>
        </form>
        <div className={`demo-output ${!touched ? "empty" : ""}`} aria-live="polite">
          {!touched && "Answers appear here. Pick a suggestion above, or type your own."}
          {touched && a}
        </div>
        <p className="demo-credit">Llama 3.1 · Groq</p>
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
          <span className="project-meta">{project.tag} · {project.year}</span>
          <span className="project-summary">{project.summary}</span>
          <span className="project-chevron" aria-hidden="true" />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={btnId} className="project-detail" hidden={!isOpen}>
        <p className="detail-label">What it does</p>
        <ul className="detail-bullets">
          {project.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
        <p className="detail-label">Stack</p>
        <p className="stack-text">{project.stack.join(" · ")}</p>
        <p className="detail-role">Role: {project.role}</p>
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
          title="Selected work"
          lede="Five projects across active research, shipped product, and independent study. Select a project to see details."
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
          title="Experience"
          lede="Research, applied engineering, and infrastructure, across academic, corporate, and independent contexts."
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
          title="Stack"
          lede="Deep in the AI/ML stack (TensorFlow, PyTorch, Hugging Face) and equally comfortable in the front-end and embedded worlds."
        />
        <dl className="skills-list">
          {Object.keys(skills).map((cat) => (
            <div className="skill-row" key={cat}>
              <dt>{cat}</dt>
              <dd>{skills[cat].join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h3 className="subhead">Certificates</h3>
        <ul className="plain-list">
          {PORTFOLIO_DATA.certificates.map((c) => (
            <li key={c.title}>
              <span className="li-title">{c.title}<span className="li-sub">{c.issuer}</span></span>
              <span className="li-date">{c.date}</span>
            </li>
          ))}
        </ul>

        <h3 className="subhead">Badges <span style={{ color: "var(--text-dim)", fontWeight: 400 }}>({badgeCount})</span></h3>
        {PORTFOLIO_DATA.badges.map((group) => (
          <details key={group.issuer} className="badge-group">
            <summary>
              <span className="sum-left">{group.issuer}<span className="count">{group.items.length} badges</span></span>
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
function Footer() {
  const c = PORTFOLIO_DATA.contact;
  const [form, setForm] = React.useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = React.useState("idle"); // idle | sending | sent | error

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
    ["name", "Name", "text", "Your name", "name"],
    ["email", "Email", "email", "your@email.com", "email"],
    ["subject", "Subject", "text", "What's this about?", "off"]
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
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 className="footer-title" id="contact-title">Let's build something intelligent</h2>
        <div className="footer-grid">
          <ul className="footer-links">
            <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
            <li><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></li>
            <li><a href={c.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a href={c.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            <li><a href={c.credlyUrl} target="_blank" rel="noreferrer">Credly ↗</a></li>
            <li><span>{c.location}</span></li>
          </ul>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-row">{input("name")}{input("email")}</div>
            {input("subject")}
            <div className="contact-field">
              <label className="contact-label" htmlFor="c-message">Message</label>
              <textarea id="c-message" className="contact-input contact-textarea" placeholder="Your message..."
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            </div>
            <button className="contact-submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : status === "sent" ? "Message sent" : "Send message"}
            </button>
            <p role="status">{status === "error" && <span className="contact-error">Something went wrong. Try emailing directly.</span>}</p>
          </form>
        </div>
        <p className="footer-bottom">© {new Date().getFullYear()} Anas AlGhannam</p>
      </div>
    </footer>
  );
}

Object.assign(window, { Reveal, Hero, Metrics, LiveDemo, Projects, Experience, Skills, Footer });
