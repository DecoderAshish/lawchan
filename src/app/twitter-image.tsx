import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

import { site } from "@/data/site";

export const runtime = "nodejs";

export const alt = `${site.name} — ${site.title}`;

export const size = {
  width: 1200,
  height: 600,
};

export const contentType = "image/png";

async function getPortraitDataUri(width: number, height: number) {
  const fileBuffer = await readFile(join(process.cwd(), "public", "portrait.jpg"));
  const resized = await sharp(fileBuffer)
    .resize(width, height, { fit: "cover", position: "centre" })
    .jpeg({ quality: 86 })
    .toBuffer();
  return `data:image/jpeg;base64,${resized.toString("base64")}`;
}

export default async function TwitterImage() {
  const portraitDataUri = await getPortraitDataUri(340, 440);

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
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 18% 20%, rgba(37,99,235,0.20), transparent 55%), radial-gradient(circle at 82% 28%, rgba(96,165,250,0.22), transparent 55%), linear-gradient(180deg, #F8FAFC, #FFFFFF)",
          color: "#0F172A",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "690px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "9px 16px",
              borderRadius: 999,
              border: "1px solid rgba(37,99,235,0.22)",
              background: "rgba(255,255,255,0.85)",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#2563EB",
            }}
          >
            {site.domain}
          </div>

          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            {site.name}
          </div>

          <div style={{ fontSize: 28, fontWeight: 700, color: "#2563EB" }}>
            {site.title}
          </div>

          <div
            style={{
              fontSize: 21,
              fontWeight: 500,
              lineHeight: 1.45,
              color: "#475569",
            }}
          >
            Content strategy, short-form video editing, and performance reporting
            across Instagram, YouTube, and LinkedIn.
          </div>
        </div>

        <div
          style={{
            width: 340,
            height: 440,
            borderRadius: 36,
            border: "2px solid rgba(255,255,255,0.9)",
            background: "#E2E8F0",
            boxShadow: "0 24px 60px rgba(15,23,42,0.16)",
            overflow: "hidden",
            display: "flex",
          }}
        >
          <img
            src={portraitDataUri}
            width={340}
            height={440}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    size
  );
}
