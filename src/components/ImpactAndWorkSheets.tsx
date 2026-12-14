import { ArrowUpRight } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { CmykBar, SheetBlock } from "./PrintChrome";

const IMPACT_FACTS = [
  {
    stat: "+56%",
    tag: "MQL → SQL",
    tagBg: "var(--mr-cyan)",
    desc: "Qualified inbound lead lift via aligned SEO, paid acquisition, CRM lifecycle hygiene, and Sales handoff.",
  },
  {
    stat: "+186%",
    tag: "-50%+ CPC",
    tagBg: "var(--mr-magenta)",
    desc: "Paid clicks growth with over 50% CPC reduction via structured testing and negative keyword governance.",
  },
  {
    stat: "+200%",
    tag: "DA 21 → 36",
    tagBg: "var(--mr-yellow)",
    desc: "Organic traffic growth alongside -91% load time reduction and ChatGPT / Perplexity / Claude AI discovery.",
  },
  {
    stat: "~140+",
    tag: "~7% WEBINAR CVR",
    tagBg: "var(--mr-green)",
    desc: "Enterprise account conversions across 8 executed webinars totaling 2,000+ high-intent B2B attendees.",
  },
];

const BENCHMARK_ROWS = [
  {
    metric: "Paid Media Ownership",
    prasad: "₹900K/mo active (₹500K LinkedIn + ₹400K Google Ads) + Meta retargeting",
    buyer: "Isolated channel bidding without web or CRM visibility",
    dev: "No paid acquisition or CAC/CPL ownership",
  },
  {
    metric: "Funnel & ABM Strategy",
    prasad: "Unified TOFU–MOFU–BOFU + 1:1 / 1:few / 1:many ABM + 6sense/Lemlist",
    buyer: "Static single-step lead gen forms only",
    dev: "Landing templates without audience orchestration",
  },
  {
    metric: "CRM & Attribution Hygiene",
    prasad: "HubSpot + Salesforce + Zoho sync, GA4, GTM, Looker Studio, PowerBI",
    buyer: "Relies on ad-platform self-reported conversions",
    dev: "Basic Google Analytics pageviews only",
  },
  {
    metric: "SEO, Speed & AI Search",
    prasad: "+200% organic traffic, DA 21→36, -91% load time, GEO/AEO citations",
    buyer: "Outsourced to separate SEO retainers",
    dev: "Unoptimized Core Web Vitals or missing schema",
  },
  {
    metric: "AI Automation & Web Code",
    prasad: "Grokbot Automation, Google Antigravity, React, Next.js, WP (+32% LP CVR)",
    buyer: "Manual waits on engineering queues",
    dev: "Code shipping disconnected from ROAS/CVR metrics",
  },
];

