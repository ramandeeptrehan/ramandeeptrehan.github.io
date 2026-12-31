// Unit square centered on the origin. A fold maps (x,y) onto (u,v).
const base = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];
function geometry([x, y, u, v]) {
  let len = Math.hypot(u - x, v - y),
    a = (u - x) / len,
    b = (v - y) / len,
    c = (a * (x + u) + b * (y + v)) / 2;
  return { a, b, c, d: ([X, Y]) => a * X + b * Y - c };
}
function clip(poly, g, sign) {
  let out = [];
  poly.forEach((p, i) => {
    let q = poly[(i + 1) % poly.length],
      d = g.d(p) * sign,
      e = g.d(q) * sign;
    if (d >= -1e-8) out.push(p);
    if (d * e < 0) {
      let t = d / (d - e);
      out.push(p.map((x, j) => x + t * (q[j] - x)));
    }
  });
  return out;
}
function split(layers, f, t = 1) {
  let g = geometry(f),
    fixed = [],
    moving = [];
  for (let [poly, side] of layers) {
    let left = clip(poly, g, -1),
      right = clip(poly, g, 1);
    if (right.length > 2) fixed.push([right, side]);
    if (left.length > 2)
      moving.push([
        left.map((p) => {
          let d = g.d(p),
            r = d * (Math.cos(Math.PI * t) - 1),
            z = -d * Math.sin(Math.PI * t);
          return [p[0] + g.a * r + 0.075 * z, p[1] + g.b * r - 0.36 * z];
        }),
        t > 0.5 ? !side : side,
      ]);
  }
  return fixed.concat(t > 0.5 ? moving.reverse() : moving);
}

if (typeof module !== "undefined") module.exports = { geometry, split, base };
