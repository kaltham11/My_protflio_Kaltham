import type * as T from 'three';
import { palette } from '../../theme';

type Three = typeof T;

const FONT = "'Bricolage Grotesque', 'Segoe UI', sans-serif";

/** A small museum plaque (title + optional subtitle) drawn on a canvas. */
export function plaqueTexture(THREE: Three, title: string, subtitle = '', width = 512, height = 160): T.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const g = c.getContext('2d')!;
  g.fillStyle = '#FBF8F3';
  g.fillRect(0, 0, width, height);
  g.fillStyle = palette.champagne;
  g.fillRect(0, 0, 8, height);
  g.fillStyle = palette.charcoal;
  g.font = `600 ${Math.round(height * 0.3)}px ${FONT}`;
  g.textBaseline = 'middle';
  g.fillText(title, 34, subtitle ? height * 0.38 : height / 2, width - 60);
  if (subtitle) {
    g.fillStyle = palette.muted;
    g.font = `400 ${Math.round(height * 0.18)}px ${FONT}`;
    g.fillText(subtitle, 34, height * 0.7, width - 60);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** A framed "poster" used where a project has no screenshot (e.g. a Java console app). */
export function posterTexture(THREE: Three, title: string, subtitle: string, tags: string[]): T.CanvasTexture {
  const w = 1024;
  const h = 640;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#2E2C2A');
  grad.addColorStop(1, '#45413C');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  // faint code lines
  g.globalAlpha = 0.18;
  for (let i = 0; i < 14; i++) {
    g.fillStyle = i % 3 === 0 ? palette.champagne : '#F4EFE6';
    g.fillRect(70 + (i % 4) * 26, 70 + i * 30, 140 + ((i * 97) % 420), 10);
  }
  g.globalAlpha = 1;
  g.fillStyle = palette.champagne;
  g.font = `600 30px ${FONT}`;
  g.fillText(subtitle.toUpperCase(), 70, h - 210);
  g.fillStyle = '#F4EFE6';
  g.font = `600 64px ${FONT}`;
  g.fillText(title, 70, h - 140, w - 140);
  g.font = `400 26px ${FONT}`;
  g.fillStyle = '#CFC6BA';
  g.fillText(tags.join('  ·  '), 70, h - 80, w - 140);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** A monogram artwork for the About wall. */
export function monogramTexture(THREE: Three, letter: string): T.CanvasTexture {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s * 1.25;
  const g = c.getContext('2d')!;
  g.fillStyle = palette.sage;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = 'rgba(255,255,255,0.12)';
  g.beginPath();
  g.arc(s * 0.72, c.height * 0.3, s * 0.42, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#F4EFE6';
  g.font = `600 ${s * 0.7}px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(letter, s / 2, c.height * 0.55);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
