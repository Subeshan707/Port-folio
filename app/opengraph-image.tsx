import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { loadGoogleFont } from "@/lib/og-font";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#ece8df";
const INK = "#0e0e0e";
const SIGNAL = "#ff4f1f";

export default async function OpengraphImage() {
  const big = "SUBESHAN";
  const labels = `${profile.role} (PORTFOLIO 2026) PUDUCHERRY, IN WEB · AI · QUANTUM`;
  // Font subset must cover every glyph drawn, in both cases, or Satori mixes in a fallback font
  const small = labels + labels.toUpperCase() + labels.toLowerCase();
  const [anton, inter] = await Promise.all([loadGoogleFont("Anton", big + "·"), loadGoogleFont("Inter", small)]);

  const fonts = [
    ...(anton ? [{ name: "Anton", data: anton, weight: 400 as const, style: "normal" as const }] : []),
    ...(inter ? [{ name: "Inter", data: inter, weight: 400 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: "48px 56px",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#77736a" }}>
          <span>(PORTFOLIO 2026)</span>
          <span>PUDUCHERRY, IN</span>
        </div>

        <div style={{ display: "flex", fontFamily: "Anton", fontSize: 292, lineHeight: 0.85, letterSpacing: -2 }}>
          {big.split("").map((ch, i) => (
            <span key={i} style={{ color: i === 3 ? SIGNAL : INK }}>
              {ch}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontSize: 34 }}>{profile.role}</div>
          <div
            style={{
              display: "flex",
              background: INK,
              color: PAPER,
              padding: "12px 22px",
              fontSize: 24,
              letterSpacing: 2,
            }}
          >
            WEB · AI · QUANTUM
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
