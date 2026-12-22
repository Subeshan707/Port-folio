import { ImageResponse } from "next/og";
import { getProject, profile } from "@/lib/data";
import { loadGoogleFont } from "@/lib/og-font";

export const alt = "Project case study cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0e0e0e";

// Designed cover for each case study: used as its social preview and as the
// project image wherever there's no real screenshot.
export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  const title = (p?.title ?? "Project").toUpperCase();
  const meta = p ? `CASE STUDY · ${p.year} · ${p.categories.join(" / ")}` : "CASE STUDY";
  const tags = p?.tags ?? [];
  const sign = `${profile.short.toUpperCase()} C.`;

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
          background: p?.accent ?? "#ff4f1f",
          color: INK,
          padding: "48px 56px",
          fontFamily: "Mono",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 2 }}>
          <span>{meta}</span>
          <span>{sign}</span>
        </div>
        <div style={{ display: "flex", fontFamily: "Anton", fontSize: title.length > 18 ? 118 : 160, lineHeight: 0.9, maxWidth: 1080 }}>
          {title}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {tags.map((t) => (
            <span key={t} style={{ display: "flex", background: INK, color: p?.accent ?? "#fff", padding: "10px 18px", fontSize: 22 }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
