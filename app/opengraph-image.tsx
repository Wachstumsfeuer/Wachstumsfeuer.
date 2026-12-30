export const dynamic = "force-static";
import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px", color: "#f8f6f0", background: "#244d3e", fontFamily: "serif" }}>
      <div style={{ display: "flex", fontFamily: "sans-serif", fontSize: 28, fontWeight: 700 }}><span>wachstums</span><span style={{ color: "#c7e76c" }}>feuer</span></div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, lineHeight: 1, fontWeight: 700 }}><span>Bücher, die dich</span><span>weiterbringen.</span></div>
        <div style={{ display: "flex", marginTop: 25, fontFamily: "sans-serif", fontSize: 28, color: "#c7e76c" }}>Selbst gelesen · Persönlichkeit und Finanzen</div>
      </div>
    </div>, size
  );
}
