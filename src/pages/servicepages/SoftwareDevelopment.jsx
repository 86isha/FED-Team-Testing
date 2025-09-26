// // pages/services/SoftwareDevelopment.jsx
// import Layout from "../../components/ServicesLayout";

// export default function SoftwareDevelopment() {
//   return (
//     <Layout
//       title="Software Development"
//       subtitle="Custom software solutions tailored to your business needs."
//       bannerImg="https://mailchimp.com/ctf/images/yzco4xsimv0y/4BOMY7Hzoa3xFaoVgolLCa/b6fd7823057f45c030b474931589e70b/header__1_.png?w=1520&fm=avif&q=60"
//       intro="We plan, build, and scale robust software that maps to your exact workflows."
//       description="From discovery to deployment, we deliver reliable applications with clean architecture, CI/CD, testing, and documentation. Expect measurable outcomes, not just code."
//       items={[
//         {
//           heading: "Enterprise Applications",
//           copy: "Secure role-based apps to streamline operations and unify data across teams.",
//           img: "https://mailchimp.com/ctf/images/yzco4xsimv0y/4BOMY7Hzoa3xFaoVgolLCa/b6fd7823057f45c030b474931589e70b/header__1_.png?w=1520&fm=avif&q=60",
//         },
//         {
//           heading: "SaaS Products",
//           copy: "Multi-tenant SaaS with subscriptions, metering, admin panels, and analytics.",
//           img: "https://mailchimp.com/ctf/images/yzco4xsimv0y/4BOMY7Hzoa3xFaoVgolLCa/b6fd7823057f45c030b474931589e70b/header__1_.png?w=1520&fm=avif&q=60",
//         },
//         {
//           heading: "API Development",
//           copy: "REST/GraphQL APIs with versioning, rate limiting, and great developer DX.",
//           img: "https://mailchimp.com/ctf/images/yzco4xsimv0y/4BOMY7Hzoa3xFaoVgolLCa/b6fd7823057f45c030b474931589e70b/header__1_.png?w=1520&fm=avif&q=60",
//         },
//       ]}
//       ctas={{
//         primary: { label: "Book a discovery call", href: "/contact?service=software-development" },
//         secondary: { label: "See case studies", href: "/work" },
//       }}
//       faqs={[
//         { q: "Which stacks do you use?", a: "Node/TypeScript, Python, Postgres, Redis, Docker/K8s—fit to your context." },
//         { q: "Do you maintain after launch?", a: "Yes—SLAs, monitoring, updates, and an agreed release cadence." },
//       ]}
//     />
//   );
// }


import React, { useEffect, useRef, useState } from "react";
import "./software-dev.css";

