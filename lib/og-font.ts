// Fetch a Google Font as TTF for next/og (Satori can't read woff2).
// Returns null on any failure so image generation falls back to the default font.
export async function loadGoogleFont(family: string, text: string, weight = 400): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

type Weight = 400 | 500 | 600 | 700;

/** Inter (the site's only typeface) at the given weights, subset to the text drawn. */
export async function interFonts(text: string, weights: Weight[] = [400, 600]) {
  const data = await Promise.all(weights.map((w) => loadGoogleFont("Inter", text, w)));
  return weights.flatMap((weight, i) => {
    const d = data[i];
    return d ? [{ name: "Inter", data: d, weight, style: "normal" as const }] : [];
  });
}
