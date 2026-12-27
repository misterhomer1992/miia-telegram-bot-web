const PER_ROW = 10;

/** A film strip with one frame per clip, ten a row. */
export function Film({ clips }: { clips: number }) {
  const rows = Math.ceil(clips / PER_ROW);
  const height = rows * 30 - 4;
  return (
    <svg
      className="film"
      viewBox={`0 0 226 ${height}`}
      style={{ "--w": 226 } as React.CSSProperties}
      aria-hidden="true"
    >
      {Array.from({ length: rows }, (_, row) => {
        const first = row * PER_ROW;
        const count = Math.min(PER_ROW, clips - first);
        return (
          <g key={row}>
            <rect x="0" y={row * 30} width={count * 22 + 6} height="26" rx="4" fill="var(--film)" />
            {Array.from({ length: count }, (_, i) => (
              <rect
                key={i}
                data-frame
                x={6 + i * 22}
                y={row * 30 + 6}
                width="16"
                height="14"
                rx="2"
                fill={`var(--film-${(first + i) % 3})`}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
