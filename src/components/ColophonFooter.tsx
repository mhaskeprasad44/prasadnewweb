"use client";

import { Download, Phone } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";

export function ColophonFooter() {
  const cleanPhone = PRASAD_PROFILE.contact.phone.replace(/\s+/g, "");

  return (
    <footer
      id="colophon"
      className="w-full border-t border-[#fcfcfa]/20 bg-[#0c0c0c] text-[#fcfcfa]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:py-14 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#fcfcfa]/20 pb-10">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block font-plex text-[11px] font-bold uppercase tracking-[0.6px] text-[#ffed00]">
              READY TO SCALE B2B PIPELINE
            </span>
            <h2 className="font-anton text-3xl sm:text-6xl uppercase leading-[0.95] tracking-[0.3px] text-[#fcfcfa]">
              Let&apos;s turn your paid budget &amp; SEO into qualified SQLs.
            </h2>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#a5a59e]">
              Managing ₹900K/month across LinkedIn Ads (₹500K/mo) and Google Ads
              (₹400K/mo: ₹200K each for PatSeer &amp; ip8.patseer.com), Meta
              Ads, ABM, SEO/GEO, Grokbot Automation &amp; Google Antigravity
              workflows, and full-stack web CRO.
            </p>
          </div>

          {/* Phone & WhatsApp Contact Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href="https://wa.me/918788823182"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#25D366] bg-[#25D366] px-5 py-3.5 font-plex text-xs font-bold uppercase text-[#0c0c0c] transition hover:bg-[#fcfcfa] hover:border-[#fcfcfa]"
            >
              <svg width="16" height="16" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.16 1.6 5.98L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43zm-8.45 18.36h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.89 9.89 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.44 9.89-9.92 9.89zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
              </svg>
              WhatsApp {PRASAD_PROFILE.contact.phone}
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center justify-center gap-1.5 border border-[#fcfcfa]/25 bg-[#1b1b1a] px-3 py-2.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa] transition hover:border-[#00bf5d] hover:text-[#00bf5d]"
              >
                <Phone className="h-3.5 w-3.5 text-[#00bf5d]" />
                Call Now
              </a>

              <a
                href={PRASAD_PROFILE.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#fcfcfa]/25 bg-[#1b1b1a] px-3 py-2.5 font-plex text-[11px] font-bold uppercase text-[#fcfcfa] transition hover:border-[#00aeef] hover:text-[#00aeef]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Contact Row (Phone & WhatsApp Only) */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-plex text-xs text-[#a5a59e]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center gap-1.5 text-[#fcfcfa] hover:text-[#00bf5d] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#00bf5d]" />
              {PRASAD_PROFILE.contact.phone}
            </a>
            <a
              href="https://wa.me/918788823182"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#fcfcfa] hover:text-[#25D366] transition"
            >
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              WhatsApp Chat
            </a>
          </div>

          <div className="text-[11px] uppercase tracking-[0.5px]">
            PRASAD MHASKE · PERFORMANCE MARKETER · PUNE, INDIA
          </div>
        </div>
      </div>
    </footer>
  );
}
