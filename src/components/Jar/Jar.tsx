const n = (value: number) => value.toFixed(1);

/** A jar of credits, its volume proportional to them. Proportions are the prototype's. */
export function Jar({ credits }: { credits: number }) {
  const h = 300 * Math.cbrt(credits / 8_400_000);
  const w = 0.74 * h;
  const r = 0.13 * h;
  const c = r - 2.5;
  const top = 0.145 * h - 1;
  const inset = 2.5 + Math.max(4, 0.03 * h);
  const fill = 0.2175 * h;
  const cFill = c - (inset - 2.5);

  const body = (x: number, y: number, x1: number, y1: number, cy: number) =>
    `M${n(2.5 + r)} ${n(y)}H${n(w - 2.5 - r)}Q${n(x1)} ${n(y)} ${n(x1)} ${n(y + cy)}` +
    `V${n(h - 2.5 - c)}Q${n(x1)} ${n(y1)} ${n(w - 2.5 - c)} ${n(y1)}H${n(2.5 + c)}` +
    `Q${n(x)} ${n(y1)} ${n(x)} ${n(h - 2.5 - c)}V${n(y + cy)}Q${n(x)} ${n(y)} ${n(2.5 + r)} ${n(y)}Z`;

  const glass = { fill: "var(--jar-glass)", stroke: "var(--jar-line)", strokeWidth: 4 };

  return (
    <svg
      className="jar"
      viewBox={`0 0 ${n(w)} ${n(h)}`}
      style={{ "--h": n(h) } as React.CSSProperties}
      aria-hidden="true"
    >
      <path d={body(2.5, top, w - 2.5, h - 2.5, c)} {...glass} />
      <path d={body(inset, fill, w - inset, h - inset, cFill)} fill="url(#sweets)" />
      <rect
        x={n(0.12 * w)}
        y={n(0.095 * h - 1)}
        width={n(0.76 * w)}
        height={n(0.05 * h + 4)}
        {...glass}
      />
      <rect
        x={n(0.07 * w)}
        y="1"
        width={n(0.86 * w)}
        height={n(0.095 * h)}
        rx={n(0.02 * h)}
        fill="var(--a-chair)"
      />
      <path
        d={`M${n(0.13 * w)} ${n(0.052 * h + 0.07)}H${n(0.87 * w)}`}
        stroke="var(--a-chair-hi)"
        strokeWidth={n(Math.max(2, 0.012 * h))}
      />
      <path
        d={`M${n(0.14 * w)} ${n(0.3 * h)}V${n(0.66 * h)}`}
        stroke="#fff"
        strokeWidth={n(0.035 * h)}
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  );
}
