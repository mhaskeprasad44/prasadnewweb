"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { SheetBlock } from "./PrintPrimitives";

export function CoverSheet() {
  return (
    <div id="top" className="pt-6 sm:pt-8">
      <SheetBlock
        slugLeft="PRASAD MHASKE · PERFORMANCE MARKETING PORTFOLIO"
        slugRight="SECTION 01/06: OVERVIEW"
      >
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0c0c0c] pb-3 font-plex text-[11px] sm:text-xs font-semibold uppercase tracking-[0.5px]">
          <span>B2B PERFORMANCE MARKETER · PAID ADS, ABM, SEO &amp; GEO</span>
          <span className="text-[#62625c]">
            {PRASAD_PROFILE.location} · {PRASAD_PROFILE.coords}
          </span>
        </div>

        {/* Tilted Platform Stickers Row */}
        <div
          aria-label="Platforms and technologies"
          className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {PRASAD_PROFILE.stickers.map((s) => (
            <span
              key={s.label}
              style={{ transform: `rotate(${s.tilt})` }}
              className="mr-sticker"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              {s.label}
            </span>
          ))}
        </div>

        {/* Cover Body + Profile Ticket */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <h1 className="font-anton text-4xl sm:text-6xl lg:text-[72px] uppercase leading-[0.95] tracking-[0.3px] text-[#0c0c0c]">
              Paid Ads, ABM, SEO &amp; GEO that turn{" "}
              <span className="inline-block bg-[#ffed00] px-2 text-[#0c0c0c]">
                traffic into pipeline.
              </span>
            </h1>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#45453f]">
              {PRASAD_PROFILE.summary}
            </p>

            {/* Branded Contact Links (Phone & WhatsApp Only) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#0c0c0c]/15 pt-4 font-plex text-xs font-semibold text-[#0c0c0c]">
              <a
                href={`tel:${PRASAD_PROFILE.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-[#00bf5d] transition"
              >
                <svg width="16" height="16" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#00bf5d" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="underline underline-offset-4">
                  Call {PRASAD_PROFILE.contact.phone}
                </span>
              </a>

              <a
                href={`https://wa.me/918788823182`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#25D366] transition"
              >
                <svg width="16" height="16" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.16 1.6 5.98L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43zm-8.45 18.36h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.89 9.89 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.44 9.89-9.92 9.89zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
                </svg>
                <span className="underline underline-offset-4">
                  WhatsApp {PRASAD_PROFILE.contact.phone}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 border border-[#0c0c0c] bg-[#0c0c0c] px-5 py-3 text-sm font-bold text-[#fcfcfa] transition hover:-translate-y-0.5 hover:bg-[#3d5bff] hover:border-[#3d5bff]"
              >
                View PatSeer &amp; ip8.patseer.com Funnel
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#0c0c0c] bg-[#fcfcfa] px-5 py-3 text-sm font-bold text-[#0c0c0c] transition hover:-translate-y-0.5 hover:bg-[#ffed00]"
              >
                <Download className="h-4 w-4" />
                Download Resume PDF
              </a>
            </div>
          </div>

          {/* Right: Profile Snapshot Ticket */}
          <div className="lg:col-span-4 border border-[#0c0c0c] bg-[#fcfcfa]">
            <div className="flex items-center justify-between bg-[#0c0c0c] px-4 py-3 font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#fcfcfa]">
              <span>Profile Snapshot</span>
              <span className="text-[#ffed00]">B2B PERFORMANCE</span>
            </div>

            <div className="flex items-center gap-3.5 border-b border-[#0c0c0c]/15 bg-[#f2f2ee] p-3.5">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/prasad-avatar.jpg`}
                alt={PRASAD_PROFILE.name}
                className="h-16 w-16 shrink-0 border border-[#0c0c0c] object-cover"
              />
              <div>
                <div className="font-anton text-xl uppercase leading-none text-[#0c0c0c]">
                  {PRASAD_PROFILE.name}
                </div>
                <div className="mt-1 font-plex text-[11px] font-semibold text-[#45453f]">
                  {PRASAD_PROFILE.role} · {PRASAD_PROFILE.location}
                </div>
              </div>
            </div>

            {[
              ["Experience", "8+ Years (B2B & B2C)"],
              ["LinkedIn Ads", "₹500K/mo (300K + 200K)"],
              ["Google Ads", "₹400K/mo (200K each)"],
              ["Meta & Paid", "-50%+ CPC · +186% Clicks"],
              ["AI & Agents", "Grokbot Automation, Antigravity"],
              ["CRM & Intent", "HubSpot, Salesforce, Zoho"],
              ["Outbound", "Lemlist, Smartlead, Apollo"],
              ["Web Stack", "React, Next.js, WP, HTML/CSS"],
              ["Markets", "US, UK & Global Enterprise"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between gap-2 border-t border-[#0c0c0c]/12 px-3.5 py-2 font-plex text-[11px]"
              >
                <span className="uppercase text-[#62625c]">{k}</span>
                <span className="text-right font-bold text-[#0c0c0c]">{v}</span>
              </div>
            ))}

            <div className="flex items-center justify-between border-t border-[#0c0c0c]/15 bg-[#f2f2ee] px-3.5 py-2.5 font-plex text-[11px]">
              <span className="uppercase text-[#62625c]">Status</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[#0c0c0c]">
                <span className="h-2 w-2 rounded-full bg-[#00bf5d]" />
                Open to Roles
              </span>
            </div>
          </div>
        </div>

        {/* Hero Metrics Strip (mr-hero-metrics) */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#0c0c0c] bg-[#f2f2ee]">
          {PRASAD_PROFILE.heroMetrics.map((m, idx) => (
            <div
              key={m.label}
              className={`p-3.5 sm:p-4 flex flex-col gap-1.5 ${
                idx === 0 ? "bg-[#0c0c0c] text-[#fcfcfa]" : ""
              } ${idx >= 2 ? "border-t sm:border-t-0" : ""} ${
                idx >= 3 ? "sm:border-t lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "border-l sm:border-l-0" : ""} ${
                idx % 3 !== 0 ? "sm:border-l lg:border-l-0" : ""
              } ${idx > 0 ? "lg:border-l" : ""} border-[#0c0c0c]/15`}
            >
              <div
                className={`font-anton text-2xl sm:text-3xl leading-none tracking-[0.3px] ${
                  idx === 0 ? "text-[#ffed00]" : "text-[#0c0c0c]"
                }`}
              >
                {m.num}
              </div>
              <div
                className={`font-plex text-[10px] font-semibold leading-snug ${
                  idx === 0 ? "text-[#d6d6cf]" : "text-[#45453f]"
                }`}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </SheetBlock>
    </div>
  );
}
