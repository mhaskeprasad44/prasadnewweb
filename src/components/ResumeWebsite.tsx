import { PRASAD_PROFILE } from "@/data/profile";

function PhoneSvg({ color = "#00bf5d" }: { color?: string }) {
  return (
    <svg
      width={15}
      height={15}
      className="c-ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppSvg({ color = "#25D366" }: { color?: string }) {
  return (
    <svg
      width={16}
      height={16}
      className="c-ico"
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.328-1.766-.641-3.078-1.328-5.094-4.438-5.25-4.641-.156-.203-1.25-1.656-1.25-3.156 0-1.5.781-2.25 1.063-2.563.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.391-.25.656-.156.266.094 1.703.813 1.984.953.281.141.469.203.547.328.078.125.078.703-.172 1.406z" />
    </svg>
  );
}

export function ResumeWebsite() {
  const { patseer, ip8, pageEnd, funnelStages } = PRASAD_PROFILE;
  const featuredProjects = PRASAD_PROFILE.projects.filter(
    (proj) => proj.num !== "01"
  );

  return (
    <div id="top" className="page-wrap">
      <article className="sheet-outer">
        {/* Hero Header */}
        <header className="cover-top">
          <div className="cover-head-row">
            <h1 className="wordmark">{PRASAD_PROFILE.name}</h1>
            <div className="sub-role">
              Performance Marketer · Paid Ads, ABM, SEO, GEO &amp; AI
            </div>
          </div>

          {/* Contact Bar (Phone & WhatsApp Only) */}
          <div className="contact-bar" aria-label="Contact details">
            <div className="contact-links">
              <a
                className="contact-item"
                href={PRASAD_PROFILE.contact.phoneHref}
              >
                <PhoneSvg />
                <span className="link-u">{PRASAD_PROFILE.contact.phone}</span>
              </a>
              <a
                className="contact-item"
                href={PRASAD_PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppSvg />
                <span className="link-u">
                  WhatsApp: {PRASAD_PROFILE.contact.whatsapp}
                </span>
              </a>
            </div>
            <span className="contact-loc">
              {PRASAD_PROFILE.location} · Open to Roles
            </span>
          </div>

          {/* Platform Chips */}
          <div className="hero-chips" aria-label="Core platforms and stack">
            {PRASAD_PROFILE.heroChips.map((chip) => (
              <span
                key={chip.label}
                className={`hero-chip ${
                  "dark" in chip && chip.dark ? "hero-chip--dark" : ""
                }`}
              >
                <span
                  className="chip-dot"
                  style={{ backgroundColor: chip.color }}
                />
                {chip.label}
              </span>
            ))}
          </div>

          <p className="summary">
            <strong>{PRASAD_PROFILE.summaryLead}</strong>{" "}
            {PRASAD_PROFILE.summary}
          </p>

          {/* 4-Col Snapshot Bar */}
          <div className="snapshot-bar">
            {PRASAD_PROFILE.snapshotCells.map((cell) => (
              <div key={cell.label} className="snapshot-cell">
                <span className="snapshot-k">{cell.label}</span>
                <span className="snapshot-v">
                  {"live" in cell && cell.live ? (
                    <span className="dot-live" />
                  ) : null}
                  {cell.value}
                </span>
              </div>
            ))}
          </div>
        </header>

        {/* 6-Col Hero KPI Strip */}
        <section className="metrics-strip" aria-label="Headline metrics">
          {PRASAD_PROFILE.heroMetrics.map((m) => (
            <div key={m.label} className="metric-cell">
              <div className="metric-num">{m.num}</div>
              <div className="metric-lbl">{m.label}</div>
            </div>
          ))}
        </section>

        {/* Section 01: Core Skills */}
        <div id="skills" className="sec-head">
          <span className="sec-head-title">
            Core Skills, Martech Stack &amp; AI Systems
          </span>
          <span className="sec-head-code">01 // 6 PILLARS · PAID · GEO · AI · WEB</span>
        </div>

        <section className="skills-grid" aria-label="Core skills architecture">
          {PRASAD_PROFILE.skillCards.map((card) => (
            <div
              key={card.code}
              className={`skill-card ${
                card.featured ? "skill-card--featured" : ""
              }`}
            >
              <div className="skill-head">
                <span
                  className={`skill-badge ${
                    card.darkTextBadge ? "skill-badge--darktext" : ""
                  }`}
                  style={{ backgroundColor: card.swatch }}
                >
                  {card.code}
                </span>
                <span className="skill-kpi">{card.kpi}</span>
              </div>
              <div className="skill-desc">{card.summary}</div>
              <div className="skill-tags">
                {card.tags.map((tag) => {
                  const isHi = "hi" in tag && tag.hi;
                  return (
                    <span
                      key={tag.label}
                      className={`skill-tag ${isHi ? "skill-tag--hi" : ""}`}
                    >
                      {tag.label}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* Section 02: Work Experience */}
        <div id="experience" className="sec-head">
          <span className="sec-head-title">
            Work Experience &amp; Pipeline Ownership
          </span>
          <span className="sec-head-code">02 // B2B SAAS + AGENCY CONSULTING</span>
        </div>

        {/* PatSeer */}
        <section className="exp-block">
          <div className="exp-top">
            <span className="exp-co">{patseer.company}</span>
            <span className="exp-meta">Apr 2024 – Present · Pune, India</span>
          </div>
          <div className="exp-role">
            {patseer.roles.map((r) => `${r.title} (${r.period})`).join(" · ")}
          </div>
          <div className="budget-pills">
            <span className="budget-pill budget-pill--cyan">
              PatSeer LinkedIn Ads: ₹300K/mo
            </span>
            <span className="budget-pill budget-pill--yellow">
              PatSeer Google Ads: ₹200K/mo
            </span>
            <span className="budget-pill">
              Combined 2-Domain Spend: ₹900K/mo
            </span>
          </div>
          <ul className="bullets">
            {patseer.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>

        {/* Product Growth Spotlight: ip8.patseer.com */}
        <section className="exp-block exp-block--accent">
          <div className="exp-top">
            <span className="exp-co">
              Product Growth Spotlight:{" "}
              <a
                className="link-u"
                href={ip8.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ip8.name}
              </a>
            </span>
            <span className="exp-meta">Jun 2025 – Present · Shared Paid Funnel</span>
          </div>
          <div className="exp-role">
            End-to-End Product Marketing, Web Engineering, LinkedIn ABM, Google
            Ads &amp; AI Search (GEO/AEO)
          </div>
          <div className="budget-pills">
            <span className="budget-pill budget-pill--magenta">
              IP8 LinkedIn Ads: ₹200K/mo
            </span>
            <span className="budget-pill budget-pill--yellow">
              IP8 Google Ads: ₹200K/mo
            </span>
            <span className="budget-pill">
              10x LinkedIn Scale: ₹50K → ₹500K/mo
            </span>
          </div>

          <div className="funnel-grid">
            {funnelStages.map((stage) => (
              <div key={stage.num} className="funnel-col">
                <div className="funnel-tag">
                  <span
                    className="swatch-dot"
                    style={{ backgroundColor: stage.swatch }}
                  />
                  {stage.num}: {stage.title}
                </div>
                <div className="funnel-desc">{stage.desc}</div>
              </div>
            ))}
          </div>

          <ul className="bullets">
            {ip8.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>

        {/* Page End Company */}
        <section className="exp-block">
          <div className="exp-top">
            <span className="exp-co">
              {pageEnd.company}: {pageEnd.role}
            </span>
            <span className="exp-meta">Oct 2018 – Mar 2024 · Pune, India</span>
          </div>
          <div className="exp-role">
            Agency Consulting · {pageEnd.badge}
          </div>
          <ul className="bullets">
            {pageEnd.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>

        {/* Section 03: Projects */}
        <div id="projects" className="sec-head">
          <span className="sec-head-title">
            Selected High-Impact Projects &amp; Growth Builds
          </span>
          <span className="sec-head-code">03 // LIVE PRODUCTION</span>
        </div>

        <section className="work-grid" aria-label="Selected production builds">
          {featuredProjects.map((proj) => (
            <div key={proj.num} className="work-card">
              <div>
                <div className="work-top">
                  <span className="work-title">
                    <a
                      className="link-u"
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {proj.name}
                    </a>
                  </span>
                  <span className="work-cat">{proj.category}</span>
                </div>
                <div className="work-desc">{proj.desc}</div>
              </div>
              <div className="work-tags">
                {proj.stack.map((tag) => (
                  <span key={tag} className="work-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Section 04: Education & Certifications */}
        <div id="credentials" className="sec-head">
          <span className="sec-head-title">
            Education, Verified Certifications &amp; Languages
          </span>
          <span className="sec-head-code">04 // CREDENTIALS</span>
        </div>

        <section className="bottom-grid" aria-label="Education and certifications">
          <div className="edu-box">
            <div className="mini-head">Education &amp; Languages</div>
            {PRASAD_PROFILE.education.map((edu) => (
              <div key={edu.degree} className="edu-row">
                <span>
                  <strong>{edu.degree}</strong>
                  <br />
                  {edu.institution}
                </span>
                <span className="exp-meta">{edu.period}</span>
              </div>
            ))}
            <div className="edu-meta">
              <strong>Languages:</strong> {PRASAD_PROFILE.languages.join(", ")} &nbsp;·&nbsp;{" "}
              <strong>Location:</strong> {PRASAD_PROFILE.location}
            </div>
          </div>

          <div className="cert-box">
            <div className="mini-head">
              Certifications ({PRASAD_PROFILE.certifications.length} Verified)
            </div>
            <div className="cert-pills">
              {PRASAD_PROFILE.certifications.map((cert) => (
                <span key={cert} className="cert-pill">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Closing Footer */}
        <footer className="closing-footer">
          <div>
            <div className="closing-title">
              PRASAD MHASKE · FULL-FUNNEL B2B PERFORMANCE &amp; GROWTH
            </div>
            <div className="closing-sub">
              PAID MEDIA ₹900K/MO (LINKEDIN ₹500K + GOOGLE ADS ₹400K) · META ADS
              · ABM · SEO/GEO · GROKBOT AUTOMATION &amp; ANTIGRAVITY ·
              REACT/NEXT.JS
            </div>
          </div>
          <div className="no-print closing-actions">
            <a href={PRASAD_PROFILE.contact.phoneHref} className="web-btn">
              Call {PRASAD_PROFILE.contact.phone}
            </a>
            <a
              href={PRASAD_PROFILE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="web-btn web-btn--wa"
            >
              WhatsApp
            </a>
          </div>
        </footer>
      </article>

      {/* Floating Call & WhatsApp Action Buttons */}
      <div className="no-print floating-actions" aria-label="Direct Contact Actions">
        <a
          href={PRASAD_PROFILE.contact.phoneHref}
          className="float-btn float-btn--call"
          aria-label={`Call ${PRASAD_PROFILE.contact.phone}`}
        >
          <PhoneSvg color="#0c0c0c" />
          <span>Call</span>
        </a>
        <a
          href={PRASAD_PROFILE.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn float-btn--wa"
          aria-label={`WhatsApp ${PRASAD_PROFILE.contact.whatsapp}`}
        >
          <WhatsAppSvg color="#0c0c0c" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
