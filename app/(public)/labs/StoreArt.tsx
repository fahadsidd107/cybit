export function StillLife({ index, dine }: { index: number; dine: boolean }) {
  const k = index % 4;
  return (
    <svg
      className="still-life"
      viewBox="0 0 300 210"
      aria-hidden="true"
      style={{
        background: dine
          ? ["#ecaa70", "#d6db9f", "#e9c2a8", "#d0e0cb"][k]
          : ["#dae1ee", "#e1dfd9", "#ccd5df", "#d4d7d4"][k],
      }}
    >
      <ellipse
        cx="160"
        cy={dine && k !== 3 ? 122 : 180}
        rx={dine && k !== 3 ? 91 : 80}
        ry={dine && k !== 3 ? 86 : 10}
        fill="#261a1633"
      />
      {dine ? (
        k === 3 ? (
          <g>
            <path
              fill="#fcfcf6bf"
              stroke="#fff"
              strokeWidth="3"
              d="M92 36h116l-14 145h-89z"
            />
            <path fill="#96b856" d="M98 71h104l-11 106h-83Z" />
            <path stroke="#344a2a" strokeWidth="7" d="m171 131 15-111 24-9" />
            {[0, 1, 2].map((n) => (
              <g
                key={n}
                transform={
                  "translate(" +
                  (123 + n * 13) +
                  " " +
                  (60 + n * 39) +
                  ") rotate(" +
                  n * 24 +
                  ")"
                }
              >
                <circle
                  r="31"
                  fill="#eafb96"
                  stroke="#45692e"
                  strokeWidth="5"
                />
                {[0, 45, 90, 135].map((a) => (
                  <path
                    key={a}
                    transform={"rotate(" + a + ")"}
                    d="M0 -28V28"
                    stroke="#fffece"
                    strokeWidth="3"
                  />
                ))}
              </g>
            ))}
          </g>
        ) : (
          <g>
            <circle cx="150" cy="105" r="91" fill="#fff9e7" />
            <circle
              cx="150"
              cy="105"
              r="79"
              fill="none"
              stroke="#bd4124"
              strokeDasharray="2 5"
              strokeWidth="3"
            />
            <circle
              cx="150"
              cy="105"
              r="69"
              fill={["#779139", "#f2d89c", "#c09a5e"][k]}
            />
            {Array.from({ length: 34 }, (_, i) => (
              <g
                key={i}
                transform={
                  "translate(" +
                  (150 + Math.cos(i * 2.4) * Math.sqrt(i) * 10) +
                  " " +
                  (105 + Math.sin(i * 2.4) * Math.sqrt(i) * 10) +
                  ") rotate(" +
                  i * 67 +
                  ")"
                }
              >
                {i % 6 === 0 ? (
                  <path
                    d="M-21 0Q0-21 20 0Q0 22-21 0Z"
                    fill="#31552e"
                    stroke="#648340"
                  />
                ) : k === 0 ? (
                  <g>
                    <rect
                      x="-15"
                      y="-10"
                      width="30"
                      height="20"
                      rx="9"
                      fill="#f3cf80"
                      stroke="#b48136"
                    />
                    <path
                      d="M-6-8v16M0-8v16M6-8v16"
                      stroke="#fff1bc"
                      strokeWidth="2"
                    />
                  </g>
                ) : k === 1 ? (
                  <path
                    d="M-21 0a21 21 0 0 0 42 0Z"
                    fill={i % 2 ? "#fa7643" : "#ffb717"}
                    stroke="#fff3ba"
                    strokeWidth="2"
                  />
                ) : (
                  <path
                    d="M-15 0Q0-24 15 0L4 2V12H-4V2Z"
                    fill={i % 2 ? "#78452c" : "#f2daa0"}
                    stroke="#7d5133"
                  />
                )}
              </g>
            ))}
          </g>
        )
      ) : (
        <g>
          {k % 2 === 0 ? (
            <g transform={k ? "translate(20 0) skewX(-6)" : ""}>
              <ellipse cx="150" cy="170" rx="52" ry="12" fill="#121c2f" />
              <rect x="144" y="67" width="12" height="104" fill="#26354a" />
              <path
                d="M76 95A74 70 0 0 1 224 95Z"
                fill={k ? "#28449f" : "#e45c28"}
              />
              <ellipse cx="150" cy="95" rx="74" ry="11" fill="#fff4cc" />
              <path
                d="M98 74Q110 47 137 42"
                stroke="#ffffff55"
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g transform={k === 3 ? "translate(0 -38)" : ""}>
              <path
                d="m39 107 116-42 109 40v23l-119 46-106-44Z"
                fill="#71482e"
              />
              <path d="m39 107 116-42 109 40-119 45Z" fill="#c68e5c" />
              <path d="m64 107 92-33 84 31-94 36Z" fill="#ad7445" />
              {k === 3 && (
                <path
                  d="M39 125v66l17 8v-64m88 31v51l16-6v-53m89-24v53l15-5v-58"
                  fill="#51311e"
                />
              )}
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
export function Scenery() {
  return (
    <svg
      viewBox="0 0 420 340"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="420" height="340" fill="#d9dcb5" />
      <circle cx="275" cy="112" r="65" fill="#ffda94" />
      <path d="M0 166Q120 28 240 163T440 105V340H0" fill="#98a674" />
      <path d="M0 161Q99 234 214 159T440 110V340H0" fill="#677f5c" />
      <path d="M0 212Q140 181 330 229L420 210V340H0" fill="#b9c9ae" />
      <path
        d="M0 218Q103 197 207 231T420 220M202 250h164M100 274h203M283 290h109"
        stroke="#e0e7ca"
        strokeWidth="3"
        fill="none"
      />
      {[10, 44, 74, 128, 364, 402].map((x, i) => (
        <g
          key={x}
          transform={
            "translate(" + x + " 255) scale(" + (1.15 - (i % 4) * 0.16) + ")"
          }
        >
          <path
            d="M0-177 -24-87 -11-94 -36-36 -16-46 -44 0H44L16-46 36-36 11-94 24-87Z"
            fill="#203f34"
          />
        </g>
      ))}
      <path
        d="M0 225Q128 206 238 340H0M420 233Q352 242 304 340H420"
        fill="#18382f"
      />
    </svg>
  );
}
