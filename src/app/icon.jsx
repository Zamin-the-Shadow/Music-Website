import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Dynamic Favicon Generation using Next.js ImageResponse
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080c18", // Dark theme background matching the website
          position: "relative",
          borderRadius: "50%",
          border: "2px solid #00f0ff", // Electric cyan outer ring
        }}
      >
        {/* Central hot-pink ambient glow */}
        <div
          style={{
            position: "absolute",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "radial-gradient(circle, #ff0080 0%, transparent 80%)",
            opacity: 0.8,
          }}
        />

        {/* Music Soundwave Bar 1 (Left - Hot Pink) */}
        <div
          style={{
            width: "3px",
            height: "12px",
            background: "#ff0080",
            marginRight: "2px",
            borderRadius: "1.5px",
          }}
        />

        {/* Music Soundwave Bar 2 (Center - Electric Cyan) */}
        <div
          style={{
            width: "3px",
            height: "18px",
            background: "#00f0ff",
            marginRight: "2px",
            borderRadius: "1.5px",
          }}
        />

        {/* Music Soundwave Bar 3 (Right - Hot Pink) */}
        <div
          style={{
            width: "3px",
            height: "12px",
            background: "#ff0080",
            borderRadius: "1.5px",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
