import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F8FAFC",
          backgroundImage:
            "radial-gradient(circle at 30% 25%, rgba(37,99,235,0.26), transparent 55%), radial-gradient(circle at 70% 70%, rgba(96,165,250,0.24), transparent 60%)",
          color: "#0F172A",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 40,
            border: "1px solid rgba(255,255,255,0.7)",
            background: "rgba(255,255,255,0.55)",
            boxShadow: "0 26px 60px rgba(2,8,23,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: "-0.06em",
          }}
        >
          LP
        </div>
      </div>
    ),
    size
  );
}

