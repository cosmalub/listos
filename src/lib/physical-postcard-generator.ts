import QRCode from 'qrcode';
import logoListosikUrl from '@/assets/logo-listosik.png';

/**
 * Physical Sound Postcard Generator (88x166mm folded format & A4 Die-Cut Print Sheets)
 *
 * Dimensions from physical template (in mm):
 * - Left panel: 88.5 mm
 * - Left spine (fold): 6 mm
 * - Center panel: 88 mm (with top & bottom flaps: 5 mm spine + 15 mm trapezoid flap)
 * - Right spine (fold): 5 mm
 * - Right panel: 87 mm
 * - Glue flap on right: 4 mm spine + 13 mm trapezoid flap
 * - Main panel height: 166 mm
 * - Total width: 88.5 + 6 + 88 + 5 + 87 + 4 + 13 = 291.5 mm (fits on A4 landscape 297 mm)
 * - Total height with flaps: 15 + 5 + 166 + 5 + 15 = 206 mm (fits on A4 landscape 210 mm)
 */

// 300 DPI scale: 3508 x 2480 px for 297 x 210 mm
export const A4_WIDTH_MM = 297;
export const A4_HEIGHT_MM = 210;
export const A4_WIDTH_PX = 3508;
export const A4_HEIGHT_PX = 2480;
export const PX_PER_MM = A4_WIDTH_PX / A4_WIDTH_MM; // ~11.8114478 px/mm

// Single panel high-res dimensions (88 x 166 mm at 300 DPI)
export const PANEL_WIDTH_PX = Math.round(88 * PX_PER_MM);   // 1039 px
export const PANEL_HEIGHT_PX = Math.round(166 * PX_PER_MM); // 1961 px

export function mmToPx(mm: number): number {
  return Math.round(mm * PX_PER_MM);
}

export function isLightHex(hex: string): boolean {
  const h = (hex || '#F3C68F').replace('#', '');
  if (h.length < 6) return true;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.5;
}

export function splitMessageToParagraphs(message: string): string[] {
  if (!message) return [];
  if (message.includes('\n\n')) {
    return message.split('\n\n').map(p => p.trim()).filter(p => p.length > 0);
  }
  const sentences = message.split(/(?<=[.!?])\s+/);
  if (sentences.length >= 2) {
    const firstParagraph = sentences.slice(0, 2).join(' ');
    const secondParagraph = sentences.slice(2).join(' ');
    if (secondParagraph.length > 0) {
      return [firstParagraph, secondParagraph];
    }
  }
  return [message];
}

function splitTo2Lines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) return [text.trim()];
  const mid = Math.ceil(words.length / 2);
  return [
    words.slice(0, mid).join(' '),
    words.slice(mid).join(' ')
  ].filter(l => l.length > 0);
}

async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!url.startsWith('blob:') && !url.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

/**
 * 1. Render Front Cover Panel (88 x 166 mm -> 1039 x 1961 px)
 */