export default function SoftwareDevelopment() {
  // Sticky subnav active state
  const [active, setActive] = useState("overview");
  const sections = ["overview", "capabilities", "features", "case-studies", "faq", "get-started"];
  const observerRef = useRef(null);

  useEffect(() => {
    const opts = { rootMargin: "-40% 0px -50% 0px", threshold: 0 };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, opts);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    observerRef.current = io;
    return () => io.disconnect();
  }, []);

  return (
    <div className="sd-wrap">
      {/* HERO */}
      <header className="sd-hero">
        <div className="sd-hero__bg" />
        <div className="sd-container sd-hero__inner">
          <p className="sd-eyebrow">Software Development</p>
          <h1 className="sd-title">
            Build scalable products—faster, safer, and with measurable impact
          </h1>
          <p className="sd-subtitle">
            From idea to launch, we design, develop, and operate modern apps with clean
            architecture, secure cloud, and conversion-focused UX.
          </p>
          <div className="sd-cta-row">
            <a className="sd-btn sd-btn--primary" href="/contact">Get a proposal</a>
            <a className="sd-btn sd-btn--ghost" href="/services">See all services</a>
          </div>
          <div className="sd-hero__art" aria-hidden="true" />
        </div>
      </header>

      {/* STICKY SUB-NAV */}
      <nav className="sd-subnav">
        <div className="sd-container sd-subnav__row">
          {[
            ["overview","Overview"],
            ["capabilities","Capabilities"],
            ["features","Features"],
            ["case-studies","Case studies"],
            ["faq","FAQ"],
            ["get-started","Get started"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`sd-subnav__link ${active===id ? "is-active" : ""}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <main>
        {/* OVERVIEW (Alt blocks, like Mailchimp sections) */}
        <section id="overview" className="sd-section">
          <div className="sd-container">
            <div className="sd-split">
              <div className="sd-split__txt">
                <h2>Ship value quickly with a modern stack</h2>
                <p>
                  We use proven patterns—domain-driven design, clean APIs, CI/CD, and observability—
                  to deliver features in weeks, not months. Reduce risk, accelerate learning, and keep
                  total cost in control.
                </p>
                <ul className="sd-list">
                  <li>React/Next.js, Node/Java, Python APIs</li>
                  <li>Postgres, MongoDB, Redis; event queues</li>
                  <li>Docker + Kubernetes; IaC with Terraform</li>
                </ul>
              </div>
              <div className="sd-split__media sd-media-card">
                <div className="sd-media-img sd-img--code" />
                <p className="sd-media-cap">Clean architecture, typed APIs, automated tests</p>
              </div>
            </div>

            <div className="sd-split sd-split--rev">
              <div className="sd-split__txt">
                <h2>Performance, security & reliability—built-in</h2>
                <p>
                  Performance budgets, OWASP-aligned security reviews, and error budgets with SLOs keep
                  your product fast, safe, and stable under load.
                </p>
                <ul className="sd-list">
                  <li>Auth, roles, rate-limits, audit logs</li>
                  <li>SAST/DAST checks in pipeline</li>
                  <li>Tracing + metrics + structured logs</li>
                </ul>
              </div>
              <div className="sd-split__media sd-media-card">
                <div className="sd-media-img sd-img--metrics" />
                <p className="sd-media-cap">Dashboards for latency, errors, and throughput</p>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES GRID (akin to feature groups) */}
        <section id="capabilities" className="sd-section sd-section--alt">
          <div className="sd-container">
            <h2 className="sd-center">End-to-end capabilities</h2>
            <p className="sd-center sd-muted">Everything you need from discovery to post-launch growth.</p>
            <div className="sd-grid">
              {[
                ["Product discovery","User journeys, scope, prioritisation"],
                ["UX/UI & Design systems","Design tokens, accessibility, patterns"],
                ["Web & Mobile apps","React/Next.js, Android/iOS, PWAs"],
                ["Back-end & APIs","REST/GraphQL, microservices, eventing"],
                ["Cloud & DevOps","AWS/Azure/GCP, CI/CD, IaC, K8s"],
                ["Data & Analytics","Warehousing, dashboards, experimentation"],
              ].map(([t, d]) => (
                <article key={t} className="sd-card">
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES (alternating) */}
        <section id="features" className="sd-section">
          <div className="sd-container">
            <div className="sd-feature">
              <div className="sd-feature__media sd-media-card">
                <div className="sd-media-img sd-img--deploy" />
              </div>
              <div className="sd-feature__txt">
                <h2>Zero-drama releases</h2>
                <p>Feature flags, blue-green deploys, and rollbacks—so launches are boring in the best way.</p>
                <ul className="sd-list">
                  <li>Canary + health checks + alerts</li>
                  <li>Staging parity, seed data, snapshots</li>
                  <li>Auto-scaling under traffic spikes</li>
                </ul>
              </div>
            </div>

            <div className="sd-feature sd-feature--rev">
              <div className="sd-feature__media sd-media-card">
                <div className="sd-media-img sd-img--secure" />
              </div>
              <div className="sd-feature__txt">
                <h2>Security that scales</h2>
                <p>
                  Secrets management, principle of least privilege, and continuous scans keep regulators
                  and customers happy.
                </p>
                <ul className="sd-list">
                  <li>OWASP checks, SBOM, dependency audits</li>
                  <li>WAF, bot protection, rate-limits</li>
                  <li>Backups, disaster recovery plans</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CASE STUDIES / SOCIAL PROOF */}
        <section id="case-studies" className="sd-section sd-section--alt">
          <div className="sd-container">
            <h2 className="sd-center">Results our clients see</h2>
            <div className="sd-proof">
              <div className="sd-proof__item">
                <div className="sd-kpi">↑ 35%</div>
                <p className="sd-kpi-cap">conversion uplift after UX overhaul</p>
              </div>
              <div className="sd-proof__item">
                <div className="sd-kpi">↓ 28%</div>
                <p className="sd-kpi-cap">cloud costs with right-sizing & caching</p>
              </div>
              <div className="sd-proof__item">
                <div className="sd-kpi">99.95%</div>
                <p className="sd-kpi-cap">targeted uptime with SRE practices</p>
              </div>
            </div>

            <blockquote className="sd-quote">
              “SOSEO launched features twice as fast without sacrificing quality. Our release days are calm now.”
              <cite>— Product Head, SaaS client</cite>
            </blockquote>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="sd-section">
          <div className="sd-container">
            <h2 className="sd-center">Frequently asked questions</h2>
            <div className="sd-faq">
              {faqData.map((qa) => <FaqItem key={qa.q} {...qa} />)}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section id="get-started" className="sd-section sd-cta-band">
          <div className="sd-container sd-cta-band__row">
            <div>
              <p className="sd-eyebrow">Next step</p>
              <h2>Book a 15-min product consult</h2>
              <p className="sd-muted">We’ll map quick wins and a 60-day delivery plan for your roadmap.</p>
            </div>
            <div className="sd-cta-row">
              <a className="sd-btn sd-btn--primary" href="/contact">Talk to an expert</a>
              <a className="sd-btn sd-btn--ghost" href="/case-studies">See case studies</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`sd-qa ${open ? "is-open" : ""}`}>
      <button className="sd-qa__q" onClick={() => setOpen(!open)}>
        <span>{q}</span><span className="sd-qa__chev">⌄</span>
      </button>
      <div className="sd-qa__a">{a}</div>
    </div>
  );
}

const faqData = [
  { q: "How do you price a new build?",
    a: "We estimate in milestones with clear deliverables. Typical builds start with discovery, then sprint-based execution." },
  { q: "Can you work with our existing stack?",
    a: "Yes—React/Next.js, Node/Java/Python backends, Postgres/Mongo, and AWS/Azure/GCP." },
  { q: "What’s the usual timeline?",
    a: "MVPs often ship in 6–10 weeks, depending on scope and integrations." },
  { q: "Do you support after launch?",
    a: "Yes—SLA support, SRE, cost audits, and iterative roadmaps." },
];
