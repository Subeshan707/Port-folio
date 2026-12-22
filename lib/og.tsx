import { ImageResponse } from "next/og";
import { interFonts } from "@/lib/og-font";

// Shared layout for every 1200×630 social image: the site's light theme, Inter only.
const PAPER = "#fafaf9";
const INK = "#111111";
const MUTED = "#5c5c5c";
const LINE = "#e5e3de";
const SIGNAL = "#c2410c";

type Card = {
  eyebrow: string;
  title: string;
  body?: string;
  chips?: string[];
  footer: string;
  /** Top bar and dot colour */
  accent?: string;
};

/** Cut text to about `max` characters at a word boundary. */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:·–-]+$/, "") + "…";
}

export async function ogCard({ eyebrow, title, body, chips = [], footer, accent = SIGNAL }: Card) {
  const shortBody = body ? clip(body, 150) : undefined;
  const shownChips = chips.slice(0, 4);
  // The font subset must cover every glyph drawn, or Satori mixes in a fallback font
  const fonts = await interFonts([eyebrow, title, shortBody ?? "", shownChips.join(""), footer].join(""));
  const titleSize = title.length > 40 ? 62 : title.length > 22 ? 74 : 88;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER, color: INK, fontFamily: "Inter" }}>
        <div style={{ display: "flex", height: 12, background: accent }} />
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", padding: "56px 64px 52px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 600, color: MUTED }}>
              <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: accent }} />
              {eyebrow}
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: titleSize, fontWeight: 600, letterSpacing: -2, lineHeight: 1.08, maxWidth: 1072 }}>{title}</div>
            {shortBody && <div style={{ display: "flex", marginTop: 24, fontSize: 30, lineHeight: 1.4, color: MUTED, maxWidth: 1000 }}>{shortBody}</div>}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
            <div style={{ display: "flex", gap: 10 }}>
              {shownChips.map((c) => (
                <div
                  key={c}
                  style={{ display: "flex", padding: "8px 16px", border: `2px solid ${LINE}`, borderRadius: 10, background: "#ffffff", fontSize: 22, fontWeight: 600 }}
                >
                  {c}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 22, color: MUTED }}>{footer}</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts }
  );
}

/** Square "S" mark for the favicon and the iOS home-screen icon. */
export async function iconMark(px: number, rounded: boolean) {
  const fonts = await interFonts("S", [700]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: SIGNAL,
          color: "#ffffff",
          fontFamily: "Inter",
          fontWeight: 700,
          fontSize: Math.round(px * 0.66),
          borderRadius: rounded ? Math.round(px * 0.2) : 0,
        }}
      >
        S
      </div>
    ),
    { width: px, height: px, fonts }
  );
}
