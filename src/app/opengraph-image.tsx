import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          background: "#0b0d11",
          color: "white",
          padding: 72,
        }}
      >
        <div style={{ color: "#f5c518", fontSize: 28, letterSpacing: 4 }}>KOOKREE SENSEMAKER</div>
        <div style={{ fontSize: 64, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>
          Find the moment. Understand the scene.
        </div>
        <div style={{ fontSize: 28, marginTop: 24, color: "#d7d2c6" }}>
          Vision-language video intelligence, built in Singapore.
        </div>
      </div>
    ),
    size,
  );
}
