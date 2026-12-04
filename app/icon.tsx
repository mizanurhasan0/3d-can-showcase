import { ImageResponse } from "next/og";
import { BRAND, sakanaFont } from "@/lib/brand-image";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the Sakana "N" in NITRO yellow on black. */
export default async function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000",
        borderRadius: 14,
        color: BRAND,
        fontFamily: "Sakana",
        fontSize: 52,
        paddingTop: 6,
      }}
    >
      N
    </div>,
    { ...size, fonts: [await sakanaFont()] },
  );
}
