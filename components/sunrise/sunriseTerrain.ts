import {
  SUNRISE_PRESETS,
  type LayerStyleSpec,
  type RGB,
  type SunrisePresetConfig,
  type SunrisePresetId,
} from "./sunriseConfig";

export type TerrainLayerCache = {
  id: string;
  depth: number;
  path: Path2D;
  sunlitPath: Path2D;
  ySamples: Float32Array;
  sampleStep: number;
  sampleCount: number;
  minY: number;
  maxY: number;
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

export type CachedSceneGeometry = {
  preset: SunrisePresetConfig;
  width: number;
  height: number;
  dpr: number;
  isMobile: boolean;
  lowPower: boolean;
  landscapeTop: number;
  sunX: number;
  sunRadius: number;
  ridgeYAtSun: number;
  sunStartY: number;
  sunEndY: number;
  layers: readonly TerrainLayerCache[];
  textureCanvas: HTMLCanvasElement | null;
  grainCanvas: HTMLCanvasElement | null;
};

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  const u = clamp01(t);
  return [
    Math.round(a[0] + (b[0] - a[0]) * u),
    Math.round(a[1] + (b[1] - a[1]) * u),
    Math.round(a[2] + (b[2] - a[2]) * u),
  ];
}

export function rgbaStr(c: RGB, alpha: number): string {
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha.toFixed(3)})`;
}

function hash1(n: number, seed: number): number {
  let x = Math.imul(n ^ seed, 0x27d4eb2d);
  x = (x ^ (x >>> 15)) * 0x85ebca6b;
  x = x ^ (x >>> 13);
  return (x >>> 0) / 4294967295;
}

function hash2(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967295;
}

function valueNoise1D(x: number, seed: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return lerp(hash1(i, seed), hash1(i + 1, seed), u) * 2 - 1;
}

function fbm1D(x: number, seed: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    value += amp * valueNoise1D(x * freq, seed + o * 101);
    norm += amp;
    amp *= 0.48;
    freq *= 2.09;
  }
  return value / norm;
}

function ridged1D(x: number, seed: number, octaves = 5): number {
  let value = 0;
  let amp = 0.55;
  let freq = 1;
  let weight = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    const n = 1 - Math.abs(valueNoise1D(x * freq, seed + o * 173));
    const signal = n * n * weight;
    weight = clamp01(signal * 1.65);
    value += signal * amp;
    norm += amp;
    amp *= 0.45;
    freq *= 2.13;
  }
  return value / norm;
}

function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

export function createTerrainTextureCanvas(lowPower: boolean): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const size = lowPower ? 128 : 224;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const nx = Math.cos(u) * 2.4 + 4;
      const ny = Math.sin(u) * 2.4 + Math.cos(v) * 2.4 + 4;
      const n1 = valueNoise2D(nx * 2.5, ny * 2.5, 911);
      const n2 = valueNoise2D(nx * 6.5 + 3, ny * 6.5 + 7, 271);
      const val = n1 * 0.6 + n2 * 0.4;
      const shade = Math.round(val * 255);
      const idx = (y * size + x) * 4;
      d[idx] = shade;
      d[idx + 1] = Math.min(255, Math.round(shade * 1.03));
      d[idx + 2] = Math.round(shade * 0.88);
      d[idx + 3] = 22;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

export function createGrainCanvas(lowPower: boolean): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const size = lowPower ? 96 : 144;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = hash2(x, y, 7331);
      const v = Math.round(n * 255);
      const idx = (y * size + x) * 4;
      d[idx] = v;
      d[idx + 1] = v;
      d[idx + 2] = v;
      d[idx + 3] = 9;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function evaluateLayerY(
  u: number,
  spec: LayerStyleSpec,
  landscapeTop: number,
  landscapeHeight: number,
  isMobile: boolean,
): number {
  const warp = fbm1D(u * 1.25 + 4.2, spec.seed + 17, 3) * 0.15;
  const wu = u + warp;

  const ridge = ridged1D(wu * spec.freq, spec.seed, isMobile ? 4 : 5);
  const fbm = fbm1D(wu * spec.freq * 1.35 + 9.7, spec.seed + 53, isMobile ? 4 : 5);

  const peakDist = (u - spec.peakCenter) / spec.peakWidth;
  const peakLift = Math.exp(-peakDist * peakDist) * spec.peakHeight;

  const dipDist = (u - spec.valleyDipCenter) / spec.valleyDipWidth;
  const valleyDip = Math.exp(-dipDist * dipDist) * spec.valleyDipDepth;

  const leftLift = Math.pow(clamp01(1 - u / 0.45), 1.7) * spec.leftLift;
  const rightLift = Math.pow(clamp01((u - 0.58) / 0.42), 1.6) * spec.rightLift;

  const microDetail =
    spec.foliageRoughness > 0
      ? Math.max(0, fbm1D(u * 42, spec.seed + 307, 3)) * spec.foliageRoughness
      : 0;

  const normalizedElevation =
    spec.baseFrac -
    ridge * spec.ridgeAmp -
    fbm * spec.fbmAmp -
    peakLift -
    leftLift -
    rightLift +
    valleyDip -
    microDetail;

  return landscapeTop + normalizedElevation * landscapeHeight;
}

export function sampleLayerYAtX(layer: TerrainLayerCache, x: number): number {
  const fIdx =
    clamp01(x / Math.max(1, (layer.sampleCount - 1) * layer.sampleStep)) * (layer.sampleCount - 1);
  const i0 = Math.floor(fIdx);
  const i1 = Math.min(layer.sampleCount - 1, i0 + 1);
  const t = fIdx - i0;
  return lerp(layer.ySamples[i0], layer.ySamples[i1], t);
}

export function buildSceneGeometry(
  presetId: SunrisePresetId,
  width: number,
  height: number,
  dpr: number,
  existingTexture: HTMLCanvasElement | null,
  existingGrain: HTMLCanvasElement | null,
): CachedSceneGeometry {
  const preset = SUNRISE_PRESETS[presetId];
  const isMobile = width < 768;
  const lowPower =
    isMobile &&
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;

  const landscapeTop = preset.computeLandscapeTop(width, height);
  const landscapeHeight = Math.max(150, height - landscapeTop);

  const sunX = preset.computeSunX(width);
  const sunRadius = preset.computeSunRadius(width, height);

  const sampleStep = lowPower ? 4 : 3;
  const sampleCount = Math.ceil(width / sampleStep) + 1;

  const layers: TerrainLayerCache[] = preset.layers.map((spec) => {
    const ySamples = new Float32Array(sampleCount);
    const path = new Path2D();
    const sunlitPath = new Path2D();
    let minY = height;
    let maxY = 0;

    for (let i = 0; i < sampleCount; i++) {
      const x = Math.min(width, i * sampleStep);
      const u = x / Math.max(1, width);
      const y = Math.min(
        height - 4,
        Math.max(landscapeTop + 16, evaluateLayerY(u, spec, landscapeTop, landscapeHeight, isMobile)),
      );
      ySamples[i] = y;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      if (i === 0) {
        path.moveTo(-2, height + 2);
        path.lineTo(-2, y);
        path.lineTo(x, y);
        sunlitPath.moveTo(-2, y);
        sunlitPath.lineTo(x, y);
      } else {
        path.lineTo(x, y);
        sunlitPath.lineTo(x, y);
      }
    }
    path.lineTo(width + 2, ySamples[sampleCount - 1]);
    path.lineTo(width + 2, height + 2);
    path.closePath();

    const ribbonDepth = (0.04 + spec.depth * 0.055) * landscapeHeight;
    sunlitPath.lineTo(width + 2, ySamples[sampleCount - 1]);
    for (let i = sampleCount - 1; i >= 0; i--) {
      const x = Math.min(width, i * sampleStep);
      const u = x / Math.max(1, width);
      const slopeWeight = 0.65 + 0.35 * Math.sin(u * Math.PI * 3.1 + spec.seed);
      sunlitPath.lineTo(x, ySamples[i] + ribbonDepth * slopeWeight);
    }
    sunlitPath.lineTo(-2, ySamples[0] + ribbonDepth);
    sunlitPath.closePath();

    return {
      id: spec.id,
      depth: spec.depth,
      path,
      sunlitPath,
      ySamples,
      sampleStep,
      sampleCount,
      minY,
      maxY,
      dawnCrest: spec.dawnCrest,
      dawnBase: spec.dawnBase,
      sunriseCrest: spec.sunriseCrest,
      sunriseBase: spec.sunriseBase,
      hazeTint: spec.hazeTint,
      hazeStrength: spec.hazeStrength,
      sunlitStrength: spec.sunlitStrength,
      rimStrength: spec.rimStrength,
      textureAlpha: spec.textureAlpha,
    };
  });

  const occCount = Math.min(preset.occludingLayerCount, layers.length);
  let ridgeYAtSun = height;
  for (let i = 0; i < occCount; i++) {
    ridgeYAtSun = Math.min(ridgeYAtSun, sampleLayerYAtX(layers[i], sunX));
  }

  // Ensure sun starts completely hidden behind occluding ridges at progress 0
  const sunStartY = ridgeYAtSun + sunRadius * 2.4 + 16;
  const targetTravel = preset.computeSunTravel(landscapeHeight, width);
  const sunEndY = Math.max(landscapeTop + sunRadius * 1.4, sunStartY - targetTravel);

  return {
    preset,
    width,
    height,
    dpr,
    isMobile,
    lowPower,
    landscapeTop,
    sunX,
    sunRadius,
    ridgeYAtSun,
    sunStartY,
    sunEndY,
    layers,
    textureCanvas: existingTexture ?? createTerrainTextureCanvas(lowPower),
    grainCanvas: existingGrain ?? createGrainCanvas(lowPower),
  };
}
