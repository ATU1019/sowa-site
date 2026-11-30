// 世界地図データ（Natural Earth 1:50m / world-atlas@2 の land-50m.json）からアジア部分の陸地パスを作る
// 使い方: node tools/make-map.mjs <land-50m.json のパス>  →  src/asia-land.txt を出力（一度作れば再実行不要）
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOX, W, H, project } from './geo.mjs';

const topo = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const { scale: [kx, ky], translate: [tx, ty] } = topo.transform;
const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * kx + tx, y * ky + ty]; }); });
const arc = i => i >= 0 ? arcs[i] : arcs[~i].slice().reverse();
const ring = idx => idx.flatMap((i, n) => n ? arc(i).slice(1) : arc(i));

const M = 4; // 枠の外側の余白（度）
const inBox = ([lon, lat]) => lon > BOX.lon0 - M && lon < BOX.lon1 + M && lat > BOX.lat0 - M && lat < BOX.lat1 + M;
let d = '';
for (const g of topo.objects.land.geometries) {
  const polys = g.type === 'Polygon' ? [g.arcs] : g.arcs;
  for (const poly of polys) for (const r of poly) {
    const pts = ring(r);
    if (!pts.some(inBox)) continue;
    let out = [], last = null;
    for (const p of pts) {
      const q = project(...p);
      if (last && Math.hypot(q[0] - last[0], q[1] - last[1]) < 1.6) continue;
      out.push(q.map(Math.round)); last = q;
    }
    if (out.length < 3) continue;
    d += 'M' + out.map(q => q.join(',')).join('L') + 'Z';
  }
}
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
writeFileSync(join(root, 'src', 'asia-land.txt'), d);
console.log('viewBox', W, H, 'bytes', d.length);
