import fs from 'node:fs';
import path from 'node:path';

export interface FiguralSpec {
  id: string;
  pattern_type: 'analogi' | 'serial' | 'ketidaksamaan' | 'matriks';
  shape: 'square' | 'circle' | 'triangle' | 'cross' | 'star';
  rotation_deg: number;
  dots_count: number;
  fill: 'none' | 'solid' | 'striped';
}

/**
 * Menghasilkan markup SVG deterministik tersanitasi untuk pola figural.
 */
export function generateFiguralSvg(spec: FiguralSpec): string {
  const size = 120;
  const center = size / 2;

  let shapeMarkup = '';
  const fillColor = spec.fill === 'solid' ? '#1f2937' : 'none';
  const strokeColor = '#1f2937';

  switch (spec.shape) {
    case 'circle':
      shapeMarkup = `<circle cx="${center}" cy="${center}" r="35" fill="${fillColor}" stroke="${strokeColor}" stroke-width="4"/>`;
      break;
    case 'triangle':
      shapeMarkup = `<polygon points="${center},25 ${center - 35},85 ${center + 35},85" fill="${fillColor}" stroke="${strokeColor}" stroke-width="4"/>`;
      break;
    case 'cross':
      shapeMarkup = `<line x1="${center - 30}" y1="${center}" x2="${center + 30}" y2="${center}" stroke="${strokeColor}" stroke-width="6"/>
                     <line x1="${center}" y1="${center - 30}" x2="${center}" y2="${center + 30}" stroke="${strokeColor}" stroke-width="6"/>`;
      break;
    case 'star':
      shapeMarkup = `<polygon points="${center},20 ${center + 10},45 ${center + 35},45 ${center + 15},60 ${center + 25},85 ${center},70 ${center - 25},85 ${center - 15},60 ${center - 35},45 ${center - 10},45" fill="${fillColor}" stroke="${strokeColor}" stroke-width="2"/>`;
      break;
    case 'square':
    default:
      shapeMarkup = `<rect x="25" y="25" width="70" height="70" fill="${fillColor}" stroke="${strokeColor}" stroke-width="4" rx="4"/>`;
      break;
  }

  // Dots
  let dotsMarkup = '';
  for (let i = 0; i < spec.dots_count; i++) {
    const angle = (i * (360 / Math.max(spec.dots_count, 1)) * Math.PI) / 180;
    const dx = center + Math.cos(angle) * 45;
    const dy = center + Math.sin(angle) * 45;
    dotsMarkup += `<circle cx="${Math.round(dx)}" cy="${Math.round(dy)}" r="5" fill="#2563eb"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <g transform="rotate(${spec.rotation_deg} ${center} ${center})">
    ${shapeMarkup}
    ${dotsMarkup}
  </g>
</svg>`.trim();
}

/**
 * Menyimpan SVG ke direktori content/figural/svg.
 */
export function ensureFiguralSvg(spec: FiguralSpec): string {
  const svgDir = path.resolve(process.cwd(), 'content', 'figural', 'svg');
  fs.mkdirSync(svgDir, { recursive: true });

  const fileName = `${spec.id}.svg`;
  const filePath = path.join(svgDir, fileName);

  const svgContent = generateFiguralSvg(spec);
  fs.writeFileSync(filePath, svgContent, 'utf-8');

  return `content/figural/svg/${fileName}`;
}

