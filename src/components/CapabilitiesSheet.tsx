import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintChrome";

const INK_PLATES = [
  {
    code: "PAID",
    bg: "var(--mr-cyan)",
    text: "var(--mr-ink)",
    title: "Paid Media & ABM",
    desc: "Full-funnel LinkedIn Campaign Manager (TOFU–MOFU–BOFU, 1:1 & 1:few ABM), Google Search & PMax, and Meta Ads retargeting across US, UK, and global enterprise accounts.",
    pills: ["LinkedIn ₹500K/mo", "Google Ads ₹400K/mo", "Meta Ads", "ABM 1:1 / 1:Few"],
    metric: "₹900K/MO ACTIVE",
  },
  {
    code: "GEO",
    bg: "var(--mr-magenta)",
    text: "var(--mr-paper)",
    title: "SEO, AEO & AI Search",
    desc: "Technical SEO, Core Web Vitals speed engineering (-91% load time), backlink toxicity cleanup, and Generative Engine Optimization earning citations from ChatGPT, Perplexity & Claude.",
    pills: ["Technical SEO", "GEO & AEO", "DA 21→36", "-91% Load Time"],
    metric: "+200% TRAFFIC",
  },
  {
    code: "CRM",
    bg: "var(--mr-yellow)",
    text: "var(--mr-ink)",
    title: "Attribution & Intent",
    desc: "Strict UTM governance, GA4 & GTM conversion tracking, HubSpot, Salesforce & Zoho CRM pipeline synchronization, 6sense/Bombora buyer intent, and Looker Studio reporting.",
    pills: ["HubSpot CRM", "Salesforce", "Zoho CRM", "6sense · GA4 · GTM"],
    metric: "+56% MQL→SQL",
  },
  {
    code: "WEB+AI",
    bg: "var(--mr-green)",
    text: "var(--mr-ink)",
    title: "Web CRO & AI Agents",
    desc: "Direct web engineering in React, Next.js, WordPress, Shopify & PHP alongside Grokbot Automation and Google Antigravity workflows for rapid landing-page experimentation.",
    pills: ["Grokbot Automation", "Google Antigravity", "React & Next.js", "WordPress CRO"],
    metric: "+32% LP CVR",
  },
];

export function CapabilitiesSheet() {
  return (
    <SheetBlock
      id="capabilities"
      slugLeft="SECTION 02/10: CORE CAPABILITIES"
      slugRight="4 INK PLATES · 6 EXECUTION PILLARS"
    >
      <div className="mr-sheet-header">
        <div className="space-y-2">
          <span className="mr-mono-11">END-TO-END GROWTH ARCHITECTURE</span>
          <h2 className="mr-h2">Four plates. Six full-stack pillars.</h2>
        </div>
        <div className="mr-sheet-aside">
          <p className="mr-body">
            Direct individual ownership connecting paid acquisition budgets,
            CRM sales handoffs, agentic AI workflows, and high-converting web
            engineering.
          </p>
        </div>
      </div>

      {/* CMYK Plates List (Inrank Signature) */}
      <div className="mr-plates-list">
        {INK_PLATES.map((plate) => (
          <div key={plate.code} className="mr-plate-row">
            <div
              className="mr-plate-swatch"
              style={{ backgroundColor: plate.bg, color: plate.text }}
            >
              {plate.code}
            </div>
            <div className="mr-plate-title-col">
              <h3 className="mr-h3">{plate.title}</h3>
            </div>
            <div className="mr-plate-detail-col">
              <p className="mr-body">{plate.desc}</p>
              <div className="mr-plate-pills">
                {plate.pills.map((pill, idx) => (
                  <span key={pill} className="flex items-center gap-2">
                    <span className="mr-plate-link">{pill}</span>
                    {idx < plate.pills.length - 1 && (
                      <span aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
            <div className="mr-plate-price-col">
              <span className="mr-mono-13">{plate.metric}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 6 Skill Architecture Cards */}
      <div className="mr-services-grid">
        {PRASAD_PROFILE.skillCards.map((card) => (
          <article
            key={card.code}
            className={`mr-service-box ${
              card.featured ? "mr-service-box--featured" : ""
            }`}
          >
            <div className="space-y-4">
              <div className="mr-service-head">
                <span
                  className="mr-service-badge"
                  style={{
                    backgroundColor: card.swatch,
                    color: card.darkTextBadge ? "var(--mr-ink)" : "var(--mr-paper)",
                  }}
                >
                  {card.code}
                </span>
                <span
                  className="mr-mono-11"
                  style={
                    card.featured ? { color: "var(--mr-yellow)" } : undefined
                  }
                >
                  {card.kpi}
                </span>
              </div>
              <p
                className="mr-body"
                style={{
                  fontSize: "14.5px",
                  color: card.featured ? "#d8d8d0" : undefined,
                }}
              >
                {card.summary}
              </p>
            </div>

            <div className="mr-service-tag-row">
              {card.tags.map((tag) => {
                const isHi = "hi" in tag && tag.hi;
                return (
                  <span
                    key={tag.label}
                    className={`mr-service-tag-chip ${
                      isHi ? "mr-service-tag-chip--hi" : ""
                    }`}
                  >
                    {tag.label}
                  </span>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Capabilities Action Bar */}
      <div className="mr-service-foot-bar">
        <div>
          <div className="mr-h4">
            Full-stack demand generation + technical execution under one owner.
          </div>
          <p className="mr-body" style={{ fontSize: "14.5px", marginTop: "4px" }}>
            LinkedIn Ads, Google Ads, HubSpot/Salesforce/Zoho CRM, 6sense,
            Lemlist, Grokbot Automation &amp; Next.js CRO.
          </p>
        </div>
        <a
          href={PRASAD_PROFILE.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mr-btn mr-btn--primary"
        >
          <span>Discuss Role or Campaign</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </SheetBlock>
  );
}
