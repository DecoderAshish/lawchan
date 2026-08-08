import { ImageResponse } from "next/og";

import { seo } from "@/data/seo";
import { site } from "@/data/site";

export const runtime = "edge";

export const size = {
  width: 1200,
  height: 600,
};

export const contentType = "image/png";

export default async function TwitterImage() {
  const portraitUrl = `${seo.siteUrl}/portrait.jpg`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.22), transparent 55%), radial-gradient(circle at 80% 30%, rgba(96,165,250,0.22), transparent 55%), linear-gradient(180deg, rgba(248,250,252,1), rgba(255,255,255,1))",
          color: "#0F172A",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1.06 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#2563EB" }}>
            {site.title}
          </div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#64748B" }}>
            {seo.pages["/"].description}
          </div>
        </div>

        <div
          style={{
            width: 340,
            height: 440,
            borderRadius: 40,
            border: "1px solid rgba(255,255,255,0.65)",
            background: "rgba(255,255,255,0.55)",
            boxShadow: "0 26px 90px rgba(2,8,23,0.14)",
            overflow: "hidden",
          }}
        >
          <img
            src={portraitUrl}
            width={340}
            height={440}
            alt=""
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    size
  );
}
