export type RGB = readonly [number, number, number];

export type SunrisePresetId = "footer" | "sidebar";

export type LayerStyleSpec = {
  id: string;
  depth: number;
  seed: number;
  baseFrac: number;
  ridgeAmp: number;
  fbmAmp: number;
  freq: number;
  peakCenter: number;
  peakWidth: number;
  peakHeight: number;
  valleyDipCenter: number;
  valleyDipWidth: number;
  valleyDipDepth: number;
  leftLift: number;
  rightLift: number;
  foliageRoughness: number;
  dawnCrest: RGB;
  dawnBase: RGB;
  sunriseCrest: RGB;
  sunriseBase: RGB;
  hazeTint: RGB;
  hazeStrength: number;
  sunlitStrength: number;
  rimStrength: number;
  textureAlpha: number;
};

export type SunrisePresetConfig = {
  id: SunrisePresetId;
  computeLandscapeTop: (width: number, height: number) => number;
  computeSunX: (width: number) => number;
  computeSunRadius: (width: number, height: number) => number;
  computeSunTravel: (landscapeHeight: number, width: number) => number;
  occludingLayerCount: number;
  atmosphereIntensity: number;
  rayScale: number;
  layers: readonly LayerStyleSpec[];
};

export const PALETTE = {
  deepForest: [48, 59, 43] as RGB, // #303B2B
  shadowForest: [22, 30, 20] as RGB,
  deepNight: [16, 22, 16] as RGB,
  olive: [89, 97, 66] as RGB, // #596142
  mutedOlive: [133, 141, 105] as RGB, // #858D69
  sage: [220, 228, 211] as RGB, // #DCE4D3
  sunsetOrange: [255, 99, 47] as RGB, // #FF632F
  sunriseGold: [232, 184, 96] as RGB, // #E8B860
  warmIvory: [250, 248, 242] as RGB, // #FAF8F2
  sunCoreWhite: [255, 254, 248] as RGB,
  sunCream: [255, 243, 204] as RGB,
  sunAmber: [255, 204, 112] as RGB,
} as const;

