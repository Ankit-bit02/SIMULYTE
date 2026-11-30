import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}: Engineer the future through simulation`;

export default function OpengraphImage() {
  const bars = ["#1e3a8a", "#1d4ed8", "#0ea5e9", "#06b6d4", "#22c55e", "#84cc16", "#eab308", "#f59e0b", "#ef4444", "#b91c1c"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        background: "#070b12", color: "#e8eef5", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>
          <div style={{ width: 52, height: 52, borderRadius: 12, background: "#2f6bff" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>Engineer the future</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>through simulation.</div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#91a1b3" }}>Physics-based structural simulation software</div>
        </div>
        <div style={{ display: "flex", height: 14, borderRadius: 7, overflow: "hidden" }}>
          {bars.map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
        </div>
      </div>
    ),
    size,
  );
}