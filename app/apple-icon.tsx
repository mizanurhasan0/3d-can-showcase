import { ImageResponse } from "next/og";
import { BRAND, sakanaFont } from "@/lib/brand-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon on iOS (square; iOS rounds the corners itself). */
export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000",
        color: BRAND,
        fontFamily: "Sakana",
        fontSize: 44,
        letterSpacing: -2,
        paddingTop: 10,
      }}
    >
      NITRO
    </div>,
    { ...size, fonts: [await sakanaFont()] },
  );
}
