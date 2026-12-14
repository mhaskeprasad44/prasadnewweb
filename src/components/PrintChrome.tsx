import React from "react";

export function RegMark() {
  return (
    <span className="mr-regmark" aria-hidden="true">
      <span className="mr-regmark-circle" />
      <span className="mr-regmark-h" />
      <span className="mr-regmark-v" />
    </span>
  );
}

export function CmykBar() {
  return (
    <span className="mr-cmyk-bar" aria-hidden="true">
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-cyan)" }} />
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-magenta)" }} />
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-yellow)" }} />
      <span className="mr-cmyk-sq" style={{ backgroundColor: "var(--mr-ink)" }} />
    </span>
  );
}

interface SheetBlockProps {
  id?: string;
  slugLeft?: string;
  slugRight?: string;
  dark?: boolean;
  cover?: boolean;
  noCrop?: boolean;
  children: React.ReactNode;
}

export function SheetBlock({
  id,
  slugLeft,
  slugRight,
  dark = false,
  cover = false,
  noCrop = false,
  children,
}: SheetBlockProps) {
  return (
    <section id={id} className="mr-sheet-block">
      {(slugLeft || slugRight) && (
        <div className="mr-slug-line">
          <div className="mr-slug-left">
            <RegMark />
            <span>{slugLeft}</span>
          </div>
          <div className="flex items-center gap-3">
            <CmykBar />
            <span>{slugRight}</span>
          </div>
        </div>
      )}

      <div className="mr-paper-wrap">
        {!noCrop && (
          <>
            <span className="mr-crop mr-crop--tl" aria-hidden="true">
              <span className="mr-crop-v" />
              <span className="mr-crop-h" />
            </span>
            <span className="mr-crop mr-crop--tr" aria-hidden="true">
              <span className="mr-crop-v" />
              <span className="mr-crop-h" />
            </span>
            <span className="mr-crop mr-crop--br" aria-hidden="true">
              <span className="mr-crop-v" />
              <span className="mr-crop-h" />
            </span>
            <span className="mr-crop mr-crop--bl" aria-hidden="true">
              <span className="mr-crop-v" />
              <span className="mr-crop-h" />
            </span>
          </>
        )}

        <div
          className={`mr-sheet ${cover ? "mr-sheet--cover" : ""} ${
            dark ? "mr-sheet--dark" : ""
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

interface ChromaticTextProps {
  lines: string[];
  mode?: "cmyk" | "screen";
  as?: "h1" | "div";
  fontSize?: string;
}

export function ChromaticDisplayText({
  lines,
  mode = "cmyk",
  as = "h1",
  fontSize = "clamp(36px, 5.5cqw, 78px)",
}: ChromaticTextProps) {
  const isCmyk = mode === "cmyk";
  const baseColor = isCmyk ? "rgb(0, 174, 239)" : "rgb(255, 45, 58)";
  const layer2Color = isCmyk ? "rgb(236, 0, 140)" : "rgb(45, 255, 122)";
  const layer3Color = isCmyk ? "rgb(255, 237, 0)" : "rgb(61, 91, 255)";
  const blend = isCmyk ? "multiply" : "screen";

  const sharedStyle: React.CSSProperties = {
    fontFamily: "var(--font-anton), 'Anton', sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize,
    lineHeight: isCmyk ? 0.96 : 0.92,
    letterSpacing: "0em",
    textTransform: "uppercase",
    textAlign: "left",
    margin: 0,
    padding: 0,
    width: "100%",
    mixBlendMode: blend,
  };

  const BaseTag = as;

  const renderLines = () =>
    lines.map((line) => (
      <span key={line} style={{ display: "block", whiteSpace: "normal" }}>
        <span style={{ display: "inline-block" }}>{line}</span>
      </span>
    ));

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        containerType: "inline-size",
        isolation: "isolate",
      }}
    >
      <BaseTag
        style={{
          ...sharedStyle,
          position: "relative",
          color: baseColor,
          transform: "translate3d(-0.0005em, 0.015em, 0px)",
        }}
      >
        {renderLines()}
      </BaseTag>
      <div
        aria-hidden="true"
        style={{
          ...sharedStyle,
          position: "absolute",
          top: 0,
          left: 0,
          color: layer2Color,
          transform: "translate3d(0.0028em, -0.018em, 0px)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {renderLines()}
      </div>
      <div
        aria-hidden="true"
        style={{
          ...sharedStyle,
          position: "absolute",
          top: 0,
          left: 0,
          color: layer3Color,
          transform: "translate3d(0.0002em, 0.024em, 0px)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {renderLines()}
      </div>
    </div>
  );
}
