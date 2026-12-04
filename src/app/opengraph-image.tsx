import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0B0B0F",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.32), transparent 52%), radial-gradient(circle at 20% 85%, rgba(168, 85, 247, 0.16), transparent 50%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#C084FC",
          }}
        >
          <span>Helping Hands</span>
          <span style={{ color: "#7C3AED" }}>•</span>
          <span>A Voice for Voiceless</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            Technology That Gives Every Voice a Bridge.
          </div>
          <div style={{ fontSize: "24px", color: "#A1A1AA", lineHeight: 1.45 }}>
            An Assistive Technology, Innovation & EdTech Startup — led by GloveCom, hackathon &
            startup development, and practical hardware learning across India.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#F8FAFC",
            borderTop: "1px solid rgba(168, 85, 247, 0.28)",
            paddingTop: "24px",
          }}
        >
          <span>Assistive Technology</span>
          <span style={{ color: "#7C3AED" }}>|</span>
          <span>Hackathon & Startup Dev</span>
          <span style={{ color: "#7C3AED" }}>|</span>
          <span>EdTech & Practical Training</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
