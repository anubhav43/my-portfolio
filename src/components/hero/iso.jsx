/**
 * Small isometric drawing kit for SVG.
 * x runs down and to the right, y down and to the left, z straight up.
 */
export const UNIT = 32;

export const iso = (x, y, z = 0) => [(x - y) * 0.866 * UNIT, ((x + y) * 0.5 - z) * UNIT];

export const points = (...corners) =>
  corners.map((corner) => iso(...corner).map((n) => n.toFixed(1)).join(',')).join(' ');

/** Box with its back corner at (x, y, z). Colours are [top, left side, right side]. */
export function Box({ x, y, z = 0, w, d, h, colors, stroke }) {
  const [top, left, right] = colors;
  const t = z + h;
  return (
    <g stroke={stroke} strokeWidth={stroke ? 1.5 : 0} strokeLinejoin="round">
      <polygon fill={left} points={points([x, y + d, t], [x + w, y + d, t], [x + w, y + d, z], [x, y + d, z])} />
      <polygon fill={right} points={points([x + w, y, t], [x + w, y + d, t], [x + w, y + d, z], [x + w, y, z])} />
      <polygon fill={top} points={points([x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t])} />
    </g>
  );
}

/** Upright cylinder centred on (x, y). `taper` widens the top, which turns it into a bucket. */
export function Cylinder({ x, y, z = 0, r, h, side, top, taper = 1 }) {
  const [cx, cy] = iso(x, y, z);
  const rx = r * UNIT * 1.2247;
  const ry = r * UNIT * 0.7071;
  const tx = rx * taper;
  const ty = ry * taper;
  const topY = cy - h * UNIT;
  return (
    <g>
      <path fill={side} d={`M${cx - tx} ${topY} L${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy} L${cx + tx} ${topY} Z`} />
      <ellipse cx={cx} cy={topY} rx={tx} ry={ty} fill={top} />
    </g>
  );
}
