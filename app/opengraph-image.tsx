import { ImageResponse } from "next/og";

export const alt = "Sumit Mitra — Video Editor & Visual Storyteller";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F5F3EE", color: "#171717", padding: 72 }}>
        <div style={{ fontSize: 26, letterSpacing: 10 }}>SUMIT MITRA</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05 }}>
          <span>Every frame has a story.</span>
          <span style={{ color: "#6b6761", fontStyle: "italic" }}>I make it unforgettable.</span>
        </div>
        <div style={{ fontSize: 22, letterSpacing: 6, color: "#6b6761" }}>INDEPENDENT VIDEO EDITOR · INDIA</div>
      </div>
    ),
    size
  );
}
