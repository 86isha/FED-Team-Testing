// import { useState } from "react";

// import "./ServicesLayout.css"; 

// const Layout = ({ title, subtitle, items, bannerImg, intro, description }) => {
//   const [expanded, setExpanded] = useState(false);

//   return (
//     <div>
      
//       {/* Banner */}

//       <section className="position-relative  text-white " style={{fontFamily: "Times New Roman"}}>
//         <img
//           src={bannerImg}
//           alt={title}
//           className="img-fluid w-100"
//           style={{ height: "450px", objectFit: "cover" }}
//         />
//         <div
//           className="position-absolute top-0 start-0 w-100 h-100"
//           style={{
//             background:
//               "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.6))",
//           }}
//         ></div>
//         <div className="position-absolute translate-middle" style={{top:'50%', left:'50%'}}>
//           <h1 className="fw-bold mb-3">{title}</h1>
//         {/* Intro */}
        
//         </div>
//       </section>
//       <div className="container-lg text-center shadow border-0 rounded my-5" style={{backgroundColor:"#bdbdbd3b"}}>
//       {intro && <p className="lead pt-5 fw-semibold">{intro}</p>}

//         {/* Full description with toggle */}
//         <p className="desc pb-5 px-3">
//           { description }
//         </p>
//       </div>
    
        


    
      
//     </div>
//   );
// };

// export default Layout;

import { useMemo, useState, useEffect, useRef } from "react";
import "./ServicesLayout.css";

/**
 * Props:
 * - title: string
 * - subtitle?: string
 * - bannerImg: string
 * - intro?: string
 * - description?: string (long)
 * - items?: Array<{ id?:string, heading:string, copy:string, img?:string }>
 * - ctas?: { primary?: {label:string, href:string}, secondary?: {label:string, href:string} }
 * - faqs?: Array<{ q:string, a:string }>
 */
