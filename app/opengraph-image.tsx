import { ImageResponse } from "next/og";

export const alt = "Nowshen Anjuman Khan — Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#10141d",
        color: "#f4f6fa",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          color: "#6d9eff",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 5,
        }}
      >
        PERSONAL PORTFOLIO
      </div>

      <div
        style={{
          marginTop: 35,
          fontSize: 64,
          fontWeight: 800,
        }}
      >
        Nowshen Anjuman Khan
      </div>

      <div
        style={{
          marginTop: 25,
          fontSize: 30,
          color: "#a0a9b8",
        }}
      >
        Operations. Technology. Innovation.
      </div>

      <div
        style={{
          marginTop: 55,
          fontSize: 22,
          color: "#6d9eff",
        }}
      >
        Warehouse Operations · Inventory · Automation
      </div>
    </div>,
    size,
  );
}
