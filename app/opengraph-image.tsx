import { ImageResponse } from "next/og";
import { BRAND, greenCanImage, sakanaFont } from "@/lib/brand-image";

export const alt = "NITRO energy drink — zero sugar, full charge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card (Open Graph / X): big NITRO, tagline and the green can. */
export default async function OpengraphImage() {
  const can = await greenCanImage();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 80px",
        background: "radial-gradient(ellipse at 50% 46%, #272727 0%, #0a0a0a 55%, #000 80%)",
        color: "#fff",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontFamily: "Sakana",
            fontSize: 200,
            lineHeight: 1,
            letterSpacing: -6,
            color: BRAND,
          }}
        >
          NITRO
        </div>
        <div style={{ fontSize: 36, textTransform: "uppercase", opacity: 0.85 }}>
          Zero sugar. Full charge.
        </div>
      </div>
      <img src={can} alt="" height={560} style={{ objectFit: "contain" }} />
    </div>,
    { ...size, fonts: [await sakanaFont()] },
  );
}
