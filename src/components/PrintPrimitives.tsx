import React from "react";

export function RegMark({ className = "" }: { className?: string }) {
  return (
    <span className={`mr-regmark ${className}`} aria-hidden="true">
      <span className="mr-regmark-circle" />
      <span className="mr-regmark-h" />
      <span className="mr-regmark-v" />
    </span>
  );
}

export function CmykBar() {
  return (
    <span className="inline-flex items-center" aria-hidden="true">
      <span className="block h-3 w-3 bg-[#00aeef]" />
      <span className="block h-3 w-3 bg-[#ec008c]" />
      <span className="block h-3 w-3 bg-[#ffed00]" />
      <span className="block h-3 w-3 bg-[#0c0c0c]" />
    </span>
  );
}

interface SheetBlockProps {
  id?: string;
  slugLeft: string;
  slugRight: string;
  dark?: boolean;
  children: React.ReactNode;
}

export function SheetBlock({
  id,
  slugLeft,
  slugRight,
  dark = false,
  children,
}: SheetBlockProps) {
  return (
    <section
      id={id}
      className="mx-auto flex w-full max-w-[1400px] flex-col gap-2.5 px-4 sm:px-8 lg:px-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 sm:px-4 font-plex text-[11px] font-medium uppercase tracking-[0.6px] text-[#62625c]">
        <div className="flex items-center gap-2.5">
          <RegMark />
          <span>{slugLeft}</span>
        </div>
        <div className="flex items-center gap-3">
          <CmykBar />
          <span>{slugRight}</span>
        </div>
      </div>

      <div className="mr-paper-wrap">
        <span className="mr-crop mr-crop--tl hidden md:block" aria-hidden="true">
          <span className="mr-crop-v" />
          <span className="mr-crop-h" />
        </span>
        <span className="mr-crop mr-crop--tr hidden md:block" aria-hidden="true">
          <span className="mr-crop-v" />
          <span className="mr-crop-h" />
        </span>
        <span className="mr-crop mr-crop--br hidden md:block" aria-hidden="true">
          <span className="mr-crop-v" />
          <span className="mr-crop-h" />
        </span>
        <span className="mr-crop mr-crop--bl hidden md:block" aria-hidden="true">
          <span className="mr-crop-v" />
          <span className="mr-crop-h" />
        </span>

        <div
          className={`w-full border border-[#0c0c0c]/15 px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14 ${
            dark
              ? "bg-[#0c0c0c] text-[#fcfcfa]"
              : "bg-[#fcfcfa] text-[#0c0c0c]"
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
