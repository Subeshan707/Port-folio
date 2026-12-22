import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { getNote, noteDate } from "@/lib/notes";
import { loadGoogleFont } from "@/lib/og-font";

export const alt = "Note cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#141a2e";
const PAPER = "#f5f6fa";
const SIGNAL = "#8b8cf0"; // lighter indigo: this image has a dark background

export default async function NoteImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNote(slug);
  const title = (n?.title ?? "Notes").toUpperCase();
  const meta = n ? `NOTE · ${noteDate.format(new Date(n.date)).toUpperCase()} · ${n.read} MIN READ` : "NOTE";
  const tags = n?.tags ?? [];
  const sign = profile.name.toUpperCase();

  const small = meta + tags.join(" ") + sign;
  const [anton, mono] = await Promise.all([
    loadGoogleFont("Anton", title),
    loadGoogleFont("JetBrains Mono", small + small.toUpperCase() + small.toLowerCase()),
  ]);
  const fonts = [
    ...(anton ? [{ name: "Anton", data: anton, weight: 400 as const, style: "normal" as const }] : []),
    ...(mono ? [{ name: "Mono", data: mono, weight: 400 as const, style: "normal" as const }] : []),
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
          background: INK,
          color: PAPER,
          padding: "48px 56px",
          fontFamily: "Mono",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 2 }}>
          <span style={{ color: SIGNAL }}>{meta}</span>
          <span>{sign}</span>
        </div>
        <div style={{ display: "flex", fontFamily: "Anton", fontSize: title.length > 34 ? 92 : 112, lineHeight: 0.95, maxWidth: 1090 }}>
          {title}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {tags.map((t) => (
            <span key={t} style={{ display: "flex", border: `2px solid ${SIGNAL}`, color: SIGNAL, padding: "8px 16px", fontSize: 22 }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
