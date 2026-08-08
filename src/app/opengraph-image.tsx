import { ImageResponse } from "next/og";

import { seo } from "@/data/seo";
import { site } from "@/data/site";

export const runtime = "edge";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "680px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.6)",
              background: "rgba(255,255,255,0.6)",
              boxShadow: "0 18px 60px rgba(2,8,23,0.10)",
              backdropFilter: "blur(18px)",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#2563EB",
              width: "fit-content",
            }}
          >
            lawchan.in
          </div>

          <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.06 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#2563EB" }}>
            {site.title} · Content Strategist · Video Editor
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#64748B" }}>
            Helping brands grow through content, creativity & strategy.
          </div>
        </div>

        <div
          style={{
            width: 360,
            height: 460,
            borderRadius: 40,
            border: "1px solid rgba(255,255,255,0.65)",
            background: "rgba(255,255,255,0.55)",
            boxShadow: "0 26px 90px rgba(2,8,23,0.14)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <img
            src={portraitUrl}
            width={360}
            height={460}
            alt=""
            style={{ objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.00), rgba(255,255,255,0.25))",
            }}
          />
        </div>
      </div>
    ),
    size
  );
}