export async function composePhysicalFrontPanel(opts: {
  imageUrl: string;
  caption: string;
  useFrame?: boolean;
  mode?: 'photo' | 'ai-generation';
  widthPx?: number;
  heightPx?: number;
}): Promise<HTMLCanvasElement> {
  const W = opts.widthPx || PANEL_WIDTH_PX;
  const H = opts.heightPx || PANEL_HEIGHT_PX;
  const useFrame = !!opts.useFrame;
  const mode = opts.mode || 'ai-generation';

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  if (opts.imageUrl) {
    const img = await loadImage(opts.imageUrl);
    const frameLeft = Math.round(W * 0.052);
    const frameTop = Math.round(H * 0.035);
    const frameW = Math.round(W * 0.90);
    const frameH = Math.round(H * 0.935);

    const photoX = useFrame ? frameLeft : 0;
    const photoY = useFrame ? frameTop : 0;
    const photoW = useFrame ? frameW : W;
    const photoH = useFrame ? frameH : H;

    const imgRatio = img.width / img.height;
    const photoRatio = photoW / photoH;
    let drawW: number, drawH: number, offX: number, offY: number;

    if (imgRatio > photoRatio) {
      drawH = photoH;
      drawW = img.width * (photoH / img.height);
      offX = photoX - (drawW - photoW) / 2;
      offY = photoY;
    } else {
      drawW = photoW;
      drawH = img.height * (photoW / img.width);
      offX = photoX;
      offY = photoY - (drawH - photoH) / 2;
    }

    if (useFrame) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(photoX, photoY, photoW, photoH);
      ctx.clip();
    }

    ctx.drawImage(img, offX, offY, drawW, drawH);

    if (useFrame) {
      ctx.restore();
    }

    // Caption overlay for photo mode
    const text = (opts.caption || '').trim().toUpperCase();
    if (text && mode === 'photo') {
      const margin = useFrame ? frameLeft : Math.round(W * 0.05);
      const bottomMargin = Math.round(H * 0.045);
      const padX = Math.round(W * 0.04);
      const padY = Math.round(H * 0.02);

      const lines = splitTo2Lines(text);
      const fontSize = Math.round(W * 0.055);
      const lineHeight = Math.round(fontSize * 1.18);
      ctx.font = `bold ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;

      const textHeight = lines.length * lineHeight;
      const rectW = useFrame ? frameW : (W - margin * 2);
      const rectH = textHeight + padY * 2;
      const rectX = margin;
      const rectY = (useFrame ? frameTop + frameH : H) - bottomMargin - rectH;

      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(rectX, rectY, rectW, rectH);

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const centerX = rectX + rectW / 2;
      let y = rectY + padY + lineHeight / 2;
      for (const line of lines) {
        ctx.fillText(line, centerX, y);
        y += lineHeight;
      }
    }

    if (useFrame) {
      try {
        const frameImg = await loadImage('/frames/elegant-frame.png');
        ctx.drawImage(frameImg, 0, 0, W, H);
      } catch (e) {
        console.warn('Frame image failed to load:', e);
      }
    }
  }

  return canvas;
}

/**
 * 2. Render Inside Left Panel (88.5 x 166 mm): Matching solid background + Personal Message centered
 */
export async function composePhysicalInsideLeftPanel(opts: {
  color: string;
  message: string;
  widthPx?: number;
  heightPx?: number;
}): Promise<HTMLCanvasElement> {
  const W = opts.widthPx || PANEL_WIDTH_PX;
  const H = opts.heightPx || PANEL_HEIGHT_PX;
  const bgColor = opts.color || '#E8B878';
  const isLight = isLightHex(bgColor);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, W, H);

  const textColor = isLight ? '#181818' : '#FFFFFF';
  const paragraphs = splitMessageToParagraphs((opts.message || '').trim());

  const maxTextWidth = Math.round(W * 0.74);
  const initialFont = Math.round(W * 0.044); // ~46px at 1039w
  const minFont = Math.round(W * 0.028);
  const paragraphGap = Math.round(H * 0.024);

  try {
    await document.fonts.load(`bold ${initialFont}px "Bebas Neue Cyrillic"`);
  } catch {
    // Fallback
  }

  const setFont = (size: number) => {
    ctx.font = `bold ${size}px "Bebas Neue Cyrillic", "Bebas Neue", Inter, sans-serif`;
  };

  const wrapParagraph = (text: string, fontSize: number): string[] => {
    setFont(fontSize);
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width <= maxTextWidth) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  };

  const availableHeight = Math.round(H * 0.72);
  let fontSize = initialFont;
  let allParagraphLines: string[][] = [];
  let lineHeight = 0;

  while (fontSize >= minFont) {
    lineHeight = Math.round(fontSize * 1.35);
    allParagraphLines = paragraphs.map(p => wrapParagraph(p.toUpperCase(), fontSize));
    const totalLines = allParagraphLines.reduce((sum, l) => sum + l.length, 0);
    const totalH = totalLines * lineHeight + Math.max(0, allParagraphLines.length - 1) * paragraphGap;
    if (totalH <= availableHeight) break;
    fontSize -= 2;
  }

  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(fontSize);

  const totalLines = allParagraphLines.reduce((sum, l) => sum + l.length, 0);
  const totalH = totalLines * lineHeight + Math.max(0, allParagraphLines.length - 1) * paragraphGap;

  let y = (H - totalH) / 2 + lineHeight / 2;
  const centerX = W / 2;

  for (let pIdx = 0; pIdx < allParagraphLines.length; pIdx++) {
    for (const line of allParagraphLines[pIdx]) {
      ctx.fillText(line, centerX, y);
      y += lineHeight;
    }
    if (pIdx < allParagraphLines.length - 1) {
      y += paragraphGap;
    }
  }

  return canvas;
}

/**
 * 3. Render Inside Right Panel (87 x 166 mm, front wall of sound-module pocket):
 *    Matching solid background + musical motif + centered under-paper tactile Play button
 */
export async function composePhysicalInsideRightPanel(opts: {
  color: string;
  widthPx?: number;
  heightPx?: number;
}): Promise<HTMLCanvasElement> {
  const W = opts.widthPx || PANEL_WIDTH_PX;
  const H = opts.heightPx || PANEL_HEIGHT_PX;
  const bgColor = opts.color || '#E8B878';
  const isLight = isLightHex(bgColor);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Background fill
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, W, H);

  // Soft warm radial glow in the center
  const centerX = W * 0.5;
  const centerY = H * 0.5;
  const glow = ctx.createRadialGradient(centerX, centerY, W * 0.05, centerX, centerY, W * 0.52);
  if (isLight) {
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
    glow.addColorStop(0.6, 'rgba(255, 255, 255, 0.18)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  } else {
    glow.addColorStop(0, 'rgba(255, 230, 180, 0.32)');
    glow.addColorStop(0.6, 'rgba(255, 230, 180, 0.10)');
    glow.addColorStop(1, 'rgba(255, 230, 180, 0)');
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const strokeColor = isLight ? 'rgba(120, 75, 30, 0.34)' : 'rgba(255, 240, 210, 0.42)';
  const accentColor = isLight ? 'rgba(90, 50, 15, 0.72)' : 'rgba(255, 245, 225, 0.85)';

  // Draw flowing musical staff curves
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(2, Math.round(W * 0.0025));

  for (let i = -2; i <= 2; i++) {
    const offset = i * (W * 0.022);
    ctx.beginPath();
    ctx.moveTo(W * 0.18 + offset, H * 0.86);
    ctx.bezierCurveTo(
      W * 0.88 + offset, H * 0.66,
      W * 0.12 + offset, H * 0.34,
      W * 0.78 + offset, H * 0.14
    );
    ctx.stroke();
  }

  // Draw decorative musical notes placed cleanly away from the center button & caption
  const notes = [
    { x: 0.30, y: 0.21, symbol: '♪', size: 0.065, rot: -0.2 },
    { x: 0.70, y: 0.18, symbol: '♫', size: 0.055, rot: 0.15 },
    { x: 0.22, y: 0.34, symbol: '♬', size: 0.048, rot: -0.1 },
    { x: 0.78, y: 0.35, symbol: '♪', size: 0.055, rot: 0.22 },
    { x: 0.26, y: 0.74, symbol: '♫', size: 0.055, rot: -0.15 },
    { x: 0.70, y: 0.78, symbol: '♪', size: 0.065, rot: 0.12 },
  ];

  ctx.fillStyle = accentColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const n of notes) {
    ctx.save();
    ctx.translate(W * n.x, H * n.y);
    ctx.rotate(n.rot);
    ctx.font = `${Math.round(W * n.size)}px Georgia, serif`;
    ctx.fillText(n.symbol, 0, 0);
    ctx.restore();
  }

  // Subtle decorative dots (bokeh) outside the center button zone
  const dots = [
    { x: 0.48, y: 0.16, r: 0.008 },
    { x: 0.58, y: 0.28, r: 0.011 },
    { x: 0.38, y: 0.30, r: 0.007 },
    { x: 0.64, y: 0.70, r: 0.010 },
    { x: 0.36, y: 0.82, r: 0.009 },
    { x: 0.52, y: 0.85, r: 0.011 },
  ];
  ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 240, 200, 0.55)';
  for (const d of dots) {
    ctx.beginPath();
    ctx.arc(W * d.x, H * d.y, W * d.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // =========================================================================
  // CENTERED UNDER-PAPER PUSH BUTTON TARGET (aligned 1:1 with 12x12mm switch)
  // Exact physical center: (W/2, H/2) = (43.5mm, 83mm) on 87x166mm panel
  // =========================================================================
  const outerR = Math.round(W * (15 / 87)); // Ø 30mm outer circle
  const innerR = Math.round(W * (11 / 87)); // Ø 22mm inner dashed tactile ring

  // Soft circular halo behind the button so staff curves cleanly recede (same RGB -> 0 alpha, no dark ring!)
  const bgHex = bgColor.replace('#', '');
  const bgR = bgHex.length >= 6 ? parseInt(bgHex.slice(0, 2), 16) : 232;
  const bgG = bgHex.length >= 6 ? parseInt(bgHex.slice(2, 4), 16) : 184;
  const bgB = bgHex.length >= 6 ? parseInt(bgHex.slice(4, 6), 16) : 120;
  const haloGrad = ctx.createRadialGradient(centerX, centerY, outerR * 0.7, centerX, centerY, outerR * 1.45);
  haloGrad.addColorStop(0, `rgba(${bgR}, ${bgG}, ${bgB}, 0.85)`);
  haloGrad.addColorStop(1, `rgba(${bgR}, ${bgG}, ${bgB}, 0)`);
  ctx.save();
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(centerX, centerY, outerR * 1.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer translucent button disc + subtle border
  ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.58)' : 'rgba(255, 255, 255, 0.14)';
  ctx.strokeStyle = isLight ? 'rgba(90, 50, 15, 0.45)' : 'rgba(255, 245, 225, 0.58)';
  ctx.lineWidth = Math.max(3, Math.round(W * 0.0045));
  ctx.beginPath();
  ctx.arc(centerX, centerY, outerR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner dashed tactile ring framing the hidden 12x12mm switch underneath
  ctx.save();
  ctx.strokeStyle = isLight ? 'rgba(90, 50, 15, 0.42)' : 'rgba(255, 245, 225, 0.52)';
  ctx.lineWidth = Math.max(2, Math.round(W * 0.003));
  ctx.setLineDash([Math.round(W * 0.012), Math.round(W * 0.009)]);
  ctx.beginPath();
  ctx.arc(centerX, centerY, innerR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Crisp Play triangle icon (optically centered)
  const triH = Math.round(W * 0.105); // ~9.1mm tall
  const triW = Math.round(triH * 0.86);
  const optShiftX = Math.round(triW * 0.12);
  const triLeftX = centerX - triW / 2 + optShiftX;
  const triRightX = centerX + triW / 2 + optShiftX;

  ctx.save();
  ctx.fillStyle = isLight ? '#5A320F' : '#FFF5E1';
  ctx.strokeStyle = isLight ? '#5A320F' : '#FFF5E1';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, Math.round(W * 0.008));
  ctx.beginPath();
  ctx.moveTo(triLeftX, centerY - triH / 2);
  ctx.lineTo(triRightX, centerY);
  ctx.lineTo(triLeftX, centerY + triH / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Subtle uppercase instruction label beneath the button circle
  const labelFontSize = Math.round(W * 0.036); // ~3.1mm tall
  const labelY = centerY + outerR + Math.round(W * 0.085);
  ctx.fillStyle = isLight ? 'rgba(65, 36, 12, 0.86)' : 'rgba(255, 245, 225, 0.92)';
  ctx.font = `700 ${labelFontSize}px Inter, system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('НАТИСНИ, ЩОБ ПОЧУТИ', centerX, labelY);

  ctx.restore();
  return canvas;
}

/**
 * 4. Render Back Cover Panel (88 x 166 mm):
 *    Boutique minimalist back cover with delicate inner frame, centered Lystosyk logo & clean footer (no barcode)
 */
export async function composePhysicalBackPanel(opts: {
  color: string;
  brandText?: string;
  widthPx?: number;
  heightPx?: number;
}): Promise<HTMLCanvasElement> {
  const W = opts.widthPx || PANEL_WIDTH_PX;
  const H = opts.heightPx || PANEL_HEIGHT_PX;
  const bgColor = opts.color || '#E8B878';
  const isLight = isLightHex(bgColor);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Solid matching background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, W, H);

  // Subtle warm radial glow in the center
  const centerX = W * 0.5;
  const logoCenterY = H * 0.45;
  const glow = ctx.createRadialGradient(centerX, logoCenterY, W * 0.04, centerX, logoCenterY, W * 0.55);
  if (isLight) {
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.48)');
    glow.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  } else {
    glow.addColorStop(0, 'rgba(255, 240, 225, 0.24)');
    glow.addColorStop(0.65, 'rgba(255, 240, 225, 0.08)');
    glow.addColorStop(1, 'rgba(255, 240, 225, 0)');
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const inkColor = isLight ? 'rgba(82, 42, 54, 0.80)' : 'rgba(255, 240, 232, 0.88)';
  const inkSubtle = isLight ? 'rgba(82, 42, 54, 0.62)' : 'rgba(255, 240, 232, 0.72)';
  const frameColor = isLight ? 'rgba(82, 42, 54, 0.28)' : 'rgba(255, 240, 232, 0.30)';

  // Delicate inner boutique frame (~5.3mm inset)
  const inset = Math.round(W * 0.06);
  const frameRadius = Math.round(W * 0.036);
  ctx.save();
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = Math.max(2, Math.round(W * 0.0025));
  ctx.beginPath();
  ctx.roundRect(inset, inset, W - inset * 2, H - inset * 2, frameRadius);
  ctx.stroke();

  // Official Lystosyk logo centered on back cover
  let logoBottomY = logoCenterY;
  try {
    const logoImg = await loadImage(logoListosikUrl);
    const targetLogoW = Math.round(W * 0.62); // ~54mm wide on 88mm cover
    const targetLogoH = Math.round(targetLogoW * (logoImg.height / logoImg.width));
    const logoX = Math.round(centerX - targetLogoW / 2);
    const logoY = Math.round(logoCenterY - targetLogoH / 2);
    ctx.drawImage(logoImg, logoX, logoY, targetLogoW, targetLogoH);
    logoBottomY = logoY + targetLogoH;
  } catch (e) {
    console.warn('Lystosyk logo failed to load for back cover:', e);
    ctx.fillStyle = inkColor;
    ctx.font = `700 ${Math.round(W * 0.08)}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Листосик', centerX, logoCenterY);
    logoBottomY = logoCenterY + Math.round(W * 0.06);
  }

  // Subtle horizontal divider below logo
  const dividerW = Math.round(W * 0.22);
  const dividerY = logoBottomY + Math.round(H * 0.028);
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = Math.max(2, Math.round(W * 0.0022));
  ctx.beginPath();
  ctx.moveTo(centerX - dividerW / 2, dividerY);
  ctx.lineTo(centerX + dividerW / 2, dividerY);
  ctx.stroke();

  // Clean subtitle below divider
  ctx.fillStyle = inkSubtle;
  ctx.font = `600 ${Math.round(W * 0.025)}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('МУЗИЧНА ЛИСТІВКА З ВЛАСНОЮ ПІСНЕЮ', centerX, dividerY + Math.round(H * 0.020));

  // Minimalist boutique footer near bottom inside frame
  const footerBaseY = H - inset - Math.round(H * 0.068);
  ctx.fillStyle = inkColor;
  ctx.font = `700 ${Math.round(W * 0.030)}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(opts.brandText || 'LYSTOSYK.COM', centerX, footerBaseY);

  ctx.fillStyle = inkSubtle;
  ctx.font = `500 ${Math.round(W * 0.021)}px Inter, system-ui, sans-serif`;
  ctx.fillText("СТВОРЕНО З ЛЮБОВ'Ю", centerX, footerBaseY + Math.round(H * 0.023));

  ctx.restore();
  return canvas;
}

/**
 * Helper to convert a canvas to PNG data URL
 */
export function canvasToDataUrl(canvas: HTMLCanvasElement): string {
  return canvas.toDataURL('image/png');
}

/**
 * 5. Compose A4 Die-Cut Print Sheets (Side 1: Outer Sheet & Side 2: Inner Sheet)
 *
 * Exact blueprint geometry (centered on 297 x 210 mm A4 Landscape):
 * Total template width = 88.5 + 6 + 88 + 5 + 87 + 4 + 13 = 291.5 mm
 * Left margin on A4 = (297 - 291.5) / 2 = 2.75 mm
 * Total template height (with top & bottom flaps) = 15 + 5 + 166 + 5 + 15 = 206 mm
 * Top margin on A4 = (210 - 206) / 2 = 2.0 mm
 * Main body Y range = [2 + 20, 2 + 20 + 166] = [22 mm, 188 mm]
 *
 * SIDE 2 (Inner side — matches the user's photo orientation):
 * - Left [88.5 mm]: Inside Left panel (Personal Message centered on matching background)
 * - Spine [6 mm]: Colored fold spine
 * - Center [88 mm] + Spine [5 mm] + Right [87 mm] + Glue flap [4 + 13 mm]:
 *   Inside of sound-module pocket (light guide marks + exact 12x12mm button gluing target)
 *
 * SIDE 1 (Outer side — horizontally mirrored so double-sided A4 printing registers 1:1):
 * - Left glue flap [13 + 4 mm]: White glue tab + 4mm colored spine
 * - Left-most panel [87 mm]: Inside Right panel (Musical motif + Centered under-paper Play button — folds inward over pocket!)
 * - Spine [5 mm]: Colored fold spine
 * - Center panel [88 mm] (with top & bottom 5+15mm flaps): Back Cover (branding + barcode)
 * - Spine [6 mm]: Colored fold spine
 * - Right-most panel [88.5 mm]: Front Cover (Illustration + Caption)
 */
export async function composePhysicalA4PrintSheets(opts: {
  frontImageUrl: string;
  caption: string;
  useFrame?: boolean;
  mode?: 'photo' | 'ai-generation';
  color: string;
  personalMessage: string;
}): Promise<{
  a4OuterSideBase64: string;
  a4InnerSideBase64: string;
  a4PrintPdfBase64: string;
  frontPreviewBase64: string;
  insideSpreadPreviewBase64: string;
  backPreviewBase64: string;
}> {
  const bgColor = opts.color || '#E8B878';

  // Render individual high-res panels first
  const w88_5 = mmToPx(88.5);
  const w88 = mmToPx(88);
  const w87 = mmToPx(87);
  const h166 = mmToPx(166);

  const [frontCanvas, insideLeftCanvas, insideRightCanvas, backCanvas] = await Promise.all([
    composePhysicalFrontPanel({
      imageUrl: opts.frontImageUrl,
      caption: opts.caption,
      useFrame: opts.useFrame,
      mode: opts.mode,
      widthPx: w88_5,
      heightPx: h166,
    }),
    composePhysicalInsideLeftPanel({
      color: bgColor,
      message: opts.personalMessage,
      widthPx: w88_5,
      heightPx: h166,
    }),
    composePhysicalInsideRightPanel({
      color: bgColor,
      widthPx: w87,
      heightPx: h166,
    }),
    composePhysicalBackPanel({
      color: bgColor,
      widthPx: w88,
      heightPx: h166,
    }),
  ]);

  // Also create a combined Inside Spread preview (Left + Right side-by-side) for OrderSuccess
  const spreadCanvas = document.createElement('canvas');
  spreadCanvas.width = w88_5 + w87;
  spreadCanvas.height = h166;
  const sCtx = spreadCanvas.getContext('2d')!;
  sCtx.drawImage(insideLeftCanvas, 0, 0);
  sCtx.drawImage(insideRightCanvas, w88_5, 0);
  // Center fold shadow line
  sCtx.strokeStyle = 'rgba(0,0,0,0.18)';
  sCtx.lineWidth = 4;
  sCtx.beginPath();
  sCtx.moveTo(w88_5, 0);
  sCtx.lineTo(w88_5, h166);
  sCtx.stroke();

  // =========================================================================
  // SHEET 1: OUTER SIDE (Лист 1 — Зовнішня сторона розгортки, 297x210 мм)
  // Mirrored horizontally relative to the photo so duplex printing aligns!
  // Left-to-right on Outer Sheet:
  // [Margin 2.75] [Flap 13] [Spine 4] [Panel 87 (Inside Right)] [Spine 5] [Panel 88 (Back Cover + Top/Bottom flaps)] [Spine 6] [Panel 88.5 (Front Cover)] [Margin 2.75]
  // =========================================================================
  const outerCanvas = document.createElement('canvas');
  outerCanvas.width = A4_WIDTH_PX;
  outerCanvas.height = A4_HEIGHT_PX;
  const oCtx = outerCanvas.getContext('2d')!;

  oCtx.fillStyle = '#FFFFFF';
  oCtx.fillRect(0, 0, A4_WIDTH_PX, A4_HEIGHT_PX);

  const marginX = mmToPx(2.75);
  const topFlapY = mmToPx(2.0);
  const topSpineY = mmToPx(2.0 + 15);
  const bodyY = mmToPx(2.0 + 15 + 5); // 22 mm
  const bodyBottomY = bodyY + h166;   // 188 mm
  const botSpineBottomY = bodyBottomY + mmToPx(5); // 193 mm
  const botFlapBottomY = botSpineBottomY + mmToPx(15); // 208 mm

  const xFlap13 = marginX;
  const xSpine4 = xFlap13 + mmToPx(13);
  const xPanel87 = xSpine4 + mmToPx(4);
  const xSpine5 = xPanel87 + w87;
  const xPanel88 = xSpine5 + mmToPx(5);
  const xSpine6 = xPanel88 + w88;
  const xPanel88_5 = xSpine6 + mmToPx(6);
  const xRightEdge = xPanel88_5 + w88_5;

  // Fill background color on all spines and flaps so folds have zero white edges
  oCtx.fillStyle = bgColor;
  // 4mm right-flap spine + 87mm panel + 5mm spine + 88mm panel + 6mm spine
  oCtx.fillRect(xSpine4, bodyY, xPanel88_5 - xSpine4, h166);
  // Top and bottom 5mm spines + part of 15mm flaps on center 88mm section
  oCtx.fillRect(xPanel88, topFlapY, w88, mmToPx(20));
  oCtx.fillRect(xPanel88, bodyBottomY, w88, mmToPx(20));
  // Slight 2mm bleed on glue flap
  oCtx.fillRect(xSpine4 - mmToPx(2), bodyY, mmToPx(2), h166);

  // Draw the 3 main panels on Outer Sheet
  oCtx.drawImage(insideRightCanvas, xPanel87, bodyY, w87, h166);
  oCtx.drawImage(backCanvas, xPanel88, bodyY, w88, h166);
  oCtx.drawImage(frontCanvas, xPanel88_5, bodyY, w88_5, h166);

  // Draw Die-Cut (solid) and Crease/Fold (dashed) lines for Outer Sheet
  drawDieCutAndFoldLines(oCtx, {
    orientation: 'outer',
    xStart: marginX,
    bodyY,
    bodyH: h166,
  });

  // =========================================================================
  // SHEET 2: INNER SIDE (Лист 2 — Внутрішня сторона розгортки, як на фото)
  // Left-to-right on Inner Sheet:
  // [Margin 2.75] [Panel 88.5 (Inside Left)] [Spine 6] [Panel 88 (Center pocket base)] [Spine 5] [Panel 87] [Spine 4] [Flap 13] [Margin 2.75]
  // =========================================================================
  const innerCanvas = document.createElement('canvas');
  innerCanvas.width = A4_WIDTH_PX;
  innerCanvas.height = A4_HEIGHT_PX;
  const iCtx = innerCanvas.getContext('2d')!;

  iCtx.fillStyle = '#FFFFFF';
  iCtx.fillRect(0, 0, A4_WIDTH_PX, A4_HEIGHT_PX);

  const ixPanel88_5 = marginX;
  const ixSpine6 = ixPanel88_5 + w88_5;
  const ixPanel88 = ixSpine6 + mmToPx(6);
  const ixSpine5 = ixPanel88 + w88;
  const ixPanel87 = ixSpine5 + mmToPx(5);
  const ixSpine4 = ixPanel87 + w87;

  // Fill 6mm spine and bleed into center panel with background color
  iCtx.fillStyle = bgColor;
  iCtx.fillRect(ixPanel88_5, bodyY, w88_5 + mmToPx(6) + mmToPx(3), h166);

  // Draw Inside Left panel on the 88.5mm section
  iCtx.drawImage(insideLeftCanvas, ixPanel88_5, bodyY, w88_5, h166);

  // Helpful subtle assembly annotations inside the pocket (will be hidden when glued)
  iCtx.save();
  iCtx.fillStyle = '#9CA3AF';
  iCtx.font = `${mmToPx(3.0)}px Inter, sans-serif`;
  iCtx.textAlign = 'center';
  iCtx.textBaseline = 'middle';
  iCtx.fillText('ВНУТРІШНЯ ЧАСТИНА КИШЕНІ ПІД ЗВУКОВИЙ МОДУЛЬ (88 мм)', ixPanel88 + w88 / 2, bodyY + h166 / 2 - mmToPx(4));
  iCtx.fillText('(Склеюється всередину з правою панеллю 87 мм)', ixPanel88 + w88 / 2, bodyY + h166 / 2 + mmToPx(4));

  // Exact mirrored mounting target for the 12x12mm physical tactile push button
  // Center is (43.5mm, 83mm) on the 87x166mm panel — aligns 1:1 with the Play button on Side 1!
  const btnCenterX = ixPanel87 + w87 / 2;
  const btnCenterY = bodyY + h166 / 2;
  const playCircleR = mmToPx(15); // Ø 30mm projection of printed Play circle on opposite face
  const switchSize = mmToPx(12);  // 12x12mm tactile button housing
  const plungerR = mmToPx(3.75);  // Ø 7.5mm round plunger center

  // Faint dashed outline showing where the Ø 30mm printed Play circle sits on the front face
  iCtx.strokeStyle = 'rgba(156, 163, 175, 0.7)';
  iCtx.lineWidth = 2;
  iCtx.setLineDash([8, 6]);
  iCtx.beginPath();
  iCtx.arc(btnCenterX, btnCenterY, playCircleR, 0, Math.PI * 2);
  iCtx.stroke();

  // Crisp 12x12mm red placement square for the tactile switch body
  iCtx.setLineDash([]);
  iCtx.strokeStyle = '#DC2626';
  iCtx.lineWidth = 3;
  iCtx.strokeRect(
    btnCenterX - switchSize / 2,
    btnCenterY - switchSize / 2,
    switchSize,
    switchSize
  );

  // Center plunger circle (Ø 7.5mm) + crosshair
  iCtx.strokeStyle = 'rgba(220, 38, 38, 0.7)';
  iCtx.lineWidth = 2;
  iCtx.beginPath();
  iCtx.arc(btnCenterX, btnCenterY, plungerR, 0, Math.PI * 2);
  iCtx.stroke();

  const crossArm = mmToPx(9);
  iCtx.beginPath();
  iCtx.moveTo(btnCenterX - crossArm, btnCenterY);
  iCtx.lineTo(btnCenterX + crossArm, btnCenterY);
  iCtx.moveTo(btnCenterX, btnCenterY - crossArm);
  iCtx.lineTo(btnCenterX, btnCenterY + crossArm);
  iCtx.stroke();

  // Assembly instructions above and below the button target
  iCtx.fillStyle = '#6B7280';
  iCtx.font = `600 ${mmToPx(2.8)}px Inter, sans-serif`;
  iCtx.fillText('ЗВОРОТ ПРАВОЇ ПАНЕЛІ (87 мм — всередині кишені)', btnCenterX, btnCenterY - playCircleR - mmToPx(8));

  iCtx.fillStyle = '#DC2626';
  iCtx.font = `700 ${mmToPx(3.0)}px Inter, sans-serif`;
  iCtx.fillText('КЛЕЇТИ КНОПКУ 12×12 мм СЮДИ (ПІД ПАПІР)', btnCenterX, btnCenterY + playCircleR + mmToPx(7));

  iCtx.fillStyle = '#6B7280';
  iCtx.font = `${mmToPx(2.5)}px Inter, sans-serif`;
  iCtx.fillText('Центр: 43.5 × 83 мм (співпадає 1:1 з ▶ на лицьовій)', btnCenterX, btnCenterY + playCircleR + mmToPx(12));
  iCtx.restore();

  // Draw Die-Cut (solid) and Crease/Fold (dashed) lines for Inner Sheet
  drawDieCutAndFoldLines(iCtx, {
    orientation: 'inner',
    xStart: marginX,
    bodyY,
    bodyH: h166,
  });

  // Suppress unused variable warnings
  void topSpineY;
  void botFlapBottomY;
  void xRightEdge;
  void ixSpine4;

  const a4PrintPdfBase64 = buildTwoPageA4PdfBase64(outerCanvas, innerCanvas);

  return {
    a4OuterSideBase64: canvasToDataUrl(outerCanvas),
    a4InnerSideBase64: canvasToDataUrl(innerCanvas),
    a4PrintPdfBase64,
    frontPreviewBase64: canvasToDataUrl(frontCanvas),
    insideSpreadPreviewBase64: canvasToDataUrl(spreadCanvas),
    backPreviewBase64: canvasToDataUrl(backCanvas),
  };
}

/**
 * Builds a genuine 2-page 297×210 mm (A4 Landscape, 300 DPI) PDF 1.4 document
 * from the Outer (Page 1) and Inner (Page 2) A4 canvases with zero external dependencies.
 */
export function buildTwoPageA4PdfBase64(
  page1Canvas: HTMLCanvasElement,
  page2Canvas: HTMLCanvasElement
): string {
  const dataUrlToBytes = (dataUrl: string): Uint8Array => {
    const base64 = dataUrl.split(',')[1];
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  };

  const jpeg1 = dataUrlToBytes(page1Canvas.toDataURL('image/jpeg', 0.96));
  const jpeg2 = dataUrlToBytes(page2Canvas.toDataURL('image/jpeg', 0.96));

  // Exact A4 Landscape dimensions in PDF points (1 mm = 72 / 25.4 pt)
  const pageW = '841.89'; // 297.00 mm
  const pageH = '595.28'; // 210.00 mm

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let offset = 0;

  const pushStr = (s: string) => {
    const b = encoder.encode(s);
    chunks.push(b);
    offset += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    offset += b.length;
  };

  const offsets: number[] = [0]; // index 0 unused (free object 0)

  // PDF header + standard 4-byte binary marker
  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  const beginObj = (id: number) => {
    offsets[id] = offset;
    pushStr(`${id} 0 obj\n`);
  };
  const endObj = () => pushStr('\nendobj\n');

  // 1: Catalog
  beginObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  // 2: Pages
  beginObj(2);
  pushStr(`<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>`);
  endObj();

  // Page 1 (Outer Side) -> Obj 3 (Page), Obj 4 (Image XObject), Obj 5 (Content Stream)
  beginObj(3);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
    `/Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>`
  );
  endObj();

  beginObj(4);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${page1Canvas.width} /Height ${page1Canvas.height} ` +
    `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg1.length} >>\nstream\n`
  );
  pushBytes(jpeg1);
  pushStr('\nendstream');
  endObj();

  const stream1 = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im1 Do Q`;
  beginObj(5);
  pushStr(`<< /Length ${stream1.length} >>\nstream\n${stream1}\nendstream`);
  endObj();

  // Page 2 (Inner Side) -> Obj 6 (Page), Obj 7 (Image XObject), Obj 8 (Content Stream)
  beginObj(6);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
    `/Resources << /XObject << /Im2 7 0 R >> >> /Contents 8 0 R >>`
  );
  endObj();

  beginObj(7);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${page2Canvas.width} /Height ${page2Canvas.height} ` +
    `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg2.length} >>\nstream\n`
  );
  pushBytes(jpeg2);
  pushStr('\nendstream');
  endObj();

  const stream2 = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im2 Do Q`;
  beginObj(8);
  pushStr(`<< /Length ${stream2.length} >>\nstream\n${stream2}\nendstream`);
  endObj();

  // Cross-reference table
  const xrefOffset = offset;
  const totalObjs = 9;
  pushStr(`xref\n0 ${totalObjs}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < totalObjs; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  // Concatenate into single Uint8Array and base64-encode safely in chunks
  const full = new Uint8Array(offset);
  let pos = 0;
  for (const c of chunks) {
    full.set(c, pos);
    pos += c.length;
  }

  let binary = '';
  const CHUNK = 0x8000;
  for (let i = 0; i < full.length; i += CHUNK) {
    binary += String.fromCharCode(...full.subarray(i, i + CHUNK));
  }
  return `data:application/pdf;base64,${btoa(binary)}`;
}

