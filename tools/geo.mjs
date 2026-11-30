// アジア部分の世界地図（メルカトル図法）で使う投影。make-map.mjs と build.mjs の両方で使う
export const BOX = { lon0: 62, lon1: 150, lat0: -10, lat1: 46 };
export const W = 600;
const rad = d => d * Math.PI / 180;
const merc = lat => Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));
const S = W / rad(BOX.lon1 - BOX.lon0);
export const H = Math.round((merc(BOX.lat1) - merc(BOX.lat0)) * S);
export const project = (lon, lat) => [
  +((rad(lon - BOX.lon0)) * S).toFixed(1),
  +((merc(BOX.lat1) - merc(lat)) * S).toFixed(1),
];
