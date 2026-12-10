/**
 * Single-stroke twin peaks, drawn the way Danville sees Mount Diablo:
 * a gentle rise, a taller main peak on the left, a small dip, then a
 * lower second peak, and a gentle slope down the other side.
 *
 * This is a line only. Do not add trees, leaves, circles, or a seal.
 */
export const PEAK_PATH =
  "M 0 78 C 6 77.33 23 76 36 74 C 49 72 65.33 69.67 78 66 C 90.67 62.33 102 57.33 112 52 C 122 46.67 130.67 39.67 138 34 C 145.33 28.33 151 21.83 156 18 C 161 14.17 164 11 168 11 C 172 11 175.67 14.83 180 18 C 184.33 21.17 189.67 27.33 194 30 C 198.33 32.67 201.67 34 206 34 C 210.33 34 215.33 31.83 220 30 C 224.67 28.17 229 23.33 234 23 C 239 22.67 242.67 24.5 250 28 C 257.33 31.5 266.33 38.33 278 44 C 289.67 49.67 306 57.33 320 62 C 334 66.67 348.67 69.33 362 72 C 375.33 74.67 393.67 77 400 78";

/** Extra room so round stroke caps are not clipped. */
export const PEAK_VIEWBOX = "-6 0 412 90";

/** Zoomed onto the two summits, for the small favicon and app icon. */
export const PEAK_ICON_VIEWBOX = "116 -4 196 70";
