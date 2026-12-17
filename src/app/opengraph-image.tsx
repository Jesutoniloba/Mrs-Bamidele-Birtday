import { ImageResponse } from "next/og";

export const alt = "Mrs Abidemi Bamidele's 50th Birthday Celebration - DECEMBER 18, 2026";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FBF5F1",
          padding: "72px 80px",
          color: "#3B2A2C",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 150,
            height: 150,
            borderRadius: 999,
            border: "2px solid #D39A54",
            color: "#B44B62",
            fontSize: 64,
            fontWeight: 600,
          }}
        >
          50
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingRight: 180,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 36,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            Mrs Abidemi Bamidele
            <span style={{ color: "#B44B62" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.22em",
              color: "#7B6563",
            }}
          >
            DECEMBER 18, 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Fifty looks good
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 6,
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: "#B44B62",
            }}
          >
            on Mrs Abidemi Bamidele.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              height: 2,
              width: 64,
              background: "#D39A54",
            }}
          />
          <div style={{ display: "flex", fontSize: 22, color: "#7B6563" }}>
            A warm 50th birthday celebration
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
