import type { SubmarineClass } from '../types/archive'

interface SubmarineSilhouetteProps {
  submarineClass: SubmarineClass
}

function SilhouettePath({ silhouetteId }: { silhouetteId: string }) {
  switch (silhouetteId) {
    case 'dolgorae':
      // Dolgorae-class (돌고래급): 150t compact 25m midget submarine
      return (
        <g>
          {/* Compact teardrop midget hull */}
          <path
            d="M 118 92 C 118 78, 136 74, 158 74 L 254 74 C 278 74, 296 81, 308 89 L 314 91 L 314 93 L 308 95 C 296 103, 278 108, 254 108 L 158 108 C 136 108, 118 105, 118 92 Z"
            fill="url(#hullGrad)"
            stroke="#38bdf8"
            strokeWidth="1.25"
          />
          {/* Compact conning tower */}
          <path
            d="M 178 74 L 184 54 L 214 54 L 218 74 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.15"
          />
          {/* Short periscope & snorkel */}
          <line x1="194" y1="54" x2="194" y2="41" stroke="#7dd3fc" strokeWidth="1.1" />
          <line x1="202" y1="54" x2="202" y2="45" stroke="#94a3b8" strokeWidth="0.9" />
          {/* Stern rudder */}
          <path
            d="M 290 79 L 300 64 L 307 64 L 304 86 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.05"
          />
          <path
            d="M 290 103 L 300 116 L 307 116 L 304 96 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.05"
          />
          <line x1="316" y1="86" x2="316" y2="98" stroke="#94a3b8" strokeWidth="1.6" />
          <text
            x="215"
            y="95"
            textAnchor="middle"
            fill="#7dd3fc"
            fontSize="7.5"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            opacity="0.7"
          >
            150T SSM
          </text>
        </g>
      )

    case 'kss-1':
      // Type 209/1200 (장보고급): 55.9m compact single-hull, upright forward-mid sail
      return (
        <g>
          <path
            d="M 52 92 C 52 76, 72 72, 96 72 L 296 72 C 324 72, 348 80, 362 88 L 368 90 L 368 94 L 362 96 C 348 104, 324 110, 296 110 L 96 110 C 72 110, 52 108, 52 92 Z"
            fill="url(#hullGrad)"
            stroke="#38bdf8"
            strokeWidth="1.25"
          />
          <path
            d="M 148 72 L 154 46 L 198 46 L 202 72 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />
          <line x1="166" y1="46" x2="166" y2="30" stroke="#7dd3fc" strokeWidth="1.1" />
          <line x1="175" y1="46" x2="175" y2="35" stroke="#7dd3fc" strokeWidth="1" />
          <line x1="183" y1="46" x2="183" y2="38" stroke="#94a3b8" strokeWidth="0.9" />
          <rect x="82" y="88" width="16" height="3.5" rx="1.5" fill="#38bdf8" opacity="0.7" />
          <path
            d="M 340 77 L 352 58 L 360 58 L 356 85 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.1"
          />
          <path
            d="M 340 105 L 351 120 L 359 120 L 356 97 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.1"
          />
          <line x1="370" y1="84" x2="370" y2="100" stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="114" y1="73" x2="114" y2="109" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="0.8" />
          <line x1="230" y1="73" x2="230" y2="109" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="0.8" />
          <line x1="295" y1="73" x2="295" y2="109" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="0.8" />
        </g>
      )

    case 'nagapasa':
      // Nagapasa-class (DSME 1400): 61.3m extended Type 209 export hull
      return (
        <g>
          <path
            d="M 42 92 C 42 75, 64 71, 90 71 L 308 71 C 336 71, 358 79, 372 88 L 378 90 L 378 94 L 372 96 C 358 105, 336 111, 308 111 L 90 111 C 64 111, 42 108, 42 92 Z"
            fill="url(#hullGrad)"
            stroke="#34d399"
            strokeWidth="1.25"
          />
          <path
            d="M 136 71 L 144 44 L 190 44 L 196 71 Z"
            fill="#0f1d33"
            stroke="#34d399"
            strokeWidth="1.2"
          />
          <line x1="156" y1="44" x2="156" y2="28" stroke="#6ee7b7" strokeWidth="1.1" />
          <line x1="166" y1="44" x2="166" y2="33" stroke="#6ee7b7" strokeWidth="1" />
          <line x1="176" y1="44" x2="176" y2="36" stroke="#94a3b8" strokeWidth="0.9" />
          <rect x="74" y="88" width="16" height="3.5" rx="1.5" fill="#34d399" opacity="0.7" />
          <text
            x="252"
            y="94"
            textAnchor="middle"
            fill="#6ee7b7"
            fontSize="7.5"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            opacity="0.75"
          >
            DSME 1400
          </text>
          <path
            d="M 350 76 L 362 57 L 370 57 L 366 85 Z"
            fill="#0f1d33"
            stroke="#34d399"
            strokeWidth="1.1"
          />
          <path
            d="M 350 106 L 361 121 L 369 121 L 366 97 Z"
            fill="#0f1d33"
            stroke="#34d399"
            strokeWidth="1.1"
          />
          <line x1="380" y1="84" x2="380" y2="100" stroke="#94a3b8" strokeWidth="1.8" />
        </g>
      )

    case 'kss-2':
      // Type 214 (손원일급): 65.3m sleek hydrodynamic hull, slightly raked modern sail, AIP section
      return (
        <g>
          <path
            d="M 34 92 C 34 74, 58 70, 86 70 L 314 70 C 344 70, 366 79, 378 88 L 384 90 L 384 94 L 378 96 C 366 105, 342 112, 314 112 L 86 112 C 58 112, 34 109, 34 92 Z"
            fill="url(#hullGrad)"
            stroke="#38bdf8"
            strokeWidth="1.25"
          />
          <path
            d="M 122 70 L 134 42 L 182 42 L 188 70 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />
          <line x1="147" y1="42" x2="147" y2="27" stroke="#7dd3fc" strokeWidth="1.1" />
          <line x1="158" y1="42" x2="158" y2="31" stroke="#7dd3fc" strokeWidth="1" />
          <line x1="168" y1="42" x2="168" y2="35" stroke="#94a3b8" strokeWidth="0.9" />
          <rect
            x="234"
            y="74"
            width="42"
            height="34"
            rx="2"
            fill="rgba(56, 189, 248, 0.08)"
            stroke="#38bdf8"
            strokeOpacity="0.35"
            strokeDasharray="2 2"
            strokeWidth="0.9"
          />
          <text
            x="255"
            y="94"
            textAnchor="middle"
            fill="#7dd3fc"
            fontSize="7.5"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            opacity="0.85"
          >
            AIP
          </text>
          <path
            d="M 355 76 L 368 56 L 376 56 L 372 85 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.1"
          />
          <path
            d="M 355 106 L 367 122 L 375 122 L 372 97 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.1"
          />
          <line x1="386" y1="84" x2="386" y2="100" stroke="#94a3b8" strokeWidth="1.8" />
        </g>
      )

    case 'kss-3-b2':
      // KSS-III Batch-II (장영실급): ~89m 3,600t extended hull, VLS x10 + Li-Ion battery callouts
      return (
        <g>
          <path
            d="M 14 92 C 14 71, 42 66, 76 66 L 338 66 C 370 66, 392 77, 404 88 L 410 90 L 410 94 L 404 96 C 392 107, 368 116, 338 116 L 76 116 C 42 116, 14 112, 14 92 Z"
            fill="url(#hullGrad)"
            stroke="#38bdf8"
            strokeWidth="1.3"
          />
          {/* Elongated sail + extended VLS spine */}
          <path
            d="M 106 66 L 118 37 L 184 37 L 194 58 L 274 60 L 284 66 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />
          <rect x="126" y="50" width="18" height="3.2" rx="1.5" fill="#38bdf8" opacity="0.85" />
          <line x1="136" y1="37" x2="136" y2="22" stroke="#7dd3fc" strokeWidth="1.15" />
          <line x1="148" y1="37" x2="148" y2="26" stroke="#7dd3fc" strokeWidth="1.05" />
          <line x1="160" y1="37" x2="160" y2="29" stroke="#94a3b8" strokeWidth="0.95" />
          {/* 10-cell VLS region */}
          <rect
            x="194"
            y="68"
            width="76"
            height="44"
            rx="2"
            fill="rgba(245, 158, 11, 0.11)"
            stroke="#f59e0b"
            strokeOpacity="0.6"
            strokeDasharray="2 2"
            strokeWidth="0.9"
          />
          {[204, 214, 224, 234, 244, 254, 262].map((x) => (
            <line
              key={x}
              x1={x}
              y1="71"
              x2={x}
              y2="109"
              stroke="#f59e0b"
              strokeOpacity="0.45"
              strokeWidth="0.95"
            />
          ))}
          <text
            x="232"
            y="59"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="7"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            VLS ×10
          </text>
          {/* Li-Ion battery bay callout */}
          <rect
            x="280"
            y="72"
            width="42"
            height="36"
            rx="2"
            fill="rgba(56, 189, 248, 0.09)"
            stroke="#38bdf8"
            strokeOpacity="0.45"
            strokeDasharray="2 2"
            strokeWidth="0.9"
          />
          <text
            x="301"
            y="93"
            textAnchor="middle"
            fill="#7dd3fc"
            fontSize="7"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            LI-ION
          </text>
          <path
            d="M 380 73 L 393 51 L 402 51 L 397 85 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.15"
          />
          <path
            d="M 380 109 L 393 127 L 402 127 L 397 97 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.15"
          />
          <line x1="412" y1="83" x2="412" y2="101" stroke="#94a3b8" strokeWidth="2" />
        </g>
      )

    case 'kss-3-b1':
    default:
      // KSS-III Batch-I (도산안창호급): 83.5m large hull, elongated sail + VLS x6 spine casing
      return (
        <g>
          <path
            d="M 22 92 C 22 72, 48 67, 82 67 L 330 67 C 362 67, 384 78, 396 88 L 402 90 L 402 94 L 396 96 C 384 106, 360 115, 330 115 L 82 115 C 48 115, 22 111, 22 92 Z"
            fill="url(#hullGrad)"
            stroke="#38bdf8"
            strokeWidth="1.3"
          />
          <path
            d="M 116 67 L 128 38 L 194 38 L 204 59 L 252 61 L 260 67 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />
          <rect x="136" y="51" width="18" height="3.2" rx="1.5" fill="#38bdf8" opacity="0.8" />
          <line x1="146" y1="38" x2="146" y2="23" stroke="#7dd3fc" strokeWidth="1.15" />
          <line x1="158" y1="38" x2="158" y2="27" stroke="#7dd3fc" strokeWidth="1.05" />
          <line x1="170" y1="38" x2="170" y2="30" stroke="#94a3b8" strokeWidth="0.95" />
          <rect
            x="202"
            y="69"
            width="52"
            height="42"
            rx="2"
            fill="rgba(245, 158, 11, 0.1)"
            stroke="#f59e0b"
            strokeOpacity="0.55"
            strokeDasharray="2 2"
            strokeWidth="0.9"
          />
          <line x1="212" y1="72" x2="212" y2="108" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="222" y1="72" x2="222" y2="108" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="232" y1="72" x2="232" y2="108" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="242" y1="72" x2="242" y2="108" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1" />
          <text
            x="228"
            y="60"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="7"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            VLS ×6
          </text>
          <path
            d="M 372 74 L 385 52 L 394 52 L 389 85 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.15"
          />
          <path
            d="M 372 108 L 385 126 L 394 126 L 389 97 Z"
            fill="#0f1d33"
            stroke="#38bdf8"
            strokeWidth="1.15"
          />
          <line x1="404" y1="83" x2="404" y2="101" stroke="#94a3b8" strokeWidth="2" />
        </g>
      )
  }
}

