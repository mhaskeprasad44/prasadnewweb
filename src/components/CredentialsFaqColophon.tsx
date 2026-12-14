"use client";

import { useState } from "react";
import { Download, Phone } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import {
  ChromaticDisplayText,
  CmykBar,
  RegMark,
  SheetBlock,
} from "./PrintChrome";

export function CredentialsAndFaqSheets() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Sheet 09: Bio Card + Education & Certifications */}
      <SheetBlock
        id="credentials"
        slugLeft="SECTION 09/10: PROFILE & CREDENTIALS"
        slugRight="EDUCATION · 8 VERIFIED CERTIFICATIONS"
      >
        <div className="mr-founder-card">
          <div className="mr-founder-profile">
            <img
              src={PRASAD_PROFILE.avatar}
              alt={`${PRASAD_PROFILE.name} — ${PRASAD_PROFILE.role}`}
              className="mr-founder-avatar"
              width={260}
              height={260}
            />
            <div className="mr-h4">{PRASAD_PROFILE.name}</div>
            <div className="mr-mono-11">
              {PRASAD_PROFILE.role} · {PRASAD_PROFILE.location}
            </div>
          </div>

          <div>
            <blockquote className="mr-founder-quote">
              “I don’t isolate ad strategy from engineering or Sales CRM reality.
              When LinkedIn ABM, Google Ads, HubSpot/Salesforce/Zoho attribution,
              Grokbot AI automation, and React/WordPress landing-page CRO move
              together, pipeline cost drops and MQL-to-SQL velocity compounds.”
            </blockquote>
            <div className="mr-cover-actions">
              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--primary"
              >
                <Download className="h-4 w-4" width={16} height={16} />
                <span>Download Resume PDF</span>
              </a>
              <a
                href={PRASAD_PROFILE.contact.resumeHtml}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--secondary"
              >
                <span>View resume.html ↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mr-proof-grid">
          {/* Education Card */}
          <div className="mr-proof-card">
            <div className="flex items-center justify-between border-b border-[#0c0c0c]/15 pb-3">
              <span className="mr-mono-13">Education &amp; Languages</span>
              <span className="mr-comp-badge">IIITB + SPPU</span>
            </div>
            <div className="space-y-4">
              {PRASAD_PROFILE.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex items-start justify-between gap-4 border-b border-[#0c0c0c]/12 pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="font-bold text-[16px] text-[#0c0c0c]">
                      {edu.degree}
                    </div>
                    <div className="text-sm text-[#45453f] mt-0.5">
                      {edu.institution}
                    </div>
                  </div>
                  <span className="mr-mono-11">{edu.period}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-[#0c0c0c]/15 mr-mono-11">
              Languages: {PRASAD_PROFILE.languages.join(" · ")} · Base:{" "}
              {PRASAD_PROFILE.location}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="mr-proof-card">
            <div className="flex items-center justify-between border-b border-[#0c0c0c]/15 pb-3">
              <span className="mr-mono-13">Verified Certifications</span>
              <span className="mr-comp-badge">
                {PRASAD_PROFILE.certifications.length} VERIFIED
              </span>
            </div>
            <div className="mr-service-tag-row">
              {PRASAD_PROFILE.certifications.map((cert, i) => (
                <span key={cert} className="mr-service-tag-chip">
                  0{i + 1} · {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SheetBlock>

      {/* Sheet 10: FAQ Accordion + Closing Split */}
      <SheetBlock
        id="faq"
        slugLeft="SECTION 10/10: INTERVIEW FAQ & ACTIONS"
        slugRight="AEO STRUCTURED ANSWERS"
      >
        <div className="mr-sheet-header">
          <div className="space-y-2">
            <span className="mr-mono-11">COMMON HIRING QUESTIONS</span>
            <h2 className="mr-h2">Quick answers before the call.</h2>
          </div>
          <div className="mr-sheet-aside">
            <p className="mr-body">
              Clear specifics on monthly LinkedIn &amp; Google Ads budgets, CRM
              attribution, Grokbot Automation, and hands-on web development.
            </p>
          </div>
        </div>

        <div className="mr-faq-list">
          {PRASAD_PROFILE.faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="mr-faq-row">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="mr-faq-trigger"
                >
                  <span className="mr-faq-plus">{isOpen ? "−" : "+"}</span>
                  <span className="mr-faq-q">{item.q}</span>
                </button>
                {isOpen && <div className="mr-faq-a">{item.a}</div>}
              </div>
            );
          })}
        </div>

        {/* 2-Card Closing CTA Grid (Phone & WhatsApp + Resume) */}
        <div className="mr-closing-grid">
          <div className="mr-close-card mr-close-card--dark">
            <div className="space-y-3">
              <span className="mr-mono-11" style={{ color: "var(--mr-yellow)" }}>
                DIRECT DISCUSSION · CALL OR WHATSAPP
              </span>
              <h3 className="mr-h3" style={{ color: "var(--mr-paper)" }}>
                Connect directly for B2B Performance roles.
              </h3>
              <p className="mr-body" style={{ color: "var(--mr-dark-muted)", fontSize: "15px" }}>
                Immediate discussion on LinkedIn ABM, Google Search scaling, CRM
                attribution, or conversion web builds.
              </p>
            </div>
            <div className="mr-cover-actions">
              <a
                href={PRASAD_PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--light"
              >
                <span>WhatsApp +91 87888 23182</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={PRASAD_PROFILE.contact.phoneHref}
                className="mr-btn mr-btn--light-outline"
              >
                <Phone className="h-4 w-4" width={16} height={16} />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="mr-close-card mr-close-card--light">
            <div className="space-y-3">
              <span className="mr-mono-11">ATS-READY CV &amp; WEB RESUME</span>
              <h3 className="mr-h3">Grab the full PDF or printable HTML.</h3>
              <p className="mr-body" style={{ fontSize: "15px" }}>
                Three-page ATS-structured performance marketing CV covering
                PatSeer, ip8.patseer.com, and Page End Company consulting metrics.
              </p>
            </div>
            <div className="mr-cover-actions">
              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--primary"
              >
                <Download className="h-4 w-4" width={16} height={16} />
                <span>Download PDF</span>
              </a>
              <a
                href={PRASAD_PROFILE.contact.resumeHtml}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-btn mr-btn--secondary"
              >
                <span>Open resume.html ↗</span>
              </a>
            </div>
          </div>
        </div>
      </SheetBlock>
    </>
  );
}

export function ColophonFooter() {
  return (
    <>
      {/* Colophon Dark Footer */}
      <footer className="mr-footer-wrap" id="colophon">
        <div className="mr-colophon-inner">
          <div className="mr-slug-line">
            <div className="mr-slug-left">
              <RegMark />
              <span>PRASAD MHASKE: PERFORMANCE MARKETER</span>
            </div>
            <div className="flex items-center gap-3">
              <CmykBar />
              <span>LAST SHEET: COLOPHON</span>
            </div>
          </div>

          <div className="mr-paper-wrap">
            <div className="mr-colophon-sheet">
              <div className="mr-colophon-content">
                <ChromaticDisplayText
                  mode="screen"
                  as="div"
                  fontSize="clamp(40px, 6.8cqw, 92px)"
                  lines={["Let's turn paid media", "into qualified pipeline."]}
                />

                <div className="mr-colophon-cta">
                  <p className="mr-colophon-lead">
                    8+ years across in-house B2B SaaS and 30+ consulting engagements.
                    Managing ₹900K/mo across LinkedIn Ads and Google Ads with full
                    CRM attribution and hands-on web execution.
                  </p>
                  <div className="mr-colophon-contact">
                    <a
                      href={PRASAD_PROFILE.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-btn mr-btn--light"
                    >
                      <span>WhatsApp {PRASAD_PROFILE.contact.whatsapp}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href={PRASAD_PROFILE.contact.phoneHref}
                      className="mr-btn mr-btn--light-outline"
                    >
                      <span>Call {PRASAD_PROFILE.contact.phone}</span>
                    </a>
                  </div>
                </div>

                <div className="mr-colophon-cols">
                  <div className="mr-col-block">
                    <div className="flex items-center gap-2.5">
                      <RegMark />
                      <span className="mr-mono-13" style={{ color: "var(--mr-paper)" }}>
                        Prasad Mhaske
                      </span>
                    </div>
                    <p className="mr-body" style={{ fontSize: "14px", color: "var(--mr-dark-muted)" }}>
                      Performance Marketer specializing in LinkedIn ABM, Google
                      Ads, Meta Ads, HubSpot/Salesforce/Zoho CRM, 6sense, Lemlist,
                      GEO/AEO, Grokbot Automation &amp; Next.js/WordPress CRO.
                    </p>
                  </div>

                  <div className="mr-col-block">
                    <div className="mr-col-head">Sections</div>
                    <a href="#capabilities" className="mr-col-link">Capabilities</a>
                    <a href="#philosophy" className="mr-col-link">Philosophy</a>
                    <a href="#process" className="mr-col-link">Funnel Methodology</a>
                    <a href="#experience" className="mr-col-link">Work Experience</a>
                    <a href="#work" className="mr-col-link">Commercial Work</a>
                  </div>

                  <div className="mr-col-block">
                    <div className="mr-col-head">Direct Contact</div>
                    <a href={PRASAD_PROFILE.contact.phoneHref} className="mr-col-link">
                      Phone: {PRASAD_PROFILE.contact.phone}
                    </a>
                    <a
                      href={PRASAD_PROFILE.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-col-link"
                    >
                      WhatsApp: {PRASAD_PROFILE.contact.whatsapp}
                    </a>
                    <span className="mr-mono-11" style={{ color: "var(--mr-dark-muted)", marginTop: "4px" }}>
                      {PRASAD_PROFILE.location}
                    </span>
                  </div>

                  <div className="mr-col-block">
                    <div className="mr-col-head">Resume &amp; AI Index</div>
                    <a
                      href={PRASAD_PROFILE.contact.resumePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-col-link"
                    >
                      Resume PDF ↗
                    </a>
                    <a
                      href={PRASAD_PROFILE.contact.resumeHtml}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-col-link"
                    >
                      Printable resume.html ↗
                    </a>
                    <a href="./llms.txt" className="mr-col-link">
                      llms.txt
                    </a>
                    <a href="./sitemap.xml" className="mr-col-link">
                      sitemap.xml
                    </a>
                  </div>
                </div>

                <div className="mr-colophon-bar">
                  <span>
                    © 2026 {PRASAD_PROFILE.name} · {PRASAD_PROFILE.role} ·{" "}
                    {PRASAD_PROFILE.location}
                  </span>
                  <span>PHONE &amp; WHATSAPP ONLY · NEXT.JS STATIC PORTFOLIO</span>
                </div>
              </div>

              <div className="mr-colour-strip" aria-hidden="true">
                <span style={{ backgroundColor: "var(--mr-cyan)" }} />
                <span style={{ backgroundColor: "var(--mr-magenta)" }} />
                <span style={{ backgroundColor: "var(--mr-yellow)" }} />
                <span style={{ backgroundColor: "var(--mr-dark-raised)" }} />
                <span style={{ backgroundColor: "var(--mr-cyan-50)" }} />
                <span style={{ backgroundColor: "var(--mr-magenta-50)" }} />
                <span style={{ backgroundColor: "var(--mr-yellow-50)" }} />
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Direct Call & WhatsApp Buttons (Phone & WhatsApp Only) */}
      <div className="mr-floating-actions" aria-label="Direct Contact Actions">
        <a
          href={PRASAD_PROFILE.contact.phoneHref}
          className="mr-float-btn mr-float-btn--call"
          aria-label="Call Prasad Mhaske"
        >
          <svg
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.1}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call</span>
        </a>
        <a
          href={PRASAD_PROFILE.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mr-float-btn mr-float-btn--whatsapp"
          aria-label="WhatsApp Prasad Mhaske"
        >
          <svg
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.53A9.94 9.94 0 1 0 12.04 2Zm5.8 14.08c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.02-1.31-4.99-4.37-5.14-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.12 1.34 2.42 1.49.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
