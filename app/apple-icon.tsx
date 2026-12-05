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
          background: "#ffffff",
          borderRadius: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          padding: 20,
        }}
      >
        {/* 7-dot Techmars mark */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#2b2e83" }} />
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#eb5b28" }} />
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#75161b" }} />
          </div>
          <div style={{ display: "flex", gap: 10, paddingLeft: 32 }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#00a6eb" }} />
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#eb5b28" }} />
          </div>
          <div style={{ display: "flex", gap: 10, paddingLeft: 32 }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#75161b" }} />
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#00a6eb" }} />
          </div>
        </div>

        {/* Bold Techmars T */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ width: 52, height: 20, borderRadius: 3, background: "#0c6db5" }} />
          <div style={{ width: 20, height: 82, borderRadius: 3, background: "#0c6db5", marginTop: -2 }} />
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
