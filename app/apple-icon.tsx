import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/og-font";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iOS (no rounded corners: iOS applies its own mask)
export default async function AppleIcon() {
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
          background: "#141a2e",
          color: "#8b8cf0",
          fontSize: 150,
          fontFamily: "Anton",
        }}
      >
        S
      </div>
    ),
    { ...size, fonts: anton ? [{ name: "Anton", data: anton, weight: 400, style: "normal" }] : [] }
  );
}
