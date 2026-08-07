import type { PosterFormat, PosterState, PosterTemplate } from '../types/poster';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const hexToRgb = (hex: string) => {
  const normalized = hex.replace('#', '');
  const bigint = parseInt(normalized.length === 3
    ? normalized.split('').map((char) => char + char).join('')
    : normalized, 16);

  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
};

const rgba = (hex: string, alpha: number) => {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const roundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
};

const drawWrappedText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3,
  align: CanvasTextAlign = 'left',
) => {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  });

  if (line) lines.push(line);

  const visibleLines = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    visibleLines[maxLines - 1] = `${visibleLines[maxLines - 1].replace(/\s+\S+$/, '')}…`;
  }

  ctx.textAlign = align;
  visibleLines.forEach((visibleLine, index) => {
    ctx.fillText(visibleLine, x, y + index * lineHeight);
  });

  return visibleLines.length * lineHeight;
};

const loadImage = (src?: string) => new Promise<HTMLImageElement | null>((resolve) => {
  if (!src) {
    resolve(null);
    return;
  }

  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = () => resolve(null);
  image.src = src;
});

const drawImageCover = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number,
  radius = 0,
) => {
  const sourceRatio = image.width / image.height;
  const targetRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = image.width;
  let sh = image.height;

  if (sourceRatio > targetRatio) {
    sw = image.height * targetRatio;
    sx = (image.width - sw) / 2;
  } else {
    sh = image.width / targetRatio;
    sy = (image.height - sh) / 2;
  }

  ctx.save();
  roundedRect(ctx, x, y, width, height, radius);
  ctx.clip();
  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height);
  ctx.restore();
};

