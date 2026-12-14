import { ArrowUpRight } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { CmykBar, SheetBlock } from "./PrintChrome";

const MANIFESTO_POINTS = [
  {
    idx: "01",
    title: "Full-Funnel TOFU–MOFU–BOFU Discipline",
    desc: "Every rupee across LinkedIn (₹500K/mo) and Google Ads (₹400K/mo) maps to pipeline stage: awareness demand creation, ABM retargeting, webinar capture, and BOFU SQL handoff.",
  },
  {
    idx: "02",
    title: "Clean CRM & UTM Attribution Hygiene",
    desc: "Tight GTM/GA4 conversion governance synced directly with HubSpot, Salesforce, and Zoho CRM plus 6sense/Bombora buyer intent so Sales trusts every MQL.",
  },
  {
    idx: "03",
    title: "Technical Velocity & AI Search (GEO/AEO)",
    desc: "Engineering-first SEO that cut page load time by 91%, scaled Domain Authority from 21 to 36, and captured organic citations from ChatGPT, Perplexity & Claude.",
  },
  {
    idx: "04",
    title: "Agentic AI & Web CRO Execution",
    desc: "Using Grokbot Automation, Google Antigravity, React, Next.js, and WordPress directly to ship high-converting landing pages without external bottlenecks.",
  },
];

const METHODOLOGY_STAGES = [
  {
    stage: "STAGE 01",
    filled: 1,
    color: "var(--mr-key-25)",
    title: "Account, Intent & Telemetry Audit",
    desc: "Audit GA4/GTM events, CRM lifecycle stages, Core Web Vitals speed, search gaps, and 6sense/Bombora buyer intent signals.",
    items: [
      "GTM & UTM taxonomy cleanup",
      "ICP & negative keyword governance",
      "Technical SEO & speed diagnostics",
    ],
  },
  {
    stage: "STAGE 02",
    filled: 2,
    color: "var(--mr-cyan)",
    title: "TOFU Demand & Search Capture",
    desc: "Launch problem-led LinkedIn Ads and high-intent Google Search campaigns across US, UK, and global enterprise buyer cohorts.",
    items: [
      "LinkedIn ₹500K/mo architecture",
      "Google Ads ₹400K/mo search/PMax",
      "Entity-first SEO & GEO content",
    ],
  },
  {
    stage: "STAGE 03",
    filled: 3,
    color: "var(--mr-magenta)",
    title: "MOFU ABM, Webinars & CRO",
    desc: "Deploy 1:1 / 1:few ABM retargeting, webinar funnels (8 webinars, 2,000+ attendees), and custom high-converting landing pages.",
    items: [
      "React, Next.js & WordPress builds",
      "A/B creative & offer testing",
      "Lemlist / Smartlead nurture sync",
    ],
  },
  {
    stage: "STAGE 04",
    filled: 4,
    color: "var(--mr-ink)",
    title: "BOFU Scale & Sales Handoff",
    desc: "Optimize CAC, CPL, and ROAS with weekly Sales MQL-to-SQL feedback loops and executive Looker Studio / PowerBI dashboards.",
    items: [
      "HubSpot / Salesforce / Zoho sync",
      "+56% qualified inbound leads",
      "+32% LP CVR · -50%+ CPC",
    ],
  },
];

const TOOL_STACK = [
  "LinkedIn Campaign Manager",
  "Google Ads",
  "Meta Ads",
  "HubSpot CRM",
  "Salesforce CRM",
  "Zoho CRM",
  "6sense",
  "Bombora",
  "Lemlist",
  "Smartlead",
  "Apollo",
  "GA4",
  "Google Tag Manager",
  "Looker Studio",
  "PowerBI",
  "SEMrush",
  "Ahrefs",
  "Grokbot Automation",
  "Google Antigravity",
  "React",
  "Next.js",
  "WordPress",
  "Shopify",
];

