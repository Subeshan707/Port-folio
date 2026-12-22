import { iconMark } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iOS (square: iOS applies its own rounded mask)
export default function AppleIcon() {
  return iconMark(180, false);
}
