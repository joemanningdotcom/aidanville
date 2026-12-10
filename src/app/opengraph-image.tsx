import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PEAK_PATH, PEAK_VIEWBOX } from "@/brand/peak";
import { footer, hero } from "@/config/site";

export const alt = hero.headline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const extraBold = await readFile(join(process.cwd(), "assets/Nunito-ExtraBold.ttf"));
const bold = await readFile(join(process.cwd(), "assets/Nunito-Bold.ttf"));

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FBF7EE",
          color: "#2F4A3A",
          padding: "64px 72px",
        }}
      >
        <svg width="640" height="144" viewBox={PEAK_VIEWBOX} fill="none">
          <path
            d={PEAK_PATH}
            stroke="#D9A23B"
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <div
          style={{
            display: "flex",
            fontFamily: "Nunito",
            fontWeight: 800,
            fontSize: 120,
            lineHeight: 1,
            letterSpacing: -2,
            marginTop: 4,
          }}
        >
          <span style={{ color: "#2F4A3A" }}>D</span>
          <span style={{ color: "#D9A23B" }}>a</span>
          <span style={{ color: "#2F4A3A" }}>nv</span>
          <span style={{ color: "#D9A23B" }}>i</span>
          <span style={{ color: "#2F4A3A" }}>lle</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontFamily: "Nunito",
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.25,
          }}
        >
          {hero.headline}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontFamily: "Nunito",
            fontWeight: 700,
            fontSize: 26,
            lineHeight: 1.3,
          }}
        >
          {footer.serving}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Nunito", data: extraBold, weight: 800, style: "normal" },
        { name: "Nunito", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
