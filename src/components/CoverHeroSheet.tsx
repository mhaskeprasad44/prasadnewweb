import { Download, Phone } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { ChromaticDisplayText, CmykBar, SheetBlock } from "./PrintChrome";

const MARQUEE_BRANDS = [
  "PATSEER.COM",
  "IP8.PATSEER.COM",
  "HCPNEST.COM",
  "GREYTOTHEGREEN.COM",
  "PUNEORALSURGEON.COM",
  "72HRSSMILE.COM",
  "LINKEDIN ADS ₹500K/MO",
  "GOOGLE ADS ₹400K/MO",
  "GROKBOT AUTOMATION",
  "GOOGLE ANTIGRAVITY",
  "HUBSPOT · SALESFORCE · ZOHO",
  "6SENSE · BOMBORA · LEMLIST",
];

export function CoverHeroSheet() {
  const coverMetrics = PRASAD_PROFILE.heroMetrics.slice(0, 3);

  return (
    <>
      <SheetBlock
        id="top"
        slugLeft="PRASAD MHASKE · PERFORMANCE MARKETING PORTFOLIO"
        slugRight="SECTION 01/10: OVERVIEW"
        cover
      >
        {/* Top Meta Bar */}
        <div className="mr-cover-meta-row">
          <span className="mr-mono-13">
            PERFORMANCE MARKETER · B2B PAID ADS, ABM, SEO, GEO &amp; AI
          </span>
          <span className="mr-mono-11">
            {PRASAD_PROFILE.location} · {PRASAD_PROFILE.coords}
          </span>
        </div>

        {/* Tilted Hardware/Platform Stickers */}
        <div
          className="mr-stickers-row"
          aria-label="Platforms and technologies"
        >
          {PRASAD_PROFILE.stickers.map((s) => (
            <div
              key={s.label}
              className="mr-sticker"
              style={{ ["--tilt" as string]: s.tilt }}
            >
              <span
                className="mr-sticker-dot"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Offset CMYK Overprint Display H1 */}
        <ChromaticDisplayText
          mode="cmyk"
          as="h1"
          lines={[
            "Paid Ads, ABM, SEO & GEO",
            "that turn traffic into pipeline.",
          ]}
        />

        {/* Cover Intro + Profile Job Ticket */}
        <div className="mr-cover-bottom">
          <div className="mr-cover-intro">
            <p className="mr-lead">
              <strong>B2B Performance Marketer (8+ years)</strong> owning{" "}
              <strong>₹900K/month</strong> in active paid media across PatSeer
              and ip8.patseer.com (LinkedIn ₹500K/mo + Google Ads ₹400K/mo),
              MQL-to-SQL CRM attribution (HubSpot, Salesforce, Zoho), 6sense &amp;
              Lemlist ABM, GEO/AEO AI search,{" "}
              <strong>Grokbot Automation &amp; Google Antigravity</strong>, and
              React/Next.js/WordPress CRO.
            </p>

            <div className="mr-cover-actions">
              <a
                href={PRASAD_PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--primary"
              >
                <span>WhatsApp {PRASAD_PROFILE.contact.whatsapp}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PRASAD_PROFILE.contact.phoneHref}
                className="mr-btn mr-btn--secondary"
              >
                <Phone className="h-4 w-4" width={16} height={16} />
                <span>Call {PRASAD_PROFILE.contact.phone}</span>
              </a>
              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--secondary"
              >
                <Download className="h-4 w-4" width={16} height={16} />
                <span>Resume PDF</span>
              </a>
            </div>

            <div className="mr-cover-trust">
              <a
                href={PRASAD_PROFILE.contact.resumeHtml}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-google-pref"
              >
                <span>Open Printable resume.html ↗</span>
              </a>
              <span className="mr-google-pref">
                US, UK &amp; Global Enterprise · 8+ Yrs
              </span>
            </div>
          </div>

          {/* Right Profile Spec Ticket */}
          <aside className="mr-ticket" aria-label="Performance Marketing Spec Ticket">
            <div className="mr-ticket-head">
              <span className="mr-mono-11">PROFILE TICKET · PM-2026</span>
              <CmykBar />
            </div>
            {[
              ["Experience", "8+ Years (B2B & B2C)"],
              ["LinkedIn Ads", "₹500K/mo (300K + 200K)"],
              ["Google Ads", "₹400K/mo (200K each)"],
              ["AI & Agents", "Grokbot + Antigravity"],
              ["CRM & Intent", "HubSpot · Salesforce · Zoho"],
              ["Web Stack", "React, Next.js, WP, Shopify"],
            ].map(([k, v]) => (
              <div key={k} className="mr-ticket-row">
                <span className="mr-mono-11">{k}</span>
                <span className="mr-ticket-val">{v}</span>
              </div>
            ))}
            <div className="mr-ticket-row mr-ticket-row--status">
              <span className="mr-mono-11" style={{ color: "var(--mr-ink)" }}>
                Status
              </span>
              <span className="mr-ticket-val">Open to Roles · Pune</span>
            </div>
          </aside>
        </div>

        {/* 3-Col Cover Metrics Matrix */}
        <div className="mr-hero-metrics">
          {coverMetrics.map((m) => (
            <div key={m.label} className="mr-hero-metric">
              <div className="mr-hero-metric-num">{m.num}</div>
              <div className="mr-hero-metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </SheetBlock>

      {/* Scrolling Platforms & Managed Domains Marquee Sheet */}
      <section className="mr-sheet-block" aria-label="Managed Brands and Stack">
        <div className="mr-paper-wrap">
          <div className="mr-sheet mr-marquee-band">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <span className="mr-mono-11">
                ACTIVE PORTFOLIO · B2B SAAS DOMAINS, CLIENT BUILDS &amp; CORE STACK
              </span>
              <CmykBar />
            </div>
            <div className="mr-marquee-mask">
              <div className="mr-marquee-track">
                {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((item, idx) => (
                  <span key={`${item}-${idx}`} className="mr-client-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
