import styles from './BreakEvenChart.module.css';

// Slide 9 (cs6971-final-pitch): the path to break-even, as in the course's
// "Explain the path to breakeven" slide. What we keep each month (trips on the
// forecast × kept per trip) against flat running costs with the founder paid.
// The `main` line (orange) is the one we plan on, and its crossing is marked;
// `faint` lines show the range around it. Stops at year 2: past that, a flat
// cost line would flatter us.
const W = 600;
const H = 268;
const X0 = 10;
const X1 = 470;
const Y0 = 196; // baseline
const Y1 = 18; // top

export default function BreakEvenChart({ cost, costLabel, trips, lines, segments, yMax }) {
  const n = trips.length;
  const x = (m) => X0 + ((m - 1) / (n - 1)) * (X1 - X0);
  const y = (v) => Y0 - (v / yMax) * (Y0 - Y1);
  const crossings = lines.map((l) => {
    const m = trips.findIndex((t) => t * l.k >= cost) + 1;
    return { ...l, m };
  });
  const main = crossings.find((c) => c.mark) ?? crossings[0];
  const label = `month ${main.m} at ${main.label}`;
  return (
    <svg
      className={styles.svg}
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      role="img"
      aria-label={`What we keep each month passes running costs of about C$${Math.round(cost / 100) / 10}k in ${label}.`}
    >
      <line className={styles.base} x1={X0} y1={Y0} x2={X1} y2={Y0} />
      {segments.map((sg, i) => (
        <g key={sg.label}>
          {i > 0 ? <line className={styles.tick} x1={x(sg.from - 0.5)} y1={Y0} x2={x(sg.from - 0.5)} y2={Y0 + 14} /> : null}
          <text className={styles.seg} x={(x(sg.from) + x(sg.to)) / 2} y={Y0 + 42} textAnchor="middle">
            {sg.label}
          </text>
        </g>
      ))}
      <line className={styles.cost} x1={X0} y1={y(cost)} x2={X1} y2={y(cost)} />
      <text className={styles.costLabel} x={X0} y={y(cost) + 32}>
        {costLabel}
      </text>
      {[...crossings].sort((a, b) => (a.tone === 'main') - (b.tone === 'main')).map((c) => {
        const pts = trips.map((t, i) => `${x(i + 1).toFixed(1)},${y(t * c.k).toFixed(1)}`).join(' ');
        const end = trips[n - 1] * c.k;
        return (
          <g key={c.label}>
            <polyline className={styles[c.tone]} points={pts} />
            <text className={`${styles.endLabel} ${c.tone === 'faint' ? styles.endFaint : ''}`} x={X1 + 12} y={y(end) + 8}>
              {c.label}
            </text>
          </g>
        );
      })}
      {crossings
        .filter((c) => c.mark)
        .map((c) => (
          <g key={`m${c.m}`}>
            <circle className={styles.dot} cx={x(c.m)} cy={y(cost)} r="10" />
            <text className={styles.month} x={x(c.m) - 16} y={y(cost) - 16} textAnchor="end">
              {c.markLabel ?? `Month ${c.m}`}
            </text>
          </g>
        ))}
    </svg>
  );
}
