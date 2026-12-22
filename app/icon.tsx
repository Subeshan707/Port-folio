import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/og-font";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon: an orange "S" on ink, matching the site's accent letter
export default async function Icon() {
  const anton = await loadGoogleFont("Anton", "S");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e0e0e",
          color: "#ff4f1f",
          fontSize: 54,
          fontFamily: "Anton",
          borderRadius: 12,
        }}
      >
        S
      </div>
    ),
    { ...size, fonts: anton ? [{ name: "Anton", data: anton, weight: 400, style: "normal" }] : [] }
  );
}