export function PhilosophyAndProcessSheets() {
  const { patseer, ip8, pageEnd, funnelStages } = PRASAD_PROFILE;

  return (
    <>
      {/* Sheet 03: Dark Operating Philosophy */}
      <SheetBlock
        id="philosophy"
        slugLeft="SECTION 03/10: OPERATING PHILOSOPHY"
        slugRight="NO VANITY METRICS · PIPELINE FIRST"
        dark
      >
        <div className="mr-studio-row">
          <span className="mr-studio-label">03 // DIRECT EXECUTION</span>
          <div className="mr-studio-statement">
            Built like an internal growth engine. Combining paid media scale,
            CRM rigor, AI automation, and web code.
          </div>
        </div>

        <div className="mr-manifesto-grid">
          <div className="space-y-6">
            <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }}>
              Pipeline ownership, not siloed clicks.
            </h2>
            <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }}>
              Instead of handing off landing pages, tracking fixes, or Sales CRM
              hygiene between disconnected vendors, I own the entire revenue
              path: from ad impression and AI search citation to landing-page
              code, GTM event capture, and Sales-accepted SQLs.
            </p>
            <CmykBar />
          </div>

          <div className="mr-manifesto-points">
            {MANIFESTO_POINTS.map((item) => (
              <div key={item.idx} className="mr-manifesto-item">
                <div className="mr-manifesto-idx">{item.idx}</div>
                <div className="space-y-1.5">
                  <h3 className="mr-h4" style={{ color: "var(--mr-paper)" }}>
                    {item.title}
                  </h3>
                  <p className="mr-body" style={{ color: "var(--mr-dark-muted)", fontSize: "15px" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SheetBlock>

      {/* Sheet 04: 4-Stage Execution Methodology + Tool Stack Bar */}
      <SheetBlock
        id="process"
        slugLeft="SECTION 04/10: EXECUTION METHODOLOGY"
        slugRight="TOFU · MOFU · BOFU SPRINT CYCLE"
      >
        <div className="mr-sheet-header">
          <div className="space-y-2">
            <span className="mr-mono-11">PROVEN DEMAND ENGINE FRAMEWORK</span>
            <h2 className="mr-h2">Four-stage acquisition sprint.</h2>
          </div>
          <div className="mr-sheet-aside">
            <p className="mr-body">
              The exact framework that scaled LinkedIn Ads 10x from ₹50K/month
              in June 2025 to ₹500K/month combined across PatSeer and
              ip8.patseer.com alongside ₹400K/month in Google Ads.
            </p>
          </div>
        </div>

        <div className="mr-process-grid">
          {METHODOLOGY_STAGES.map((step) => (
            <div key={step.stage} className="mr-step-col">
              <div className="space-y-4">
                <div className="mr-step-top">
                  <span className="mr-mono-13">{step.stage}</span>
                  <div className="mr-ink-patches" aria-hidden="true">
                    {[1, 2, 3, 4].map((slot) => (
                      <span
                        key={slot}
                        className="mr-ink-patch"
                        style={
                          slot <= step.filled
                            ? {
                                backgroundColor: step.color,
                                borderColor: "transparent",
                              }
                            : {
                                backgroundColor: "transparent",
                                borderColor: "var(--mr-border-subtle)",
                              }
                        }
                      />
                    ))}
                  </div>
                </div>
                <h3 className="mr-h4">{step.title}</h3>
                <p className="mr-body" style={{ fontSize: "14.5px" }}>
                  {step.desc}
                </p>
              </div>
              <ul className="mr-service-ul">
                {step.items.map((item) => (
                  <li key={item} className="mr-service-li">
                    <span>·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mr-stack-bar" aria-label="Marketing and engineering tool stack">
          <div className="mr-stack-label">
            <CmykBar />
            <span>CORE STACK:</span>
          </div>
          <div className="mr-stack-marquee-mask">
            <div className="mr-stack-track">
              {[...TOOL_STACK, ...TOOL_STACK].map((tool, idx) => (
                <span key={`${tool}-${idx}`} className="mr-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SheetBlock>

      {/* Sheet 05: Work Experience */}
      <SheetBlock
        id="experience"
        slugLeft="SECTION 05/10: WORK EXPERIENCE"
        slugRight="B2B SAAS + 30+ AGENCY CLIENTS"
      >
        <div className="mr-sheet-header">
          <div className="space-y-2">
            <span className="mr-mono-11">8+ YEARS IN-HOUSE &amp; CONSULTING</span>
            <h2 className="mr-h2">Pipeline ownership &amp; career track.</h2>
          </div>
          <div className="mr-sheet-aside">
            <div className="mr-comp-badge" style={{ width: "fit-content" }}>
              Active Spend: ₹900K/mo (₹500K LI + ₹400K GAds)
            </div>
          </div>
        </div>

        <div className="mr-exp-stack">
          {/* PatSeer */}
          <article className="mr-pillar-card">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0c0c0c]/15 pb-4">
              <div>
                <h3 className="mr-h3">{patseer.company}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {patseer.roles.map((r) => (
                    <span key={r.title} className="mr-service-tag-chip mr-service-tag-chip--hi">
                      {r.title} ({r.period})
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right space-y-1">
                <div className="mr-mono-13">{patseer.period}</div>
                <div className="mr-mono-11">{patseer.budget}</div>
              </div>
            </div>
            <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#45453f]">
              {patseer.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0c0c0c]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Featured Spotlight: ip8.patseer.com */}
          <article className="mr-pillar-card mr-pillar-card--featured">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#fcfcfa]/20 pb-4">
              <div>
                <span className="mr-mono-11" style={{ color: "var(--mr-yellow)" }}>
                  PRODUCT GROWTH SPOTLIGHT · UNIFIED LINKEDIN &amp; GOOGLE ADS FUNNEL
                </span>
                <div className="mt-1">
                  <a
                    href={ip8.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mr-h3 hover:text-[#ffed00] transition"
                    style={{ color: "var(--mr-paper)" }}
                  >
                    <span>{ip8.name}</span>
                    <ArrowUpRight className="h-6 w-6" width={24} height={24} />
                  </a>
                </div>
              </div>
              <div className="text-right space-y-1">
                <div className="mr-mono-13" style={{ color: "var(--mr-paper)" }}>
                  {ip8.period}
                </div>
                <div className="mr-mono-11" style={{ color: "var(--mr-yellow)" }}>
                  {ip8.budget}
                </div>
              </div>
            </div>

            <div className="mr-funnel-mini-grid">
              {funnelStages.map((stage) => (
                <div key={stage.num} className="mr-funnel-mini-col">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 mr-mono-11" style={{ color: "var(--mr-paper)" }}>
                      <span
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: stage.swatch }}
                      />
                      {stage.num} · {stage.title}
                    </div>
                    <p className="mr-body" style={{ fontSize: "13.5px", color: "#d8d8d0" }}>
                      {stage.desc}
                    </p>
                  </div>
                  <div className="mr-mono-11" style={{ color: "var(--mr-yellow)", paddingTop: "8px", borderTop: "1px solid var(--mr-border-dark)" }}>
                    {stage.metric}
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#d8d8d0]">
              {ip8.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#ec008c]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Page End Company */}
          <article className="mr-pillar-card">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0c0c0c]/15 pb-4">
              <div>
                <h3 className="mr-h3">{pageEnd.company}</h3>
                <div className="mt-1 mr-mono-13" style={{ color: "var(--mr-blue)" }}>
                  {pageEnd.role}
                </div>
              </div>
              <div className="text-right space-y-1">
                <div className="mr-mono-13">{pageEnd.period}</div>
                <span className="mr-service-tag-chip mr-service-tag-chip--hi">
                  {pageEnd.badge}
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#45453f]">
              {pageEnd.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0c0c0c]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </SheetBlock>
    </>
  );
}