const drawPlaceholder = (
  ctx: CanvasRenderingContext2D,
  icon: string,
  x: number,
  y: number,
  width: number,
  height: number,
  accentColor: string,
  textColor: string,
  radius = 48,
) => {
  ctx.save();
  ctx.fillStyle = rgba(accentColor, 0.22);
  roundedRect(ctx, x, y, width, height, radius);
  ctx.fill();
  ctx.strokeStyle = rgba(textColor, 0.35);
  ctx.lineWidth = Math.max(4, width * 0.01);
  ctx.stroke();
  ctx.font = `${Math.floor(Math.min(width, height) * 0.38)}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(icon, x + width / 2, y + height / 2);
  ctx.restore();
};

const drawPill = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  paddingX: number,
  height: number,
  background: string,
  foreground: string,
  fontSize: number,
) => {
  ctx.font = `800 ${fontSize}px Inter, Arial, sans-serif`;
  const width = Math.max(ctx.measureText(text).width + paddingX * 2, height * 2.2);
  ctx.fillStyle = background;
  roundedRect(ctx, x, y, width, height, height / 2);
  ctx.fill();
  ctx.fillStyle = foreground;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + height / 2 + fontSize * 0.04);
  return width;
};

const drawBackground = (
  ctx: CanvasRenderingContext2D,
  poster: PosterState,
  format: PosterFormat,
) => {
  const { width, height } = format;
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, poster.backgroundColor);
  gradient.addColorStop(1, rgba(poster.accentColor, 0.72));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = rgba(poster.accentColor, 0.28);
  ctx.beginPath();
  ctx.arc(width * 0.92, height * 0.08, Math.min(width, height) * 0.24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = rgba('#ffffff', 0.12);
  ctx.beginPath();
  ctx.arc(width * 0.04, height * 0.88, Math.min(width, height) * 0.32, 0, Math.PI * 2);
  ctx.fill();
};

const drawPromo = (
  ctx: CanvasRenderingContext2D,
  poster: PosterState,
  template: PosterTemplate,
  format: PosterFormat,
  image: HTMLImageElement | null,
) => {
  const { width, height } = format;
  const unit = Math.min(width, height) / 1080;
  const margin = width * 0.075;

  drawPill(ctx, poster.highlight, margin, height * 0.07, 34 * unit, 72 * unit, poster.accentColor, '#111827', 32 * unit);

  ctx.fillStyle = poster.textColor;
  ctx.textBaseline = 'top';
  ctx.font = `900 ${clamp(width * 0.086, 58, 110)}px Inter, Arial, sans-serif`;
  drawWrappedText(ctx, poster.title, margin, height * 0.16, width - margin * 2, width * 0.09, 2);

  const imageSize = Math.min(width * 0.54, height * 0.34);
  const imageX = width * 0.08;
  const imageY = height * 0.39;
  if (image) {
    drawImageCover(ctx, image, imageX, imageY, imageSize, imageSize, imageSize / 2);
  } else {
    drawPlaceholder(ctx, template.icon, imageX, imageY, imageSize, imageSize, poster.accentColor, poster.textColor, imageSize / 2);
  }

  const cardX = width * 0.5;
  const cardY = height * 0.43;
  const cardW = width * 0.42;
  const cardH = Math.min(height * 0.26, 270 * unit);
  ctx.fillStyle = rgba('#ffffff', 0.96);
  roundedRect(ctx, cardX, cardY, cardW, cardH, 38 * unit);
  ctx.fill();
  ctx.fillStyle = '#111827';
  ctx.font = `900 ${clamp(width * 0.09, 64, 116)}px Inter, Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawWrappedText(ctx, poster.price, cardX + cardW / 2, cardY + cardH * 0.37, cardW * 0.86, width * 0.09, 2, 'center');

  ctx.fillStyle = poster.textColor;
  ctx.font = `700 ${clamp(width * 0.038, 28, 46)}px Inter, Arial, sans-serif`;
  ctx.textBaseline = 'top';
  drawWrappedText(ctx, poster.subtitle, margin, height * 0.76, width - margin * 2, width * 0.05, 3);

  ctx.font = `700 ${clamp(width * 0.026, 20, 32)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = rgba(poster.textColor, 0.88);
  drawWrappedText(ctx, poster.footer, margin, height * 0.92, width - margin * 2, width * 0.035, 2);
};

const drawEvent = (
  ctx: CanvasRenderingContext2D,
  poster: PosterState,
  template: PosterTemplate,
  format: PosterFormat,
  image: HTMLImageElement | null,
) => {
  const { width, height } = format;
  const unit = Math.min(width, height) / 1080;
  const margin = width * 0.08;
  const imageH = height * 0.38;

  if (image) {
    drawImageCover(ctx, image, margin, height * 0.08, width - margin * 2, imageH, 52 * unit);
  } else {
    drawPlaceholder(ctx, template.icon, margin, height * 0.08, width - margin * 2, imageH, poster.accentColor, poster.textColor, 52 * unit);
  }

  drawPill(ctx, poster.highlight, margin, height * 0.51, 34 * unit, 74 * unit, poster.accentColor, '#111827', 31 * unit);

  ctx.fillStyle = poster.textColor;
  ctx.textBaseline = 'top';
  ctx.font = `900 ${clamp(width * 0.08, 58, 104)}px Inter, Arial, sans-serif`;
  drawWrappedText(ctx, poster.title, margin, height * 0.6, width - margin * 2, width * 0.087, 3);

  ctx.font = `700 ${clamp(width * 0.038, 28, 48)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = rgba(poster.textColor, 0.92);
  drawWrappedText(ctx, poster.subtitle, margin, height * 0.78, width - margin * 2, width * 0.05, 3);

  ctx.font = `800 ${clamp(width * 0.036, 26, 44)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = poster.accentColor;
  drawWrappedText(ctx, poster.price, margin, height * 0.88, width - margin * 2, width * 0.048, 2);

  ctx.font = `600 ${clamp(width * 0.024, 18, 32)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = rgba(poster.textColor, 0.78);
  drawWrappedText(ctx, poster.footer, margin, height * 0.945, width - margin * 2, width * 0.033, 2);
};

const drawNotice = (
  ctx: CanvasRenderingContext2D,
  poster: PosterState,
  template: PosterTemplate,
  format: PosterFormat,
  image: HTMLImageElement | null,
) => {
  const { width, height } = format;
  const unit = Math.min(width, height) / 1080;
  const margin = width * 0.08;

  ctx.fillStyle = poster.backgroundColor;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = poster.accentColor;
  ctx.fillRect(0, 0, width, height * 0.18);

  ctx.fillStyle = poster.textColor;
  ctx.textBaseline = 'top';
  ctx.font = `900 ${clamp(width * 0.09, 62, 112)}px Inter, Arial, sans-serif`;
  drawWrappedText(ctx, poster.title, margin, height * 0.24, width - margin * 2, width * 0.096, 3, 'left');

  ctx.font = `800 ${clamp(width * 0.038, 28, 46)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = poster.backgroundColor === '#f8fafc' ? '#ffffff' : poster.textColor;
  drawWrappedText(ctx, poster.highlight, margin, height * 0.06, width - margin * 2, width * 0.05, 1);

  const boxY = height * 0.48;
  ctx.fillStyle = rgba(poster.accentColor, 0.13);
  roundedRect(ctx, margin, boxY, width - margin * 2, height * 0.26, 38 * unit);
  ctx.fill();

  ctx.fillStyle = poster.textColor;
  ctx.font = `700 ${clamp(width * 0.044, 32, 54)}px Inter, Arial, sans-serif`;
  drawWrappedText(ctx, poster.subtitle, margin * 1.35, boxY + height * 0.055, width - margin * 2.7, width * 0.058, 4);

  ctx.font = `900 ${clamp(width * 0.052, 38, 66)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = poster.accentColor;
  drawWrappedText(ctx, poster.price, margin, height * 0.79, width - margin * 2, width * 0.065, 2);

  if (image) {
    drawImageCover(ctx, image, width * 0.68, height * 0.06, width * 0.22, width * 0.22, width * 0.11);
  } else {
    drawPlaceholder(ctx, template.icon, width * 0.69, height * 0.055, width * 0.2, width * 0.2, poster.accentColor, poster.textColor, width * 0.1);
  }

  ctx.font = `600 ${clamp(width * 0.026, 20, 32)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = rgba(poster.textColor, 0.72);
  drawWrappedText(ctx, poster.footer, margin, height * 0.91, width - margin * 2, width * 0.036, 2);
};

const drawSocial = (
  ctx: CanvasRenderingContext2D,
  poster: PosterState,
  template: PosterTemplate,
  format: PosterFormat,
  image: HTMLImageElement | null,
) => {
  const { width, height } = format;
  const unit = Math.min(width, height) / 1080;
  const margin = width * 0.075;

  drawPill(ctx, poster.highlight, margin, height * 0.07, 32 * unit, 68 * unit, rgba('#ffffff', 0.94), poster.backgroundColor, 30 * unit);

  const imageY = height * 0.16;
  const imageH = height * 0.34;
  if (image) {
    drawImageCover(ctx, image, margin, imageY, width - margin * 2, imageH, 52 * unit);
  } else {
    drawPlaceholder(ctx, template.icon, margin, imageY, width - margin * 2, imageH, poster.accentColor, poster.textColor, 52 * unit);
  }

  ctx.fillStyle = poster.textColor;
  ctx.textBaseline = 'top';
  ctx.font = `900 ${clamp(width * 0.075, 54, 94)}px Inter, Arial, sans-serif`;
  drawWrappedText(ctx, poster.title, margin, height * 0.56, width - margin * 2, width * 0.083, 3);

  ctx.font = `600 ${clamp(width * 0.036, 27, 44)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = rgba(poster.textColor, 0.88);
  drawWrappedText(ctx, poster.subtitle, margin, height * 0.76, width - margin * 2, width * 0.049, 3);

  ctx.fillStyle = poster.accentColor;
  ctx.font = `900 ${clamp(width * 0.04, 30, 50)}px Inter, Arial, sans-serif`;
  drawWrappedText(ctx, poster.price, margin, height * 0.88, width - margin * 2, width * 0.052, 2);

  ctx.font = `600 ${clamp(width * 0.024, 18, 31)}px Inter, Arial, sans-serif`;
  ctx.fillStyle = rgba(poster.textColor, 0.75);
  drawWrappedText(ctx, poster.footer, margin, height * 0.945, width - margin * 2, width * 0.033, 1);
};

export async function exportPosterAsPng(
  poster: PosterState,
  template: PosterTemplate,
  format: PosterFormat,
) {
  const canvas = document.createElement('canvas');
  canvas.width = format.width;
  canvas.height = format.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Não foi possível criar o canvas de exportação.');

  const image = await loadImage(poster.imageDataUrl);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.textBaseline = 'alphabetic';
  drawBackground(ctx, poster, format);

  if (template.layout === 'promo') drawPromo(ctx, poster, template, format, image);
  if (template.layout === 'event') drawEvent(ctx, poster, template, format, image);
  if (template.layout === 'notice') drawNotice(ctx, poster, template, format, image);
  if (template.layout === 'social') drawSocial(ctx, poster, template, format, image);

  const link = document.createElement('a');
  const safeTitle = poster.title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 36) || 'cartaz';

  link.download = `fazcartaz-${safeTitle}-${format.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
