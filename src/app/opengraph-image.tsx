import { ImageResponse } from "next/og";

export const alt = "Jovan Dave · Offensive Security portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse 80% 70% at 20% 0%, #0b2a33 0%, #07090c 65%)",
          color: "#d7dee8",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#7d8a9c" }}>
          <span style={{ color: "#00d4ff" }}>PORT 443/tcp open</span>
          <span>&nbsp;· service: red-team · host: jovan.dave</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
            Jovan Dave<span style={{ color: "#00d4ff" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#00d4ff" }}>
            penetration testing · red team · CRTA certified
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#7d8a9c",
            borderTop: "1px solid #1c2430",
            paddingTop: 28,
          }}
        >
          <span>cybersecurity student · BINUS University · Jakarta</span>
          <span style={{ color: "#d7dee8" }}>&gt; type help</span>
        </div>
      </div>
    ),
    size,
  );
}
