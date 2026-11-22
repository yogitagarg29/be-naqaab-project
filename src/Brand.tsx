export function Emblem() {
  return (
    <svg aria-hidden="true" className="emblem" viewBox="0 0 54 54" fill="none">
      <g className="maskhalf">
        <path d="M25 4 9 12 5 23l4 13 16 14-3-14-8-7 10 3z" fill="#526878" />
        <path d="m8 15 16 9-3-15z" fill="#a0afbe" />
        <path d="m9 24 12 5-7 1z" fill="#060c16" />
      </g>
      <g className="eyehalf">
        <path d="m28 4 18 9 4 11-7 13-16 13 4-14 9-6-12 2z" fill="#1688d7" />
        <path d="m27 24 20-9-9-5z" fill="#63c5ff" />
        <path d="m30 27 15-5-6 8-9 2z" fill="#082640" />
        <path d="m32 27 10-3-5 4z" fill="#6df4ff" />
      </g>
      <g className="particles" opacity="0" fill="#51cfff">
        {Array.from({ length: 18 }, (_, i) => (
          <rect
            key={i}
            x={3 + ((i * 17) % 45)}
            y={6 + ((i * 7) % 41)}
            width="1.3"
            height="1.3"
          />
        ))}
      </g>
      <circle
        className="scanring"
        cx="27"
        cy="26"
        r="21"
        stroke="#66d8ff"
        opacity="0"
      />
    </svg>
  );
}
export function Brand() {
  return (
    <>
      <Emblem />
      <span className="brandtype">
        BE-NAQAAB<small>INTELLIGENCE PLATFORM</small>
      </span>
    </>
  );
}
