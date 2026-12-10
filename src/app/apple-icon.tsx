import { ImageResponse } from "next/og";
import { PEAK_ICON_VIEWBOX, PEAK_PATH } from "@/brand/peak";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FBF7EE",
        }}
      >
        <svg width="156" height="56" viewBox={PEAK_ICON_VIEWBOX} fill="none">
          <path
            d={PEAK_PATH}
            stroke="#D9A23B"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