const FOOTER_LAYERS: readonly LayerStyleSpec[] = [
  {
    id: "far-alpine",
    depth: 0.08,
    seed: 104729,
    baseFrac: 0.56,
    ridgeAmp: 0.13,
    fbmAmp: 0.045,
    freq: 2.3,
    peakCenter: 0.28,
    peakWidth: 0.16,
    peakHeight: 0.095,
    valleyDipCenter: 0.77,
    valleyDipWidth: 0.18,
    valleyDipDepth: 0.075,
    leftLift: 0.02,
    rightLift: 0.055,
    foliageRoughness: 0,
    dawnCrest: [44, 58, 49],
    dawnBase: [34, 46, 40],
    sunriseCrest: [112, 92, 69],
    sunriseBase: [96, 82, 62],
    hazeTint: [228, 178, 108],
    hazeStrength: 0.45,
    sunlitStrength: 0.35,
    rimStrength: 0.55,
    textureAlpha: 0.02,
  },
  {
    id: "distant-spur",
    depth: 0.25,
    seed: 224737,
    baseFrac: 0.63,
    ridgeAmp: 0.09,
    fbmAmp: 0.042,
    freq: 2.6,
    peakCenter: 0.46,
    peakWidth: 0.18,
    peakHeight: 0.045,
    valleyDipCenter: 0.63,
    valleyDipWidth: 0.2,
    valleyDipDepth: 0.06,
    leftLift: 0.025,
    rightLift: 0.095,
    foliageRoughness: 0,
    dawnCrest: [38, 51, 41],
    dawnBase: [29, 40, 34],
    sunriseCrest: [96, 84, 58],
    sunriseBase: [78, 72, 52],
    hazeTint: [226, 180, 112],
    hazeStrength: 0.38,
    sunlitStrength: 0.48,
    rimStrength: 0.48,
    textureAlpha: 0.03,
  },
  {
    id: "mid-valley",
    depth: 0.44,
    seed: 350377,
    baseFrac: 0.7,
    ridgeAmp: 0.048,
    fbmAmp: 0.055,
    freq: 2.35,
    peakCenter: 0.14,
    peakWidth: 0.18,
    peakHeight: 0.045,
    valleyDipCenter: 0.5,
    valleyDipWidth: 0.25,
    valleyDipDepth: 0.068,
    leftLift: 0.045,
    rightLift: 0.11,
    foliageRoughness: 0.004,
    dawnCrest: [34, 47, 34],
    dawnBase: [24, 34, 25],
    sunriseCrest: [88, 86, 48],
    sunriseBase: [54, 58, 36],
    hazeTint: [222, 186, 124],
    hazeStrength: 0.26,
    sunlitStrength: 0.62,
    rimStrength: 0.36,
    textureAlpha: 0.045,
  },
  {
    id: "rolling-foothills",
    depth: 0.64,
    seed: 479909,
    baseFrac: 0.77,
    ridgeAmp: 0.024,
    fbmAmp: 0.058,
    freq: 2.1,
    peakCenter: 0.24,
    peakWidth: 0.22,
    peakHeight: 0.035,
    valleyDipCenter: 0.6,
    valleyDipWidth: 0.28,
    valleyDipDepth: 0.055,
    leftLift: 0.065,
    rightLift: 0.025,
    foliageRoughness: 0.008,
    dawnCrest: [31, 44, 28],
    dawnBase: [20, 29, 20],
    sunriseCrest: [92, 98, 42],
    sunriseBase: [38, 48, 28],
    hazeTint: [200, 180, 120],
    hazeStrength: 0.14,
    sunlitStrength: 0.72,
    rimStrength: 0.24,
    textureAlpha: 0.06,
  },
  {
    id: "near-ridge",
    depth: 0.82,
    seed: 611953,
    baseFrac: 0.84,
    ridgeAmp: 0.014,
    fbmAmp: 0.045,
    freq: 2.45,
    peakCenter: 0.82,
    peakWidth: 0.2,
    peakHeight: 0.032,
    valleyDipCenter: 0.42,
    valleyDipWidth: 0.28,
    valleyDipDepth: 0.038,
    leftLift: 0.015,
    rightLift: 0.072,
    foliageRoughness: 0.012,
    dawnCrest: [26, 38, 23],
    dawnBase: [16, 24, 16],
    sunriseCrest: [86, 94, 38],
    sunriseBase: [28, 37, 22],
    hazeTint: [180, 170, 110],
    hazeStrength: 0.06,
    sunlitStrength: 0.78,
    rimStrength: 0.18,
    textureAlpha: 0.075,
  },
  {
    id: "foreground",
    depth: 1.0,
    seed: 746773,
    baseFrac: 0.905,
    ridgeAmp: 0.008,
    fbmAmp: 0.036,
    freq: 2.75,
    peakCenter: 0.9,
    peakWidth: 0.18,
    peakHeight: 0.028,
    valleyDipCenter: 0.46,
    valleyDipWidth: 0.32,
    valleyDipDepth: 0.03,
    leftLift: 0.045,
    rightLift: 0.068,
    foliageRoughness: 0.016,
    dawnCrest: [20, 30, 19],
    dawnBase: [12, 18, 13],
    sunriseCrest: [68, 76, 31],
    sunriseBase: [18, 25, 16],
    hazeTint: [150, 150, 90],
    hazeStrength: 0,
    sunlitStrength: 0.7,
    rimStrength: 0.12,
    textureAlpha: 0.09,
  },
];