/**
 * Draws exact cut lines (solid) and fold/crease lines (dashed) according to the user's blueprint photo
 */
function drawDieCutAndFoldLines(
  ctx: CanvasRenderingContext2D,
  opts: {
    orientation: 'outer' | 'inner';
    xStart: number;
    bodyY: number;
    bodyH: number;
  }
) {
  const { orientation, xStart, bodyY, bodyH } = opts;
  const bodyBottom = bodyY + bodyH;
  const taper = mmToPx(4); // angled corner taper for glue flaps

  let x0: number, x1: number, x2: number, x3: number, x4: number, x5: number, x6: number, x7: number;
  let centerPanelLeft: number, centerPanelRight: number;
  let glueFlapOuterX: number, glueFlapSpineX: number;

  if (orientation === 'inner') {
    // Left to right: 88.5 | 6 | 88 | 5 | 87 | 4 | 13
    x0 = xStart;
    x1 = x0 + mmToPx(88.5);
    x2 = x1 + mmToPx(6);
    x3 = x2 + mmToPx(88);
    x4 = x3 + mmToPx(5);
    x5 = x4 + mmToPx(87);
    x6 = x5 + mmToPx(4);
    x7 = x6 + mmToPx(13);
    centerPanelLeft = x2;
    centerPanelRight = x3;
    glueFlapSpineX = x6;
    glueFlapOuterX = x7;
  } else {
    // Mirrored: 13 | 4 | 87 | 5 | 88 | 6 | 88.5
    x0 = xStart;
    x1 = x0 + mmToPx(13);
    x2 = x1 + mmToPx(4);
    x3 = x2 + mmToPx(87);
    x4 = x3 + mmToPx(5);
    x5 = x4 + mmToPx(88);
    x6 = x5 + mmToPx(6);
    x7 = x6 + mmToPx(88.5);
    centerPanelLeft = x4;
    centerPanelRight = x5;
    glueFlapOuterX = x0;
    glueFlapSpineX = x1;
  }

  const topSpineY = bodyY - mmToPx(5);
  const topFlapY = topSpineY - mmToPx(15);
  const botSpineY = bodyBottom + mmToPx(5);
  const botFlapY = botSpineY + mmToPx(15);

  ctx.save();

  // 1. FOLD / CREASE LINES
  const verticalFolds = [x1, x2, x3, x4, x5, x6];
  if (orientation === 'inner') {
    // Full dashed crease lines on hidden inner pocket side for easy scoring & folding
    ctx.strokeStyle = 'rgba(80, 80, 80, 0.72)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 10]);

    for (const fx of verticalFolds) {
      ctx.beginPath();
      ctx.moveTo(fx, bodyY);
      ctx.lineTo(fx, bodyBottom);
      ctx.stroke();
    }

    for (const fy of [bodyY, topSpineY, bodyBottom, botSpineY]) {
      ctx.beginPath();
      ctx.moveTo(centerPanelLeft, fy);
      ctx.lineTo(centerPanelRight, fy);
      ctx.stroke();
    }
  } else {
    // On visible outer side: draw crisp external tick marks in white waste margin so finished colored spines stay 100% clean!
    const tickLen = mmToPx(5);
    ctx.strokeStyle = 'rgba(60, 60, 60, 0.75)';
    ctx.lineWidth = 2;
    ctx.setLineDash([]);

    for (const fx of verticalFolds) {
      // Skip ticks that would cross inside the top/bottom flaps
      const insideCenterFlap = fx >= centerPanelLeft && fx <= centerPanelRight;
      if (!insideCenterFlap) {
        ctx.beginPath();
        ctx.moveTo(fx, bodyY - tickLen);
        ctx.lineTo(fx, bodyY - mmToPx(0.8));
        ctx.moveTo(fx, bodyBottom + mmToPx(0.8));
        ctx.lineTo(fx, bodyBottom + tickLen);
        ctx.stroke();
      }
    }

    // External horizontal ticks beside the top/bottom 5mm spine folds
    for (const fy of [topSpineY, botSpineY]) {
      ctx.beginPath();
      ctx.moveTo(centerPanelLeft - tickLen, fy);
      ctx.lineTo(centerPanelLeft - mmToPx(0.8), fy);
      ctx.moveTo(centerPanelRight + mmToPx(0.8), fy);
      ctx.lineTo(centerPanelRight + tickLen, fy);
      ctx.stroke();
    }
  }

  // 2. OUTER CUT CONTOUR (Solid crisp line)
  ctx.setLineDash([]);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.5;

  // Top & Bottom edges of main panels (excluding center panel which extends into flaps)
  if (orientation === 'inner') {
    // Left part (88.5 + 6)
    ctx.beginPath();
    ctx.moveTo(x0, bodyBottom);
    ctx.lineTo(x0, bodyY);
    ctx.lineTo(x2, bodyY);
    ctx.moveTo(x0, bodyBottom);
    ctx.lineTo(x2, bodyBottom);
    ctx.stroke();

    // Right part (5 + 87 + 4) + 13mm tapered glue flap
    ctx.beginPath();
    ctx.moveTo(x3, bodyY);
    ctx.lineTo(x6, bodyY);
    ctx.lineTo(glueFlapOuterX, bodyY + taper);
    ctx.lineTo(glueFlapOuterX, bodyBottom - taper);
    ctx.lineTo(x6, bodyBottom);
    ctx.lineTo(x3, bodyBottom);
    ctx.stroke();
  } else {
    // Outer mirrored: Left is 13mm tapered glue flap + (4 + 87 + 5)
    ctx.beginPath();
    ctx.moveTo(x4, bodyY);
    ctx.lineTo(glueFlapSpineX, bodyY);
    ctx.lineTo(glueFlapOuterX, bodyY + taper);
    ctx.lineTo(glueFlapOuterX, bodyBottom - taper);
    ctx.lineTo(glueFlapSpineX, bodyBottom);
    ctx.lineTo(x4, bodyBottom);
    ctx.stroke();

    // Right part (6 + 88.5)
    ctx.beginPath();
    ctx.moveTo(x5, bodyY);
    ctx.lineTo(x7, bodyY);
    ctx.lineTo(x7, bodyBottom);
    ctx.lineTo(x5, bodyBottom);
    ctx.stroke();
  }

  // Top flap contour on center 88mm panel (5mm straight + 15mm trapezoid)
  ctx.beginPath();
  ctx.moveTo(centerPanelLeft, bodyY);
  ctx.lineTo(centerPanelLeft, topSpineY);
  ctx.lineTo(centerPanelLeft + taper, topFlapY);
  ctx.lineTo(centerPanelRight - taper, topFlapY);
  ctx.lineTo(centerPanelRight, topSpineY);
  ctx.lineTo(centerPanelRight, bodyY);
  ctx.stroke();

  // Bottom flap contour on center 88mm panel (5mm straight + 15mm trapezoid)
  ctx.beginPath();
  ctx.moveTo(centerPanelLeft, bodyBottom);
  ctx.lineTo(centerPanelLeft, botSpineY);
  ctx.lineTo(centerPanelLeft + taper, botFlapY);
  ctx.lineTo(centerPanelRight - taper, botFlapY);
  ctx.lineTo(centerPanelRight, botSpineY);
  ctx.lineTo(centerPanelRight, bodyBottom);
  ctx.stroke();

  // Compact legend strictly inside white waste area to the left of the top flap (never overlaps any flap!)
  const legendMaxW = Math.max(mmToPx(40), centerPanelLeft - xStart - mmToPx(8));
  ctx.fillStyle = '#4B5563';
  ctx.font = `bold ${mmToPx(2.3)}px Inter, sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  if (orientation === 'outer') {
    ctx.fillText('СТОР. 1: ЗОВНІШНЯ (A4 297×210 мм)', xStart, mmToPx(4.5), legendMaxW);
    ctx.font = `${mmToPx(2.0)}px Inter, sans-serif`;
    ctx.fillText('Друк 100%, двосторонній по короткому краю', xStart, mmToPx(8.0), legendMaxW);
  } else {
    ctx.fillText('СТОР. 2: ВНУТРІШНЯ (A4 297×210 мм)', xStart, mmToPx(4.5), legendMaxW);
    ctx.font = `${mmToPx(2.0)}px Inter, sans-serif`;
    ctx.fillText('Суцільна — різ, пунктир — згин, червоне — кнопка', xStart, mmToPx(8.0), legendMaxW);
  }

  ctx.restore();
}
