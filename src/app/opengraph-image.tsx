import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}: Know how a structure behaves before it is built`;

export default function OpengraphImage() {
  const jet = ["#0A1E9C", "#00B4F0", "#5EE38A", "#F5D300", "#FF5A00", "#B4000E"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          backgroundImage: "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#0B0D12",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600, letterSpacing: 3 }}>
          <svg width="48" height="48" viewBox="0 0 22 22">
            <rect x="1" y="1" width="20" height="20" rx="5" fill="#0B0D12" />
            <path d="M6 16V6M11 16V6M16 16V6M6 6H16M6 11H16M6 16L16 6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          {site.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.06, letterSpacing: -2.5 }}>Know how a structure behaves</div>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.06, letterSpacing: -2.5 }}>before it is built.</div>
          <div style={{ marginTop: 26, fontSize: 30, color: "#4B5262" }}>Finite element analysis for building frames, in the browser.</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 360, height: 10, borderRadius: 5, overflow: "hidden" }}>
            {jet.map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
          </div>
          <div style={{ fontSize: 22, color: "#6B7280" }}>Static · Modal · Seismic</div>
        </div>
      </div>
    ),
    size,
  );
}