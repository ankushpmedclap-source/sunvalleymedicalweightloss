import { PALETTE } from "./sunriseConfig";
import {
  clamp01,
  lerp,
  lerpRgb,
  rgbaStr,
  smoothstep,
  type CachedSceneGeometry,
  type TerrainLayerCache,
} from "./sunriseTerrain";

export type PatternCache = {
  texturePattern: CanvasPattern | null;
  grainPattern: CanvasPattern | null;
};

function drawSky(
  ctx: CanvasRenderingContext2D,
  g: CachedSceneGeometry,
  p: number,
  firstLight: number,
  skyWarmth: number,
  sunX: number,
  sunY: number,
) {
  const { width: w, height: h, landscapeTop, preset } = g;
  const intensity = preset.atmosphereIntensity;

  const upperGreen = lerpRgb(PALETTE.deepForest, [50, 62, 43], skyWarmth * 0.45 * intensity);
  const midTwilight = lerpRgb([37, 49, 36], [76, 78, 52], skyWarmth * 0.72 * intensity);
  const horizonTone = lerpRgb(
    [43, 55, 42],
    [186, 118, 60],
    (firstLight * 0.45 + skyWarmth * 0.55) * intensity,
  );
  const crestGlowTone = lerpRgb([46, 58, 46], [234, 174, 90], skyWarmth * intensity);

  const skyBottom = Math.min(h, g.ridgeYAtSun + 90);
  const skyGrad = ctx.createLinearGradient(0, 0, 0, skyBottom);
  skyGrad.addColorStop(0, rgbaStr(PALETTE.deepForest, 1));
  skyGrad.addColorStop(
    clamp01((landscapeTop + (g.ridgeYAtSun - landscapeTop) * 0.25) / skyBottom),
    rgbaStr(upperGreen, 1),
  );
  skyGrad.addColorStop(
    clamp01((landscapeTop + (g.ridgeYAtSun - landscapeTop) * 0.58) / skyBottom),
    rgbaStr(midTwilight, 1),
  );
  skyGrad.addColorStop(clamp01((g.ridgeYAtSun - 16) / skyBottom), rgbaStr(horizonTone, 1));
  skyGrad.addColorStop(1, rgbaStr(crestGlowTone, 1));
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  if (firstLight > 0.005 || skyWarmth > 0.005) {
    const glowY = lerp(g.ridgeYAtSun + 10, sunY, 0.52);
    const scatterRadius = Math.max(w * 0.44, (h - landscapeTop) * 1.05);
    const scatter = ctx.createRadialGradient(sunX, glowY, 0, sunX, glowY, scatterRadius);
    const warmthAlpha = clamp01(firstLight * 0.34 + skyWarmth * 0.5) * intensity;
    scatter.addColorStop(0, rgbaStr(PALETTE.sunAmber, warmthAlpha * 0.9));
    scatter.addColorStop(0.28, rgbaStr(PALETTE.sunsetOrange, warmthAlpha * 0.52));
    scatter.addColorStop(0.6, rgbaStr(PALETTE.sunriseGold, warmthAlpha * 0.18));
    scatter.addColorStop(1, "rgba(232, 184, 96, 0)");

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = scatter;
    ctx.beginPath();
    ctx.arc(sunX, glowY, scatterRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (p > 0.08 && !g.lowPower) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const bandX = lerp(w * 0.58, sunX * 0.88, 0.72);
    const bandY = lerp(g.ridgeYAtSun, landscapeTop, 0.34);
    const cloudR = w * 0.38;
    const cloudAlpha = smoothstep(0.08, 0.9, p) * 0.14 * intensity;
    ctx.translate(bandX, bandY);
    ctx.scale(1, 0.2);
    const cloudGrad = ctx.createRadialGradient(0, 0, 6, 0, 0, cloudR);
    cloudGrad.addColorStop(0, rgbaStr(PALETTE.sunCream, cloudAlpha));
    cloudGrad.addColorStop(0.45, rgbaStr(PALETTE.sunriseGold, cloudAlpha * 0.48));
    cloudGrad.addColorStop(1, "rgba(232, 184, 96, 0)");
    ctx.fillStyle = cloudGrad;
    ctx.beginPath();
    ctx.arc(0, 0, cloudR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawSunAndRays(
  ctx: CanvasRenderingContext2D,
  g: CachedSceneGeometry,
  p: number,
  firstLight: number,
  sunRise: number,
  rayIntensity: number,
  sunX: number,
  sunY: number,
) {
  const { width: w, sunRadius, ridgeYAtSun, preset } = g;
  const intensity = preset.atmosphereIntensity;

  if (firstLight > 0.005) {
    const horizonR = w * 0.42;
    const horizonGrad = ctx.createRadialGradient(
      sunX,
      ridgeYAtSun + 6,
      0,
      sunX,
      ridgeYAtSun + 6,
      horizonR,
    );
    const a = firstLight * (0.42 + 0.38 * sunRise) * intensity;
    horizonGrad.addColorStop(0, rgbaStr(PALETTE.sunCream, a * 0.85));
    horizonGrad.addColorStop(0.24, rgbaStr(PALETTE.sunAmber, a * 0.58));
    horizonGrad.addColorStop(0.52, rgbaStr(PALETTE.sunsetOrange, a * 0.26));
    horizonGrad.addColorStop(1, "rgba(255, 99, 47, 0)");

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = horizonGrad;
    ctx.beginPath();
    ctx.arc(sunX, ridgeYAtSun + 6, horizonR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (p <= 0.01) return;

  const outerR = sunRadius * lerp(3.6, 6.6, sunRise);
  const outerGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, outerR);
  const outerAlpha = clamp01(firstLight * 0.4 + sunRise * 0.6) * intensity;
  outerGrad.addColorStop(0, rgbaStr(PALETTE.sunCream, outerAlpha * 0.65));
  outerGrad.addColorStop(0.18, rgbaStr(PALETTE.sunAmber, outerAlpha * 0.48));
  outerGrad.addColorStop(0.42, rgbaStr(PALETTE.sunsetOrange, outerAlpha * 0.26));
  outerGrad.addColorStop(0.72, rgbaStr(PALETTE.sunriseGold, outerAlpha * 0.09));
  outerGrad.addColorStop(1, "rgba(232, 184, 96, 0)");

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, outerR, 0, Math.PI * 2);
  ctx.fill();

  if (rayIntensity > 0.01) {
    const rayAngles = [-2.45, -2.06, -1.68, -1.25, -0.78, 2.72];
    const rayLength = sunRadius * lerp(5.8, 10.2, rayIntensity) * preset.rayScale;
    for (let i = 0; i < rayAngles.length; i++) {
      const angle = rayAngles[i];
      const spread = i % 2 === 0 ? 0.19 : 0.14;
      const beamLen = rayLength * (i % 3 === 0 ? 1.0 : 0.8);
      const x1 = sunX + Math.cos(angle - spread) * beamLen;
      const y1 = sunY + Math.sin(angle - spread) * beamLen;
      const x2 = sunX + Math.cos(angle + spread) * beamLen;
      const y2 = sunY + Math.sin(angle + spread) * beamLen;
      const midX = sunX + Math.cos(angle) * beamLen;
      const midY = sunY + Math.sin(angle) * beamLen;

      const beamGrad = ctx.createLinearGradient(sunX, sunY, midX, midY);
      const a = rayIntensity * 0.11 * intensity;
      beamGrad.addColorStop(0, rgbaStr(PALETTE.sunCream, a));
      beamGrad.addColorStop(0.45, rgbaStr(PALETTE.sunAmber, a * 0.4));
      beamGrad.addColorStop(1, "rgba(255, 204, 112, 0)");

      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();

  const coreAlpha = smoothstep(0.05, 0.42, p);
  if (coreAlpha > 0.01) {
    const discR = sunRadius * 2.25;
    const coreGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, discR);
    coreGrad.addColorStop(0, rgbaStr(PALETTE.sunCoreWhite, coreAlpha));
    coreGrad.addColorStop(0.26, rgbaStr(PALETTE.sunCoreWhite, coreAlpha * 0.98));
    coreGrad.addColorStop(0.42, rgbaStr(PALETTE.sunCream, coreAlpha * 0.82));
    coreGrad.addColorStop(0.62, rgbaStr(PALETTE.sunAmber, coreAlpha * 0.42));
    coreGrad.addColorStop(0.84, rgbaStr(PALETTE.sunriseGold, coreAlpha * 0.14));
    coreGrad.addColorStop(1, "rgba(232, 184, 96, 0)");

    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, discR, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawValleyMist(
  ctx: CanvasRenderingContext2D,
  g: CachedSceneGeometry,
  topLayer: TerrainLayerCache,
  valleyLight: number,
  sunX: number,
  centerXFrac: number,
  widthFrac: number,
  strength: number,
) {
  const { width: w } = g;
  const cx = lerp(w * centerXFrac, sunX, 0.28);
  const cy = lerp(topLayer.minY, topLayer.maxY, 0.72);
  const rx = w * widthFrac;
  const mistColor = lerpRgb(PALETTE.sage, PALETTE.sunCream, valleyLight * 0.75);
  const alpha = lerp(0.06, 0.24, valleyLight) * strength;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, 0.17);
  const mistGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  mistGrad.addColorStop(0, rgbaStr(mistColor, alpha));
  mistGrad.addColorStop(0.48, rgbaStr(mistColor, alpha * 0.55));
  mistGrad.addColorStop(0.8, rgbaStr(mistColor, alpha * 0.16));
  mistGrad.addColorStop(1, "rgba(220, 228, 211, 0)");

  ctx.fillStyle = mistGrad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTerrainLayer(
  ctx: CanvasRenderingContext2D,
  g: CachedSceneGeometry,
  layer: TerrainLayerCache,
  texturePattern: CanvasPattern | null,
  firstLight: number,
  valleyLight: number,
  sunX: number,
  sunY: number,
) {
  const { width: w, height: h } = g;
  const layerLight = clamp01(
    (1 - layer.depth) * firstLight * 0.2 + valleyLight * (0.8 + layer.depth * 0.2),
  );

  const crestColor = lerpRgb(layer.dawnCrest, layer.sunriseCrest, layerLight);
  const baseColor = lerpRgb(layer.dawnBase, layer.sunriseBase, layerLight * 0.78);
  const midColor = lerpRgb(crestColor, baseColor, 0.52);

  const fillGrad = ctx.createLinearGradient(0, layer.minY, 0, h);
  fillGrad.addColorStop(0, rgbaStr(crestColor, 1));
  fillGrad.addColorStop(0.48, rgbaStr(midColor, 1));
  if (layer.hazeStrength > 0 && layerLight > 0.05) {
    const hazyBase = lerpRgb(baseColor, layer.hazeTint, layer.hazeStrength * layerLight);
    fillGrad.addColorStop(1, rgbaStr(hazyBase, 1));
  } else {
    fillGrad.addColorStop(1, rgbaStr(baseColor, 1));
  }

  ctx.fillStyle = fillGrad;
  ctx.fill(layer.path);

  ctx.save();
  ctx.clip(layer.path);

  if (layerLight > 0.02 && layer.sunlitStrength > 0) {
    const slopeRadius = w * (0.58 + (1 - layer.depth) * 0.22);
    const slopeGrad = ctx.createRadialGradient(
      sunX,
      layer.minY - 6,
      0,
      sunX,
      layer.minY - 6,
      slopeRadius,
    );
    const warmTint = lerpRgb(PALETTE.sunsetOrange, PALETTE.sunAmber, 0.55 + layer.depth * 0.35);
    const sAlpha = layerLight * layer.sunlitStrength * 0.42;
    slopeGrad.addColorStop(0, rgbaStr(PALETTE.sunCream, sAlpha * 0.9));
    slopeGrad.addColorStop(0.28, rgbaStr(warmTint, sAlpha * 0.65));
    slopeGrad.addColorStop(0.62, rgbaStr(PALETTE.sunriseGold, sAlpha * 0.22));
    slopeGrad.addColorStop(1, "rgba(232, 184, 96, 0)");

    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = slopeGrad;
    ctx.fill(layer.sunlitPath);
  }

  if (layerLight > 0.03) {
    const washRadius = w * 0.72;
    const washGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, washRadius);
    const wAlpha = layerLight * (0.22 - layer.depth * 0.08);
    washGrad.addColorStop(0, rgbaStr(PALETTE.sunAmber, wAlpha));
    washGrad.addColorStop(0.5, rgbaStr(PALETTE.sunriseGold, wAlpha * 0.4));
    washGrad.addColorStop(1, "rgba(232, 184, 96, 0)");

    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = washGrad;
    ctx.fillRect(0, layer.minY, w, h - layer.minY);
  }

  if (!g.lowPower && texturePattern && layer.textureAlpha > 0) {
    ctx.globalCompositeOperation = "soft-light";
    ctx.globalAlpha = layer.textureAlpha * (0.75 + valleyLight * 0.35);
    ctx.fillStyle = texturePattern;
    ctx.fillRect(0, layer.minY, w, h - layer.minY);
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

export function renderSunriseScene(
  ctx: CanvasRenderingContext2D,
  g: CachedSceneGeometry,
  rawProgress: number,
  patterns: PatternCache,
) {
  const p = clamp01(rawProgress);

  const firstLight = smoothstep(0.02, 0.28, p);
  const sunRise = smoothstep(0.12, 0.88, p);
  const skyWarmth = smoothstep(0.06, 0.82, p);
  const valleyLight = smoothstep(0.16, 0.9, p);
  const rayIntensity = smoothstep(0.26, 0.92, p);

  const sunX = g.sunX;
  const sunY = lerp(g.sunStartY, g.sunEndY, sunRise);

  if (g.textureCanvas && !patterns.texturePattern) {
    patterns.texturePattern = ctx.createPattern(g.textureCanvas, "repeat");
  }
  if (g.grainCanvas && !patterns.grainPattern) {
    patterns.grainPattern = ctx.createPattern(g.grainCanvas, "repeat");
  }

  ctx.save();
  ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);

  drawSky(ctx, g, p, firstLight, skyWarmth, sunX, sunY);
  drawSunAndRays(ctx, g, p, firstLight, sunRise, rayIntensity, sunX, sunY);

  for (let i = 0; i < g.layers.length; i++) {
    if (i === 2 && g.layers[1]) {
      drawValleyMist(ctx, g, g.layers[1], valleyLight, sunX, 0.56, 0.44, 0.85);
    } else if (i === 3 && g.layers[2]) {
      drawValleyMist(ctx, g, g.layers[2], valleyLight, sunX, 0.5, 0.48, 1.0);
    }
    drawTerrainLayer(
      ctx,
      g,
      g.layers[i],
      patterns.texturePattern,
      firstLight,
      valleyLight,
      sunX,
      sunY,
    );
  }

  if (rayIntensity > 0.02) {
    const spillR = g.sunRadius * 7.2 * g.preset.rayScale;
    const spillGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, spillR);
    spillGrad.addColorStop(
      0,
      rgbaStr(PALETTE.sunCream, rayIntensity * 0.1 * g.preset.atmosphereIntensity),
    );
    spillGrad.addColorStop(
      0.45,
      rgbaStr(PALETTE.sunAmber, rayIntensity * 0.055 * g.preset.atmosphereIntensity),
    );
    spillGrad.addColorStop(1, "rgba(255, 204, 112, 0)");

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = spillGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, spillR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const bottomBand = Math.max(96, g.height * 0.18);
  const legalScrim = ctx.createLinearGradient(0, g.height - bottomBand, 0, g.height);
  legalScrim.addColorStop(0, "rgba(14, 20, 14, 0)");
  legalScrim.addColorStop(0.55, "rgba(14, 20, 14, 0.44)");
  legalScrim.addColorStop(1, "rgba(12, 17, 12, 0.78)");
  ctx.fillStyle = legalScrim;
  ctx.fillRect(0, g.height - bottomBand, g.width, bottomBand);

  if (!g.lowPower && patterns.grainPattern) {
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = patterns.grainPattern;
    ctx.fillRect(0, 0, g.width, g.height);
    ctx.restore();
  }

  ctx.restore();
}
