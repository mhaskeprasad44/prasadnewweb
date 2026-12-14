"use client";

import { useState } from "react";
import { Download, Menu, Printer, X } from "lucide-react";
import { PRASAD_PROFILE } from "@/data/profile";
import { RegMark } from "./PrintPrimitives";

const NAV_LINKS = [
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#credentials", label: "Credentials" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav aria-label="Primary Navigation" className="no-print web-topbar">
      <div className="web-topbar-inner">
        <a href="#top" className="web-brand">
          <RegMark />
          <span className="web-brand-title">{PRASAD_PROFILE.wordmark}</span>
          <span className="web-brand-tag">{PRASAD_PROFILE.role}</span>
        </a>

        <div className="web-nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="web-nav-actions">
          <a
            href={PRASAD_PROFILE.contact.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="web-btn"
          >
            <Download className="h-3.5 w-3.5" width={14} height={14} />
            <span className="hide-xs">Resume PDF</span>
            <span className="show-xs">PDF</span>
          </a>

          <button
            type="button"
            id="print-resume-btn"
            onClick={() => window.print()}
            className="web-btn hide-xs"
            title="Print or save page as PDF"
          >
            <Printer className="h-3.5 w-3.5" width={14} height={14} />
            <span>Print</span>
          </button>

          <a
            href={PRASAD_PROFILE.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="web-btn web-btn--wa"
          >
            <svg
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.328-1.766-.641-3.078-1.328-5.094-4.438-5.25-4.641-.156-.203-1.25-1.656-1.25-3.156 0-1.5.781-2.25 1.063-2.563.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.391-.25.656-.156.266.094 1.703.813 1.984.953.281.141.469.203.547.328.078.125.078.703-.172 1.406z" />
            </svg>
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            id="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="web-menu-btn"
          >
            {menuOpen ? (
              <X className="h-4 w-4" width={16} height={16} />
            ) : (
              <Menu className="h-4 w-4" width={16} height={16} />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
      >
        <div className="mobile-drawer-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