// Portrait-proportioned 5-layer preset tuned for the lower 35-42% of the sidebar
const SIDEBAR_LAYERS: readonly LayerStyleSpec[] = [
  {
    id: "sidebar-far-ridge",
    depth: 0.1,
    seed: 131071,
    baseFrac: 0.56,
    ridgeAmp: 0.16,
    fbmAmp: 0.055,
    freq: 1.9,
    peakCenter: 0.24,
    peakWidth: 0.22,
    peakHeight: 0.095,
    valleyDipCenter: 0.76,
    valleyDipWidth: 0.22,
    valleyDipDepth: 0.07,
    leftLift: 0.03,
    rightLift: 0.06,
    foliageRoughness: 0,
    dawnCrest: [44, 58, 49],
    dawnBase: [33, 45, 39],
    sunriseCrest: [115, 95, 70],
    sunriseBase: [94, 80, 58],
    hazeTint: [228, 178, 108],
    hazeStrength: 0.42,
    sunlitStrength: 0.42,
    rimStrength: 0.6,
    textureAlpha: 0.02,
  },
  {
    id: "sidebar-distant-spur",
    depth: 0.3,
    seed: 262139,
    baseFrac: 0.64,
    ridgeAmp: 0.105,
    fbmAmp: 0.05,
    freq: 2.1,
    peakCenter: 0.48,
    peakWidth: 0.22,
    peakHeight: 0.04,
    valleyDipCenter: 0.62,
    valleyDipWidth: 0.25,
    valleyDipDepth: 0.055,
    leftLift: 0.02,
    rightLift: 0.085,
    foliageRoughness: 0,
    dawnCrest: [38, 51, 40],
    dawnBase: [28, 39, 32],
    sunriseCrest: [96, 86, 56],
    sunriseBase: [72, 68, 48],
    hazeTint: [222, 180, 114],
    hazeStrength: 0.32,
    sunlitStrength: 0.54,
    rimStrength: 0.48,
    textureAlpha: 0.035,
  },
  {
    id: "sidebar-mid-valley",
    depth: 0.55,
    seed: 393209,
    baseFrac: 0.74,
    ridgeAmp: 0.045,
    fbmAmp: 0.052,
    freq: 1.95,
    peakCenter: 0.16,
    peakWidth: 0.24,
    peakHeight: 0.042,
    valleyDipCenter: 0.52,
    valleyDipWidth: 0.28,
    valleyDipDepth: 0.055,
    leftLift: 0.045,
    rightLift: 0.085,
    foliageRoughness: 0.005,
    dawnCrest: [33, 46, 33],
    dawnBase: [22, 32, 23],
    sunriseCrest: [90, 92, 46],
    sunriseBase: [44, 52, 32],
    hazeTint: [212, 182, 120],
    hazeStrength: 0.18,
    sunlitStrength: 0.68,
    rimStrength: 0.34,
    textureAlpha: 0.05,
  },
  {
    id: "sidebar-foothills",
    depth: 0.78,
    seed: 524287,
    baseFrac: 0.83,
    ridgeAmp: 0.02,
    fbmAmp: 0.044,
    freq: 2.25,
    peakCenter: 0.84,
    peakWidth: 0.24,
    peakHeight: 0.03,
    valleyDipCenter: 0.44,
    valleyDipWidth: 0.3,
    valleyDipDepth: 0.032,
    leftLift: 0.025,
    rightLift: 0.06,
    foliageRoughness: 0.01,
    dawnCrest: [27, 39, 24],
    dawnBase: [16, 25, 16],
    sunriseCrest: [84, 92, 38],
    sunriseBase: [27, 36, 21],
    hazeTint: [176, 168, 108],
    hazeStrength: 0.06,
    sunlitStrength: 0.76,
    rimStrength: 0.2,
    textureAlpha: 0.07,
  },
  {
    id: "sidebar-foreground",
    depth: 1.0,
    seed: 655357,
    baseFrac: 0.905,
    ridgeAmp: 0.009,
    fbmAmp: 0.034,
    freq: 2.45,
    peakCenter: 0.9,
    peakWidth: 0.2,
    peakHeight: 0.024,
    valleyDipCenter: 0.48,
    valleyDipWidth: 0.32,
    valleyDipDepth: 0.022,
    leftLift: 0.04,
    rightLift: 0.055,
    foliageRoughness: 0.014,
    dawnCrest: [20, 30, 19],
    dawnBase: [12, 18, 13],
    sunriseCrest: [64, 72, 30],
    sunriseBase: [17, 24, 15],
    hazeTint: [150, 150, 90],
    hazeStrength: 0,
    sunlitStrength: 0.65,
    rimStrength: 0.12,
    textureAlpha: 0.085,
  },
];

export const SUNRISE_PRESETS: Record<SunrisePresetId, SunrisePresetConfig> = {
  footer: {
    id: "footer",
    computeLandscapeTop: (width, height) => {
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      return isMobile
        ? Math.max(height * 0.42, height - 360)
        : isTablet
          ? height * 0.25
          : height * 0.22;
    },
    computeSunX: (width) => width * (width < 768 ? 0.74 : 0.8),
    computeSunRadius: (width) => {
      if (width < 768) return Math.max(19, Math.min(27, width * 0.06));
      if (width < 1024) return Math.max(25, Math.min(32, width * 0.035));
      return Math.max(28, Math.min(36, width * 0.025));
    },
    computeSunTravel: (landscapeHeight, width) => {
      if (width < 768) return Math.max(115, Math.min(145, landscapeHeight * 0.39));
      if (width < 1024) return Math.max(155, Math.min(195, landscapeHeight * 0.38));
      return Math.max(185, Math.min(230, landscapeHeight * 0.38));
    },
    occludingLayerCount: 3,
    atmosphereIntensity: 1,
    rayScale: 1,
    layers: FOOTER_LAYERS,
  },
  sidebar: {
    id: "sidebar",
    // Keep upper ~56-60% deep forest-green behind navigation; landscape occupies lower 36-42%
    computeLandscapeTop: (_width, height) => Math.max(height * 0.56, height - Math.min(390, height * 0.44)),
    computeSunX: (width) => width * 0.78,
    // 46-62px diameter (radius 23-31px)
    computeSunRadius: (width) => Math.max(23, Math.min(31, width * 0.058)),
    // 80-120px travel adjusted proportionally to sidebar landscape height
    computeSunTravel: (landscapeHeight) => Math.max(82, Math.min(118, landscapeHeight * 0.34)),
    occludingLayerCount: 2,
    atmosphereIntensity: 0.92,
    rayScale: 0.78,
    layers: SIDEBAR_LAYERS,
  },
};