export function ImpactAndWorkSheets() {
  return (
    <>
      {/* Sheet 06: Dark Provable Impact */}
      <SheetBlock
        id="impact"
        slugLeft="SECTION 06/10: PROVABLE IMPACT"
        slugRight="VERIFIED COMMERCIAL METRICS"
        dark
      >
        <div className="mr-proof-split">
          <div>
            <div className="space-y-4">
              <span className="mr-mono-11" style={{ color: "var(--mr-yellow)" }}>
                REVENUE &amp; PIPELINE RESULTS
              </span>
              <h2 className="mr-h2" style={{ color: "var(--mr-paper)" }}>
                Numbers that move pipeline, not vanity slides.
              </h2>
              <p className="mr-body" style={{ color: "var(--mr-dark-muted)" }}>
                Validated outcomes delivered across US, UK, and global B2B SaaS
                enterprises as well as 30+ healthcare, real estate, dental, and
                e-commerce consulting deployments.
              </p>
            </div>

            <div className="mr-highlights-row">
              <div className="mr-highlight-box">
                <span className="mr-fact-stat" style={{ color: "var(--mr-yellow)" }}>
                  ₹900K/MO
                </span>
                <span className="mr-mono-11" style={{ color: "var(--mr-paper)" }}>
                  ACTIVE PAID BUDGET OWNED
                </span>
              </div>
              <div className="mr-highlight-box">
                <span className="mr-fact-stat">+355%</span>
                <span className="mr-mono-11" style={{ color: "var(--mr-paper)" }}>
                  VISITOR-TO-PAID CVR LIFT
                </span>
              </div>
            </div>
          </div>

          <div className="mr-facts-grid">
            {IMPACT_FACTS.map((fact) => (
              <div key={fact.stat} className="mr-fact-card">
                <div className="mr-fact-head">
                  <span className="mr-fact-stat">{fact.stat}</span>
                  <span
                    className="mr-fact-tag"
                    style={{ backgroundColor: fact.tagBg }}
                  >
                    {fact.tag}
                  </span>
                </div>
                <p className="mr-body" style={{ fontSize: "14.5px", color: "#d8d8d0" }}>
                  {fact.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SheetBlock>

      {/* Sheet 07: Commercial Portfolio */}
      <SheetBlock
        id="work"
        slugLeft="SECTION 07/10: COMMERCIAL PORTFOLIO"
        slugRight="PRODUCTION WEBSITES & FUNNELS"
      >
        <div className="mr-sheet-header">
          <div className="space-y-2">
            <span className="mr-mono-11">LIVE PRODUCTION BUILDS</span>
            <h2 className="mr-h2">
              Real websites &amp; acquisition systems shipped end-to-end.
            </h2>
          </div>
          <div className="mr-sheet-aside">
            <p className="mr-body">
              B2B SaaS demand engines, US healthcare job portals, Shopify stores,
              and custom Patient Management Systems engineered for velocity and
              conversion.
            </p>
          </div>
        </div>

        <div className="mr-work-grid">
          {PRASAD_PROFILE.projects.map((proj) => (
            <a
              key={proj.num}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mr-work-card ${
                proj.num === "01" ? "mr-work-card--span" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 border-b border-[#0c0c0c]/15 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="mr-work-badge"
                      style={{ backgroundColor: proj.swatch, color: proj.swatch === "#ffed00" ? "#0c0c0c" : "#fcfcfa" }}
                    >
                      PM-{proj.num}
                    </span>
                    <span className="mr-mono-11">{proj.category}</span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#0c0c0c] transition group-hover:text-[#ec008c]"
                    width={16}
                    height={16}
                  />
                </div>
                <h3 className="mr-h3" style={{ fontSize: "28px" }}>
                  {proj.name}
                </h3>
                <p className="mr-body" style={{ fontSize: "15px" }}>
                  {proj.desc}
                </p>
              </div>

              <div className="mr-service-tag-row">
                {proj.stack.map((tag) => (
                  <span key={tag} className="mr-service-tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </SheetBlock>

      {/* Sheet 08: Benchmark Comparison Table */}
      <SheetBlock
        id="difference"
        slugLeft="SECTION 08/10: SPECIFICATION BENCHMARK"
        slugRight="FULL-STACK OWNERSHIP MATRIX"
      >
        <div className="mr-sheet-header">
          <div className="space-y-2">
            <span className="mr-mono-11">WHY TEAMS HIRE PRASAD</span>
            <h2 className="mr-h2">One full-stack owner vs siloed vendors.</h2>
          </div>
          <div className="mr-sheet-aside">
            <CmykBar />
          </div>
        </div>

        <div className="mr-table-wrap">
          <table className="mr-comp-table">
            <thead>
              <tr>
                <th>Evaluation Axis</th>
                <th className="mr-comp-col-hi">
                  <span className="mr-comp-badge">Prasad Mhaske</span>
                </th>
                <th>Ad-Only Buyer</th>
                <th>Web-Only Dev</th>
              </tr>
            </thead>
            <tbody>
              {BENCHMARK_ROWS.map((row) => (
                <tr key={row.metric}>
                  <td>{row.metric}</td>
                  <td className="mr-comp-col-hi">{row.prasad}</td>
                  <td>{row.buyer}</td>
                  <td>{row.dev}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SheetBlock>
    </>
  );
}
