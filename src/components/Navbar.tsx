"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { RegMark } from "./PrintPrimitives";

const NAV_LINKS = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#impact", label: "Impact" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      aria-label="Primary Navigation"
      className="no-print sticky top-0 z-30 w-full border-b border-[#0c0c0c]/15 bg-[#e4e4e0]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[64px] sm:h-[68px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-10">
        <a href="#top" className="flex items-center gap-2 min-w-0">
          <RegMark />
          <span className="font-anton text-[22px] sm:text-[26px] leading-none tracking-[0.4px] uppercase text-[#0c0c0c]">
            {PRASAD_PROFILE.wordmark}
          </span>
          <span className="hidden sm:inline-block border border-[#0c0c0c] bg-[#ffed00] px-2 py-0.5 font-plex text-[10px] font-bold uppercase text-[#0c0c0c]">
            Performance Marketer
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6 font-plex text-xs font-semibold uppercase tracking-[0.5px] text-[#0c0c0c]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#ec008c] transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden xl:inline-flex items-center gap-2 font-plex text-[11px] font-semibold uppercase tracking-[0.5px] text-[#45453f]">
            <span className="h-2 w-2 rounded-full bg-[#00bf5d] animate-pulse" />
            LIVE · OPEN TO ROLES
          </span>
          <a
            href={PRASAD_PROFILE.contact.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#0c0c0c] bg-[#fcfcfa] px-2.5 sm:px-3.5 py-2 font-plex text-[11px] sm:text-xs font-bold uppercase text-[#0c0c0c] transition hover:bg-[#ffed00]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="sm:hidden">PDF</span>
            <span className="hidden sm:inline">Resume PDF</span>
          </a>
          <a
            href="#colophon"
            className="inline-flex items-center justify-center border border-[#0c0c0c] bg-[#0c0c0c] px-3 sm:px-4 py-2 font-plex text-[11px] sm:text-xs font-bold uppercase text-[#fcfcfa] transition hover:bg-[#ec008c] hover:border-[#ec008c]"
          >
            Let’s Talk
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="inline-flex lg:hidden items-center justify-center border border-[#0c0c0c] bg-[#fcfcfa] p-2 text-[#0c0c0c] cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#0c0c0c]/15 bg-[#fcfcfa] px-4 py-3">
          <div className="flex flex-col divide-y divide-[#0c0c0c]/10 font-plex text-xs font-bold uppercase tracking-[0.5px]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-[#0c0c0c] hover:text-[#ec008c]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
