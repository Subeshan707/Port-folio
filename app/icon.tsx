import { iconMark } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon: a white "S" on the accent colour
export default function Icon() {
  return iconMark(64, true);
}