export default function Layout({
  title,
  subtitle,
  bannerImg,
  intro,
  description,
  items = [],
  ctas = {},
  faqs = [],
}) {
  const [expanded, setExpanded] = useState(false);

  // Build sections for the sticky sub-nav (like Mailchimp’s anchors)
  const sections = useMemo(
    () => [
      { id: "overview", label: "Overview" },
      { id: "features", label: "Features" },
      { id: "how-it-works", label: "How it works" },
      { id: "faq", label: "FAQ" },
      { id: "get-started", label: "Get started" },
    ],
    []
  );

  const navRef = useRef(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setStuck(!e.isIntersecting),
      { threshold: [1] }
    );
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="svc-page">
      {/* ===== Hero / Banner (Mailchimp-style: bold headline, supportive sub, CTAs) ===== */}
      <section
        className="svc-hero position-relative text-white"
        style={{ fontFamily: "Times New Roman" }}
        aria-label="Hero"
      >
        <img
          src={bannerImg}
          alt={title}
          className="img-fluid w-100 svc-hero-img"
          style={{ height: "520px", objectFit: "cover" }}
        />
        <div className="position-absolute top-0 start-0 w-100 h-100 svc-hero-overlay" />
        <div className="position-absolute svc-hero-content">
          <h1 className="fw-bold mb-3 display-5">{title}</h1>
          {subtitle && <p className="lead mb-4 opacity-95">{subtitle}</p>}
          {(ctas?.primary || ctas?.secondary) && (
            <div className="d-flex gap-3 flex-wrap">
              {ctas?.primary && (
                <a className="btn btn-light fw-semibold svc-btn-pill" href={ctas.primary.href}>
                  {ctas.primary.label}
                </a>
              )}
              {ctas?.secondary && (
                <a className="btn btn-outline-light fw-semibold svc-btn-pill" href={ctas.secondary.href}>
                  {ctas.secondary.label}
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ===== Sticky Sub-Nav (mimics Mailchimp section nav) ===== */}
      <div ref={navRef} />
      <nav className={`svc-subnav ${stuck ? "is-stuck shadow-sm" : ""}`} aria-label="Section navigation">
        <div className="container-lg d-flex align-items-center gap-3 flex-wrap">
          <ul className="svc-subnav-list">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="svc-subnav-link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ===== Overview / Intro ===== */}
      <section id="overview" className="container-lg my-5">
        {intro && <p className="lead fw-semibold text-center mb-4">{intro}</p>}
        {description && (
          <div className="svc-desc mx-auto">
            <p className={`mb-0 ${expanded ? "is-open" : "is-clamped"}`}>{description}</p>
            <button
              className="btn btn-link p-0 mt-2 fw-semibold svc-readmore"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls="long-desc"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          </div>
        )}
      </section>

      {/* ===== Benefits stripe (simple 3-up, Mailchimp vibe) ===== */}
      <section className="svc-benefits py-5">
        <div className="container-lg">
          <div className="row g-4">
            {[
              { h: "Plan smarter", p: "Organize campaigns, channels, and audiences in one place." },
              { h: "Publish faster", p: "Create and schedule posts across platforms with a clean workflow." },
              { h: "Measure what matters", p: "Track reach, clicks, and ROI with actionable insights." },
            ].map((b, i) => (
              <div key={i} className="col-12 col-md-4">
                <div className="svc-card h-100">
                  <div className="svc-num">{i + 1}</div>
                  <h3 className="h5 mb-2">{b.h}</h3>
                  <p className="mb-0">{b.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Features (Alternating rows from items[]) ===== */}
      <section id="features" className="container-lg my-5">
        <h2 className="h3 text-center mb-4">What you get</h2>
        <div className="d-flex flex-column gap-5">
          {items.map((it, idx) => (
            <div
              key={it.id ?? idx}
              className={`row align-items-center g-4 ${idx % 2 ? "flex-row-reverse" : ""}`}
            >
              <div className="col-12 col-lg-6">
                <div className="svc-feature-copy">
                  <h3 className="h4">{it.heading}</h3>
                  <p className="mb-0">{it.copy}</p>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="svc-feature-media">
                  {it.img ? (
                    <img
                      src={it.img}
                      className="img-fluid rounded-3 shadow-sm w-100"
                      style={{ objectFit: "cover", maxHeight: 360 }}
                      alt={it.heading}
                    />
                  ) : (
                    <div className="svc-media-placeholder">Image</div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-center text-muted">Add feature items to showcase capabilities.</div>
          )}
        </div>
      </section>

      {/* ===== How it works (3 steps) ===== */}
      <section id="how-it-works" className="svc-hiw py-5">
        <div className="container-lg">
          <h2 className="h3 text-center mb-4">How it works</h2>
          <div className="row g-4">
            {[
              { h: "Connect channels", p: "Link your social accounts in seconds." },
              { h: "Create & schedule", p: "Draft once, schedule everywhere with a calendar view." },
              { h: "Analyze & iterate", p: "See what’s working and refine your content strategy." },
            ].map((s, i) => (
              <div key={i} className="col-12 col-md-4">
                <div className="svc-step h-100">
                  <div className="svc-step-dot" aria-hidden="true">{i + 1}</div>
                  <h3 className="h5 mt-2">{s.h}</h3>
                  <p className="mb-0">{s.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="container-lg my-5">
        <h2 className="h3 text-center mb-4">Frequently asked questions</h2>
        <div className="svc-faq">
          {(faqs.length ? faqs : [
            { q: "Can I use this without switching tools?", a: "Yes — start with scheduling or analytics and expand as needed." },
            { q: "Is there a free plan?", a: "Offer a starter tier or trial to help teams evaluate the workflow." },
            { q: "Do you support multiple brands?", a: "Create workspaces/projects and invite collaborators as needed." },
          ]).map((f, i) => (
            <details key={i} className="svc-faq-item">
              <summary>{f.q}</summary>
              <div className="svc-faq-body">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section id="get-started" className="svc-cta text-center py-5">
        <div className="container-lg">
          <h2 className="h3 mb-2">Ready to level up your social?</h2>
          <p className="mb-4">Plan, publish, and prove ROI — all in one place.</p>
          {(ctas?.primary || ctas?.secondary) ? (
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              {ctas?.primary && (
                <a className="btn btn-dark fw-semibold svc-btn-pill" href={ctas.primary.href}>
                  {ctas.primary.label}
                </a>
              )}
              {ctas?.secondary && (
                <a className="btn btn-outline-dark fw-semibold svc-btn-pill" href={ctas.secondary.href}>
                  {ctas.secondary.label}
                </a>
              )}
            </div>
          ) : (
            <a className="btn btn-dark fw-semibold svc-btn-pill" href="#contact">
              Get started
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
