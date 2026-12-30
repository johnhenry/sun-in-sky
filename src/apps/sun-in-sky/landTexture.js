/** Equirectangular map of Earth drawn from Natural Earth coastlines (public domain). */
import { CanvasTexture, SRGBColorSpace } from 'three';
import { feature } from 'topojson-client';
import land from 'world-atlas/land-110m.json';

let cached;

export function landTexture() {
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const context = canvas.getContext('2d');
  context.fillStyle = '#1456a8';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.beginPath();
  for (const { geometry } of feature(land, land.objects.land).features) {
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    for (const ring of polygons.flat()) {
      ring.forEach(([lon, lat], i) => {
        const x = ((lon + 180) / 360) * canvas.width;
        const y = ((90 - lat) / 180) * canvas.height;
        if (i) context.lineTo(x, y);
        else context.moveTo(x, y);
      });
      context.closePath();
    }
  }
  context.fillStyle = '#4c9a4f';
  context.fill('evenodd');

  cached = new CanvasTexture(canvas);
  cached.colorSpace = SRGBColorSpace;
  cached.anisotropy = 4;
  return cached;
}
