"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { RegMark } from "./PrintChrome";

const NAV_LINKS = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#process", label: "Funnel" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#credentials", label: "Credentials" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav aria-label="Primary Navigation" className="mr-nav">
      <div className="mr-nav-bar">
        <a href="#top" className="mr-nav-logo">
          <RegMark />
          <span className="mr-nav-wordmark">{PRASAD_PROFILE.wordmark}</span>
        </a>

        <div className="mr-nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="mr-nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="mr-nav-right">
          <span className="mr-nav-status">
            <span className="mr-press-dot animate-pulse" />
            LIVE · OPEN TO ROLES
          </span>
          <a
            href={PRASAD_PROFILE.contact.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-btn mr-btn--nav-outline"
          >
            <Download className="h-3.5 w-3.5" width={14} height={14} />
            <span>Resume PDF</span>
          </a>
          <a
            href={PRASAD_PROFILE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-btn mr-btn--nav"
          >
            <span>WhatsApp</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="mr-nav-burger"
        >
          {menuOpen ? (
            <X className="h-5 w-5" width={20} height={20} />
          ) : (
            <Menu className="h-5 w-5" width={20} height={20} />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="mr-nav-drawer">
          <div className="mr-nav-drawer-inner">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="mr-drawer-row"
              >
                <span className="mr-drawer-label">{link.label}</span>
                <span className="mr-drawer-index">0{idx + 1}</span>
              </a>
            ))}
            <a
              href={PRASAD_PROFILE.contact.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mr-drawer-row"
            >
              <span className="mr-drawer-label">Download Resume PDF</span>
              <span className="mr-drawer-index">PDF ↗</span>
            </a>
            <a
              href={PRASAD_PROFILE.contact.resumeHtml}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mr-drawer-row"
            >
              <span className="mr-drawer-label">Open Printable Resume</span>
              <span className="mr-drawer-index">HTML ↗</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
