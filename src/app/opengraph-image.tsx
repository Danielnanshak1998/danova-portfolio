import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Daniel Emmanuel | DanovaAnalytics — AI Automation, Data & Software";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070b12",
          backgroundImage:
            "radial-gradient(circle at 88% 85%, rgba(37, 99, 235, 0.35), transparent 55%), radial-gradient(circle at 12% 18%, rgba(45, 212, 191, 0.22), transparent 48%)",
          padding: "56px 64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          border: "4px solid #1e293b",
        }}
      >
        {/* Top Row: DA Badge + Brand Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #2dd4bf, #38bdf8, #2563eb)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: 900,
                color: "#070b12",
              }}
            >
              DA
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 800, color: "#ffffff" }}>
                Daniel Emmanuel
              </span>
              <span style={{ fontSize: "18px", fontWeight: 700, color: "#38bdf8" }}>
                DanovaAnalytics • Jos, Nigeria
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "2px solid rgba(52, 211, 153, 0.45)",
              backgroundColor: "rgba(16, 185, 129, 0.14)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Available for Projects
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: "-1.5px",
              color: "#ffffff",
            }}
          >
            Engineering Intelligent Systems, Actionable Data &amp; Bold Visual Brands.
          </div>
          <div style={{ fontSize: "24px", fontWeight: 500, color: "#cbd5e1", lineHeight: 1.4 }}>
            AI Workflow Automation • OpsPulse AI Analytics • Full-Stack SaaS • Agensi Skills • Brand Design
          </div>
        </div>

        {/* Bottom Row: Domain & Handles */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #1e293b",
            paddingTop: "22px",
            fontSize: "20px",
            fontWeight: 700,
            color: "#94a3b8",
          }}
        >
          <span style={{ color: "#38bdf8" }}>danova-portfolio.vercel.app</span>
          <span>GitHub: @Danielnanshak1998 • Agensi: @daniel-emmanuel</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}