export function SubmarineSilhouette({ submarineClass }: SubmarineSilhouetteProps) {
  return (
    <div className="relative rounded-md border border-slate-700/60 bg-[#070d18] overflow-hidden">
      {/* Subtle drafting blueprint grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.12) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Top technical header */}
      <div className="relative flex items-center justify-between px-3 pt-2.5 text-[10px] tracking-wider uppercase text-slate-400 font-mono">
        <span>PROFILE // {submarineClass.code}</span>
        <span className="tabular-nums text-cyan-300/80">
          LOA {submarineClass.length} · BEAM {submarineClass.beam}
        </span>
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 426 150"
        className="relative w-full h-36 select-none"
        role="img"
        aria-label={`${submarineClass.nameKo} 측면 실루엣`}
      >
        <defs>
          <linearGradient id="hullGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#172b47" />
            <stop offset="55%" stopColor="#0d1a2e" />
            <stop offset="100%" stopColor="#08101e" />
          </linearGradient>
        </defs>

        {/* Waterline reference */}
        <line
          x1="12"
          y1="92"
          x2="414"
          y2="92"
          stroke="#38bdf8"
          strokeOpacity="0.14"
          strokeDasharray="4 4"
          strokeWidth="0.9"
        />

        <SilhouettePath silhouetteId={submarineClass.silhouetteId} />

        {/* Dimension bar */}
        <g opacity="0.65">
          <line x1="26" y1="136" x2="400" y2="136" stroke="#64748b" strokeWidth="0.8" />
          <line x1="26" y1="132" x2="26" y2="140" stroke="#64748b" strokeWidth="0.8" />
          <line x1="400" y1="132" x2="400" y2="140" stroke="#64748b" strokeWidth="0.8" />
          <rect x="172" y="129" width="82" height="13" fill="#070d18" />
          <text
            x="213"
            y="139"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="8.5"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {submarineClass.length}
          </text>
        </g>
      </svg>
    </div>
  )
}
