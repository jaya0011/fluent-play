export function Person({ x, y, shirt }: { x: number; y: number; shirt: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-55 130q0-85 55-85t55 85z" fill={shirt} />
      <circle r="42" fill="#c98b62" />
      <path d="M-44-4a44 44 0 0 1 88 0q-44-22-88 0z" fill="#3b2418" />
      <g className="anim-blink" fill="#3b2418">
        <circle cx="-14" cy="6" r="4" />
        <circle cx="14" cy="6" r="4" />
      </g>
      <path d="M-15 22q15 13 30 0" fill="none" stroke="#3b2418" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function Cab() {
  return (
    <g>
      <path d="M45 40l30-38h90l38 38z" fill="#f4b400" />
      <path d="M62 38l20-28h35v28zM127 38V10h33l28 28z" fill="#cfeaf5" />
      <rect y="38" width="250" height="55" rx="18" fill="#f4b400" />
      <rect x="100" y="-12" width="44" height="14" rx="3" fill="#222" />
      <text x="122" y="0" textAnchor="middle" fontSize="11" fill="#fff">TAXI</text>
      {[55, 195].map((cx) => (
        <g key={cx} transform={`translate(${cx} 93)`}>
          <circle r="24" fill="#222" />
          <g className="anim-wheel" stroke="#bbb" strokeWidth="4">
            <path d="M-13 0h26M0-13v26" />
          </g>
        </g>
      ))}
    </g>
  );
}

/** A town that scrolls past; drawn twice so the loop has no gap. */
export function Road() {
  const houses = [
    { x: 20, h: 120, c: "#c2603f" },
    { x: 160, h: 170, c: "#2f5d62" },
    { x: 300, h: 100, c: "#d9a441" },
    { x: 430, h: 150, c: "#8a6bb0" },
    { x: 580, h: 115, c: "#4f7a5a" },
    { x: 690, h: 160, c: "#b5546b" },
  ];
  return (
    <>
      <rect width="800" height="450" fill="#bfe3f5" />
      <circle cx="690" cy="70" r="36" fill="#ffd966" />
      <g className="anim-scroll-slow">
        {[0, 800].map((o) => (
          <g key={o} transform={`translate(${o} 0)`}>
            {houses.map((b) => (
              <g key={b.x}>
                <rect x={b.x} y={320 - b.h} width="95" height={b.h} fill={b.c} />
                <path d={`M${b.x + 15} ${340 - b.h}h22v24h-22zM${b.x + 57} ${340 - b.h}h22v24h-22z`} fill="#fff3d6" />
              </g>
            ))}
          </g>
        ))}
      </g>
      <rect y="320" width="800" height="130" fill="#555a63" />
      <path className="anim-lane" d="M0 392h900" stroke="#fff" strokeWidth="8" strokeDasharray="50 50" />
    </>
  );
}
