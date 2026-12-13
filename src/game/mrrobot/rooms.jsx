// Top-down room art for the six locations. Everything is drawn at a fixed
// 960x600 resolution with flat colours, hard edges, and pixel-scale details.

function Room({ children, floor, wall, trim, accent = '#5ff0c8' }) {
  return (
    <svg
      className="mr-room-art"
      viewBox="0 0 960 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect width="960" height="600" fill="#020305" />
      <rect x="40" y="120" width="880" height="440" fill={floor} />
      <rect x="0" y="0" width="960" height="120" fill={wall} />
      <rect x="0" y="112" width="960" height="8" fill={trim} />
      <rect x="0" y="0" width="40" height="600" fill={wall} />
      <rect x="920" y="0" width="40" height="600" fill={wall} />
      <rect x="0" y="560" width="960" height="40" fill={wall} />
      <rect x="40" y="552" width="880" height="8" fill={trim} />
      <rect x="40" y="120" width="4" height="440" fill={trim} opacity="0.55" />
      <rect x="916" y="120" width="4" height="440" fill={trim} opacity="0.55" />
      <rect x="40" y="556" width="880" height="4" fill={accent} opacity="0.15" />
      {children}
    </svg>
  )
}

function ClockFace({ cx, cy, r, hour = 10, minute = 10, face = '#eadfc7', trim = '#a87b3f' }) {
  const hourAngle = ((hour % 12) + minute / 60) * 30 - 90
  const minuteAngle = minute * 6 - 90
  const hand = (angle, length) => ({
    x: cx + Math.cos((angle * Math.PI) / 180) * length,
    y: cy + Math.sin((angle * Math.PI) / 180) * length,
  })
  const h = hand(hourAngle, r * 0.46)
  const m = hand(minuteAngle, r * 0.7)
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 3} fill="#1a0c0b" />
      <circle cx={cx} cy={cy} r={r} fill={face} stroke={trim} strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.84} fill="none" stroke={trim} strokeWidth="1" opacity="0.65" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180
        const outer = r * 0.82
        const inner = i % 3 === 0 ? r * 0.66 : r * 0.73
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * outer}
            y1={cy + Math.sin(a) * outer}
            x2={cx + Math.cos(a) * inner}
            y2={cy + Math.sin(a) * inner}
            stroke="#47362a"
            strokeWidth={i % 3 === 0 ? 2 : 1}
          />
        )
      })}
      <line x1={cx} y1={cy} x2={h.x} y2={h.y} stroke="#2a1a18" strokeWidth={Math.max(1.4, r * 0.06)} strokeLinecap="square" />
      <line x1={cx} y1={cy} x2={m.x} y2={m.y} stroke="#2a1a18" strokeWidth={Math.max(1, r * 0.04)} strokeLinecap="square" />
      <rect x={cx - 2} y={cy - 2} width="4" height="4" fill="#2a1a18" />
    </g>
  )
}

function Apartment() {
  return (
    <Room floor="url(#ap-floor)" wall="#0b171b" trim="#1e3438" accent="#5ff0c8">
      <defs>
        <pattern id="ap-floor" width="120" height="48" patternUnits="userSpaceOnUse">
          <rect width="120" height="48" fill="#2a1b13" />
          <rect y="0" width="120" height="1" fill="#180f0a" />
          <rect y="24" width="120" height="1" fill="#3a271b" opacity="0.55" />
          <rect x="0" y="0" width="1" height="48" fill="#180f0a" />
          <rect x="60" y="24" width="1" height="24" fill="#180f0a" />
          <rect x="12" y="6" width="36" height="2" fill="#4a3020" opacity="0.5" />
          <rect x="78" y="31" width="26" height="2" fill="#4a3020" opacity="0.35" />
        </pattern>
        <pattern id="ap-brick" width="64" height="32" patternUnits="userSpaceOnUse">
          <rect width="64" height="32" fill="#0b171b" />
          <rect y="0" width="64" height="1" fill="#1e3438" />
          <rect y="16" width="64" height="1" fill="#1e3438" />
          <rect x="0" y="1" width="1" height="15" fill="#1e3438" />
          <rect x="32" y="17" width="1" height="15" fill="#1e3438" />
        </pattern>
        <pattern id="ap-rug" width="32" height="32" patternUnits="userSpaceOnUse">
          <rect width="32" height="32" fill="#12272a" />
          <path d="M0 16 L16 0 L32 16 L16 32 Z" fill="#1d3c3c" />
          <path d="M8 16 L16 8 L24 16 L16 24 Z" fill="#0c1c22" />
          <rect x="14" y="14" width="4" height="4" fill="#5ff0c8" opacity="0.55" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="960" height="120" fill="url(#ap-brick)" />
      <rect x="300" y="18" width="360" height="86" fill="#07131d" stroke="#38515a" strokeWidth="4" />
      <rect x="308" y="26" width="344" height="70" fill="#0a1e2c" />
      <circle cx="580" cy="48" r="13" fill="#d9e6d6" opacity="0.55" />
      <g fill="#102b3c">
        <rect x="316" y="62" width="28" height="34" />
        <rect x="350" y="52" width="20" height="44" />
        <rect x="376" y="70" width="36" height="26" />
        <rect x="418" y="44" width="18" height="52" />
        <rect x="442" y="64" width="40" height="32" />
        <rect x="490" y="56" width="22" height="40" />
        <rect x="520" y="72" width="34" height="24" />
        <rect x="562" y="48" width="16" height="48" />
        <rect x="588" y="66" width="42" height="30" />
      </g>
      <g stroke="#a9ddff" strokeWidth="1" opacity="0.28">
        <line x1="330" y1="34" x2="326" y2="52" />
        <line x1="390" y1="30" x2="386" y2="52" />
        <line x1="460" y1="34" x2="456" y2="58" />
        <line x1="540" y1="28" x2="536" y2="50" />
        <line x1="610" y1="32" x2="606" y2="56" />
        <line x1="630" y1="58" x2="626" y2="82" />
      </g>
      <rect x="292" y="18" width="10" height="94" fill="#24100f" />
      <rect x="660" y="18" width="10" height="94" fill="#24100f" />
      <rect x="286" y="104" width="392" height="8" fill="#3c2520" />

      <g>
        <rect x="58" y="28" width="104" height="64" fill="#111c20" stroke="#38515a" strokeWidth="2" />
        <circle cx="110" cy="58" r="19" fill="none" stroke="#d8cbb2" strokeWidth="2" opacity="0.7" />
        <path d="M99 58 L110 50 L121 58 L110 66 Z" fill="#5ff0c8" opacity="0.5" />
        <text x="110" y="84" textAnchor="middle" fill="#89a7aa" fontSize="8" letterSpacing="2" fontFamily="ui-monospace, monospace">CONTROL</text>
      </g>
      <g>
        <rect x="178" y="32" width="78" height="56" fill="#1a1113" stroke="#583b35" strokeWidth="2" />
        <path d="M190 52 Q198 44 206 52 Q214 60 206 68 Q198 76 190 68 Q182 60 190 52" fill="none" stroke="#e8dfc8" strokeWidth="2" />
        <rect x="194" y="56" width="2" height="7" fill="#e8dfc8" />
        <rect x="202" y="56" width="2" height="7" fill="#e8dfc8" />
        <text x="217" y="80" textAnchor="middle" fill="#b7927f" fontSize="7" letterSpacing="1" fontFamily="ui-monospace, monospace">FSOCIETY</text>
      </g>

      <ellipse cx="480" cy="390" rx="250" ry="130" fill="#ffdca8" opacity="0.03" />
      <rect x="318" y="294" width="364" height="192" fill="#15262a" stroke="#0a1417" strokeWidth="4" />
      <rect x="328" y="304" width="344" height="172" fill="url(#ap-rug)" />
      <g stroke="#7cae9f" strokeWidth="2" opacity="0.45">
        <path d="M328 304 H672 M328 476 H672 M328 304 V476 M672 304 V476" fill="none" />
        <path d="M356 330 L394 304 M604 476 L642 450" />
      </g>

      <g>
        <rect x="70" y="130" width="250" height="150" fill="#17100d" stroke="#070707" strokeWidth="4" />
        <rect x="70" y="130" width="250" height="30" fill="#2f2118" />
        <rect x="82" y="164" width="226" height="104" fill="#3b4b4a" stroke="#0d1515" strokeWidth="3" />
        <rect x="96" y="174" width="86" height="46" fill="#d5c8ad" />
        <rect x="96" y="174" width="86" height="10" fill="#eee3cb" />
        <path d="M182 164 H308 V268 H182 Z" fill="#243c3d" />
        <path d="M182 164 L214 196 L246 164" fill="#3b5a56" />
        <path d="M182 268 L214 232 L250 268" fill="#1b2c2d" />
        <rect x="76" y="276" width="238" height="8" fill="#0e0907" />
        <rect x="86" y="284" width="12" height="14" fill="#2a1a12" />
        <rect x="292" y="284" width="12" height="14" fill="#2a1a12" />
        <rect x="236" y="238" width="48" height="18" fill="#7b5e3d" opacity="0.7" />
      </g>

      <g>
        <rect x="350" y="130" width="150" height="60" fill="#211711" stroke="#0b0807" strokeWidth="3" />
        <rect x="356" y="136" width="138" height="20" fill="#17100d" />
        <rect x="356" y="160" width="138" height="20" fill="#17100d" />
        <g>
          <rect x="360" y="138" width="8" height="16" fill="#c84e4e" />
          <rect x="370" y="144" width="6" height="10" fill="#e8c76a" />
          <rect x="379" y="136" width="10" height="18" fill="#3f8e86" />
          <rect x="392" y="142" width="7" height="12" fill="#8f6aa8" />
          <rect x="402" y="137" width="11" height="17" fill="#d4d0bb" />
          <rect x="417" y="143" width="6" height="11" fill="#b8623c" />
        </g>
        <g>
          <rect x="360" y="162" width="11" height="16" fill="#527b9b" />
          <rect x="374" y="168" width="7" height="10" fill="#e8c76a" />
          <rect x="384" y="161" width="8" height="17" fill="#a04f55" />
          <rect x="395" y="166" width="12" height="12" fill="#6a9a72" />
          <rect x="410" y="160" width="6" height="18" fill="#d4d0bb" />
        </g>
        <circle cx="470" cy="146" r="8" fill="#2f5b43" />
        <path d="M464 146 Q470 136 476 146 Q470 154 464 146" fill="#78a86a" />
        <rect x="460" y="154" width="20" height="10" fill="#6b4b31" />
      </g>

      <g>
        <rect x="600" y="130" width="250" height="110" fill="#2f2015" stroke="#0b0806" strokeWidth="4" />
        <rect x="610" y="138" width="230" height="8" fill="#4b3421" />
        <rect x="622" y="154" width="104" height="62" fill="#101619" stroke="#050708" strokeWidth="3" />
        <rect x="628" y="160" width="92" height="48" fill="#0b1f16" />
        <g fill="#5ff0c8" opacity="0.72">
          <rect x="636" y="166" width="28" height="2" />
          <rect x="636" y="172" width="44" height="2" />
          <rect x="636" y="178" width="18" height="2" />
          <rect x="636" y="184" width="56" height="2" />
          <rect x="636" y="190" width="34" height="2" />
          <rect x="636" y="196" width="48" height="2" />
        </g>
        <rect x="748" y="164" width="72" height="50" fill="#101619" stroke="#050708" strokeWidth="3" />
        <rect x="754" y="170" width="60" height="36" fill="#1d1510" />
        <g fill="#b9a88a" opacity="0.7">
          <rect x="758" y="176" width="34" height="2" />
          <rect x="758" y="182" width="24" height="2" />
          <rect x="758" y="188" width="42" height="2" />
        </g>
        <rect x="624" y="224" width="112" height="12" fill="#7b6346" stroke="#1a110b" strokeWidth="2" />
        <g fill="#b9a88a">
          <rect x="632" y="227" width="6" height="5" />
          <rect x="642" y="227" width="6" height="5" />
          <rect x="652" y="227" width="6" height="5" />
          <rect x="662" y="227" width="30" height="5" />
        </g>
        <rect x="750" y="228" width="28" height="8" fill="#c9b48d" />
        <rect x="756" y="218" width="16" height="12" fill="#e9dfc8" />
        <path d="M772 222 Q780 225 773 230" stroke="#e9dfc8" strokeWidth="2" fill="none" />
        <path d="M786 214 Q782 206 788 198 M792 214 Q788 204 794 196" stroke="#cfe0ee" strokeWidth="1" opacity="0.25" fill="none" />
        <rect x="800" y="222" width="36" height="16" fill="#a58e70" />
        <rect x="804" y="226" width="28" height="2" fill="#4d3a29" />
        <rect x="804" y="231" width="20" height="2" fill="#4d3a29" />
        <path d="M628 232 C628 280 612 300 588 314 M806 232 C812 270 830 292 852 308" stroke="#0c1012" strokeWidth="3" fill="none" />
      </g>

      <g>
        <rect x="656" y="252" width="48" height="42" fill="#1a2026" stroke="#080b0e" strokeWidth="2" />
        <rect x="664" y="260" width="32" height="24" fill="#24323b" />
        <rect x="670" y="294" width="6" height="22" fill="#11181d" />
        <rect x="686" y="294" width="6" height="22" fill="#11181d" />
        <rect x="652" y="316" width="58" height="6" fill="#0b0d10" />
      </g>

      <g>
        <rect x="610" y="430" width="230" height="86" fill="#2a211d" stroke="#090807" strokeWidth="4" />
        <rect x="620" y="440" width="210" height="34" fill="#56453c" />
        <rect x="620" y="474" width="210" height="30" fill="#40332d" />
        <rect x="610" y="472" width="16" height="44" fill="#1e1714" />
        <rect x="824" y="472" width="16" height="44" fill="#1e1714" />
        <rect x="632" y="446" width="62" height="24" fill="#3b2e29" />
        <rect x="700" y="446" width="62" height="24" fill="#3b2e29" />
        <rect x="768" y="446" width="48" height="24" fill="#3b2e29" />
        <rect x="742" y="478" width="30" height="8" fill="#c45a54" opacity="0.65" />
        <rect x="680" y="506" width="46" height="18" fill="#b8935a" stroke="#3b2515" strokeWidth="2" />
        <rect x="686" y="510" width="34" height="3" fill="#5c3b24" />
        <path d="M760 510 L802 510 L794 526 L768 526 Z" fill="#d2c2a0" opacity="0.8" />
      </g>

      <g>
        <rect x="70" y="430" width="150" height="80" fill="#2f2118" stroke="#0b0807" strokeWidth="4" />
        <rect x="78" y="438" width="134" height="10" fill="#4b3421" />
        <rect x="86" y="452" width="116" height="48" fill="#162f36" stroke="#0a1418" strokeWidth="2" />
        <rect x="92" y="458" width="104" height="34" fill="#24616a" opacity="0.75" />
        <rect x="92" y="492" width="104" height="6" fill="#b79a68" />
        <path d="M100 488 L120 470 L140 488 Z" fill="#5a3f2a" />
        <circle cx="118" cy="468" r="2" fill="#9fe8e0" opacity="0.7" />
        <circle cx="130" cy="458" r="1.5" fill="#9fe8e0" opacity="0.55" />
        <circle cx="144" cy="474" r="1.8" fill="#9fe8e0" opacity="0.6" />
        <rect x="84" y="506" width="122" height="4" fill="#0a1418" />
        <rect x="74" y="438" width="8" height="68" fill="#2a1b12" />
        <rect x="208" y="438" width="8" height="68" fill="#2a1b12" />
      </g>

      <g>
        <rect x="18" y="268" width="22" height="104" fill="#28343a" stroke="#080b0d" strokeWidth="3" />
        <rect x="24" y="276" width="10" height="88" fill="#141d21" />
        <g fill="#5a6b70">
          <rect x="26" y="284" width="6" height="10" />
          <rect x="26" y="302" width="6" height="10" />
          <rect x="26" y="320" width="6" height="10" />
        </g>
        <rect x="22" y="272" width="14" height="4" fill="#d8b34a" />
        <rect x="22" y="362" width="14" height="4" fill="#c84e4e" />
      </g>

      <g>
        <rect x="846" y="386" width="10" height="112" fill="#1b2428" />
        <rect x="832" y="388" width="38" height="8" fill="#33474b" />
        <path d="M846 392 L874 376 L882 390 L854 406 Z" fill="#33474b" />
        <rect x="838" y="494" width="26" height="6" fill="#0b0e10" />
        <circle cx="851" cy="370" r="26" fill="#ffdca8" opacity="0.08" />
      </g>

      <g fill="#5a3f2a" stroke="#1a110b" strokeWidth="1">
        <rect x="420" y="520" width="38" height="22" />
        <rect x="428" y="514" width="22" height="8" fill="#7b5a3d" />
        <rect x="560" y="536" width="28" height="14" fill="#4d3624" />
      </g>
      <g fill="#b9a88a" opacity="0.6">
        <rect x="426" y="526" width="22" height="2" />
        <rect x="426" y="531" width="14" height="2" />
      </g>
      <path d="M470 400 C492 378 520 388 530 420 C540 452 514 472 492 460 C470 448 470 420 482 406" fill="none" stroke="#0b0f11" strokeWidth="4" />
      <path d="M530 420 C548 408 570 420 568 442" fill="none" stroke="#0b0f11" strokeWidth="3" />
      <circle cx="568" cy="442" r="4" fill="#111" />

      <rect x="900" y="238" width="60" height="144" fill="#101a1d" stroke="#2a4145" strokeWidth="3" />
      <rect x="904" y="246" width="52" height="128" fill="#15282b" />
      <rect x="910" y="254" width="40" height="112" fill="#0d1b1e" />
      <circle cx="948" cy="310" r="3" fill="#c84e4e" />
    </Room>
  )
}

function Ecorp() {
  return (
    <Room floor="url(#ec-floor)" wall="#080a0e" trim="#292f38" accent="#ff5f6d">
      <defs>
        <pattern id="ec-floor" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#12171d" />
          <rect width="80" height="1" fill="#2d3743" opacity="0.7" />
          <rect width="1" height="80" fill="#2d3743" opacity="0.7" />
          <path d="M8 18 L28 4 M44 76 L72 48 M62 20 L76 8" stroke="#3c4857" strokeWidth="1" opacity="0.35" />
          <rect x="64" y="64" width="8" height="8" fill="#1b222b" />
        </pattern>
        <pattern id="ec-carpet" width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill="#5b111b" />
          <path d="M0 18 L18 0 L36 18 L18 36 Z" fill="#701622" opacity="0.7" />
          <rect x="16" y="0" width="4" height="36" fill="#8b1d2b" opacity="0.3" />
        </pattern>
      </defs>

      <rect x="380" y="120" width="230" height="440" fill="url(#ec-carpet)" />
      <rect x="380" y="120" width="8" height="440" fill="#b89452" />
      <rect x="602" y="120" width="8" height="440" fill="#b89452" />
      <ellipse cx="495" cy="360" rx="92" ry="160" fill="#ff5f6d" opacity="0.04" />

      <g>
        <circle cx="480" cy="52" r="34" fill="none" stroke="#ff5f6d" strokeWidth="4" />
        <circle cx="480" cy="52" r="27" fill="#ff5f6d" opacity="0.14" />
        <path d="M468 36 H492 V42 H474 V48 H490 V54 H474 V60 H492 V66 H468 Z" fill="#f1f4f7" />
        <text x="480" y="98" textAnchor="middle" fill="#8f9aa8" fontSize="9" letterSpacing="5" fontFamily="ui-monospace, monospace">EVIL CORP</text>
      </g>
      <g>
        <rect x="690" y="24" width="150" height="62" fill="#b08b48" stroke="#4b3517" strokeWidth="3" />
        <rect x="696" y="30" width="138" height="50" fill="#d6b66c" />
        <text x="765" y="50" textAnchor="middle" fill="#3b2a10" fontSize="10" letterSpacing="3" fontFamily="ui-monospace, monospace">E CORP</text>
        <text x="765" y="68" textAnchor="middle" fill="#3b2a10" fontSize="12" letterSpacing="2" fontFamily="ui-monospace, monospace">EST. 1986</text>
      </g>
      <g>
        <rect x="78" y="28" width="184" height="64" fill="#11161c" stroke="#3b4653" strokeWidth="2" />
        <g fill="#4f5f6f">
          <rect x="88" y="40" width="42" height="3" />
          <rect x="88" y="48" width="70" height="3" />
          <rect x="88" y="56" width="56" height="3" />
          <rect x="88" y="64" width="88" height="3" />
          <rect x="88" y="72" width="38" height="3" />
        </g>
        <circle cx="226" cy="60" r="16" fill="#ff5f6d" opacity="0.18" />
        <circle cx="226" cy="60" r="8" fill="none" stroke="#ff5f6d" strokeWidth="2" />
      </g>

      <g>
        <rect x="330" y="130" width="300" height="110" fill="#d9dce0" stroke="#101317" strokeWidth="4" />
        <rect x="338" y="138" width="284" height="18" fill="#f0f2f4" />
        <rect x="352" y="166" width="74" height="50" fill="#12161b" />
        <rect x="358" y="172" width="62" height="38" fill="#23303a" />
        <g fill="#7bd7d1" opacity="0.6">
          <rect x="364" y="178" width="24" height="2" />
          <rect x="364" y="184" width="38" height="2" />
          <rect x="364" y="190" width="16" height="2" />
          <rect x="364" y="196" width="42" height="2" />
        </g>
        <rect x="446" y="166" width="54" height="34" fill="#222930" />
        <rect x="452" y="172" width="42" height="22" fill="#42525b" />
        <rect x="520" y="168" width="86" height="48" fill="#c7cbd0" stroke="#8c939b" strokeWidth="2" />
        <rect x="528" y="176" width="26" height="20" fill="#f1f4f7" />
        <rect x="560" y="176" width="38" height="6" fill="#8e969e" />
        <rect x="560" y="188" width="30" height="6" fill="#8e969e" />
        <rect x="360" y="226" width="108" height="8" fill="#aeb4ba" />
        <rect x="480" y="226" width="108" height="8" fill="#aeb4ba" />
        <rect x="438" y="140" width="10" height="12" fill="#252b31" />
        <rect x="526" y="140" width="10" height="12" fill="#252b31" />
        <path d="M600 240 C590 270 570 286 542 300" stroke="#11161b" strokeWidth="3" fill="none" />
        <rect x="586" y="248" width="38" height="36" fill="#151a20" />
        <rect x="592" y="254" width="26" height="18" fill="#2f3b45" />
        <circle cx="605" cy="278" r="2" fill="#ff5f6d" />
      </g>

      <g>
        <rect x="660" y="174" width="62" height="72" fill="#202830" stroke="#080a0d" strokeWidth="3" />
        <rect x="666" y="180" width="50" height="18" fill="#0d1419" />
        <rect x="670" y="184" width="42" height="8" fill="#5ff0c8" opacity="0.45" />
        <rect x="670" y="206" width="42" height="26" fill="#11181d" />
        <g fill="#8fa3b2">
          <rect x="674" y="210" width="8" height="6" />
          <rect x="686" y="210" width="8" height="6" />
          <rect x="698" y="210" width="8" height="6" />
          <rect x="674" y="220" width="8" height="6" />
          <rect x="686" y="220" width="8" height="6" />
          <rect x="698" y="220" width="8" height="6" />
        </g>
        <rect x="672" y="238" width="38" height="4" fill="#ff5f6d" opacity="0.35" />
      </g>

      <g>
        <rect x="70" y="150" width="210" height="90" fill="#14171c" stroke="#050608" strokeWidth="4" />
        <rect x="80" y="160" width="190" height="30" fill="#262c34" />
        <rect x="80" y="190" width="190" height="28" fill="#1f242b" />
        <rect x="70" y="218" width="210" height="18" fill="#0e1115" />
        <rect x="86" y="164" width="82" height="24" fill="#303842" />
        <rect x="176" y="164" width="82" height="24" fill="#303842" />
        <rect x="102" y="228" width="10" height="16" fill="#090b0e" />
        <rect x="238" y="228" width="10" height="16" fill="#090b0e" />
      </g>
      <g>
        <rect x="98" y="282" width="150" height="68" fill="#1a2028" stroke="#06080a" strokeWidth="3" />
        <rect x="104" y="288" width="138" height="54" fill="#b9c6cf" opacity="0.22" />
        <rect x="108" y="292" width="130" height="4" fill="#dbe4ea" opacity="0.3" />
        <rect x="116" y="304" width="34" height="24" fill="#9a5b62" />
        <rect x="158" y="302" width="24" height="26" fill="#c1a26b" />
        <rect x="188" y="306" width="30" height="22" fill="#516b78" />
      </g>

      <g>
        <rect x="80" y="402" width="120" height="94" fill="#171c21" stroke="#06080a" strokeWidth="3" />
        <rect x="88" y="410" width="104" height="78" fill="#24323a" />
        <rect x="96" y="420" width="22" height="52" fill="#1b242b" />
        <rect x="126" y="420" width="22" height="52" fill="#1b242b" />
        <rect x="156" y="420" width="22" height="52" fill="#1b242b" />
        <g fill="#5ff0c8" opacity="0.4">
          <circle cx="104" cy="428" r="2" />
          <circle cx="134" cy="428" r="2" />
          <circle cx="164" cy="428" r="2" />
        </g>
        <path d="M90 500 Q110 486 130 500 Q150 514 170 500" stroke="#06080a" strokeWidth="3" fill="none" />
      </g>

      <g fill="#4f7a55">
        <rect x="768" y="260" width="38" height="38" fill="#24352b" />
        <path d="M786 278 Q770 250 758 268 Q770 286 786 278" />
        <path d="M786 278 Q802 248 814 266 Q802 286 786 278" />
        <path d="M786 278 Q766 292 770 310 Q790 306 786 278" />
        <path d="M786 278 Q806 292 802 310 Q782 306 786 278" />
      </g>
      <g fill="#4f7a55">
        <rect x="308" y="126" width="34" height="34" fill="#24352b" />
        <path d="M324 142 Q312 120 302 136 Q312 152 324 142" />
        <path d="M324 142 Q336 118 346 134 Q336 152 324 142" />
      </g>

      <g>
        <rect x="838" y="176" width="38" height="64" fill="#2e3740" stroke="#080b0e" strokeWidth="3" />
        <rect x="844" y="182" width="26" height="22" fill="#ff5f6d" opacity="0.7" />
        <rect x="846" y="222" width="22" height="10" fill="#151a20" />
        <rect x="838" y="380" width="38" height="64" fill="#2e3740" stroke="#080b0e" strokeWidth="3" />
        <rect x="844" y="386" width="26" height="22" fill="#5ff0c8" opacity="0.7" />
        <rect x="846" y="426" width="22" height="10" fill="#151a20" />
        <rect x="876" y="188" width="44" height="6" fill="#9aa7b2" />
        <rect x="876" y="392" width="44" height="6" fill="#9aa7b2" />
      </g>

      <g>
        <rect x="900" y="238" width="60" height="144" fill="#aeb7c0" stroke="#222a31" strokeWidth="4" />
        <rect x="906" y="246" width="48" height="128" fill="#7f8a95" />
        <rect x="913" y="254" width="17" height="112" fill="#b9c2ca" />
        <rect x="934" y="254" width="17" height="112" fill="#b9c2ca" />
        <rect x="913" y="310" width="38" height="3" fill="#5f6a74" />
        <circle cx="923" cy="300" r="2" fill="#ff5f6d" />
        <circle cx="940" cy="300" r="2" fill="#ff5f6d" />
        <text x="930" y="372" textAnchor="middle" fill="#e7edf2" fontSize="7" letterSpacing="1" fontFamily="ui-monospace, monospace">23</text>
      </g>

      <g fill="#ff5f6d" opacity="0.55">
        <rect x="40" y="120" width="4" height="440" />
        <rect x="916" y="120" width="4" height="440" />
        <rect x="40" y="120" width="880" height="3" />
      </g>
      <g fill="#d9dce0" opacity="0.3">
        <rect x="160" y="332" width="40" height="2" />
        <rect x="160" y="340" width="26" height="2" />
        <rect x="730" y="500" width="52" height="2" />
        <rect x="730" y="508" width="34" height="2" />
      </g>
    </Room>
  )
}

function Allsafe() {
  return (
    <Room floor="url(#al-floor)" wall="#0d151c" trim="#2b3c47" accent="#63d8ff">
      <defs>
        <pattern id="al-floor" width="48" height="48" patternUnits="userSpaceOnUse">
          <rect width="48" height="48" fill="#26343d" />
          <rect width="48" height="1" fill="#344650" />
          <rect width="1" height="48" fill="#344650" />
          <rect x="8" y="8" width="32" height="32" fill="#2b3a43" opacity="0.55" />
          <rect x="4" y="40" width="8" height="2" fill="#3d515b" opacity="0.4" />
        </pattern>
        <pattern id="al-glass" width="32" height="32" patternUnits="userSpaceOnUse">
          <rect width="32" height="32" fill="#0a1722" />
          <rect x="0" y="0" width="1" height="32" fill="#2d5367" />
          <rect x="0" y="0" width="32" height="1" fill="#2d5367" />
          <rect x="16" y="16" width="8" height="2" fill="#1b3849" opacity="0.6" />
        </pattern>
      </defs>

      <rect x="120" y="160" width="300" height="100" fill="#3a4b55" opacity="0.24" />
      <rect x="120" y="400" width="300" height="100" fill="#3a4b55" opacity="0.24" />
      <rect x="40" y="120" width="880" height="440" fill="url(#al-floor)" opacity="0.75" />

      <g>
        <rect x="180" y="20" width="580" height="88" fill="url(#al-glass)" stroke="#3a5a68" strokeWidth="3" />
        <g fill="#1b3c4c">
          <rect x="196" y="46" width="58" height="50" />
          <rect x="264" y="36" width="44" height="60" />
          <rect x="318" y="56" width="74" height="40" />
          <rect x="404" y="40" width="38" height="56" />
          <rect x="452" y="62" width="82" height="34" />
          <rect x="546" y="38" width="52" height="58" />
          <rect x="608" y="58" width="68" height="38" />
          <rect x="688" y="42" width="44" height="54" />
          <rect x="742" y="66" width="60" height="30" />
        </g>
        <g fill="#63d8ff" opacity="0.25">
          <rect x="204" y="54" width="3" height="3" />
          <rect x="272" y="44" width="3" height="3" />
          <rect x="326" y="64" width="3" height="3" />
          <rect x="412" y="48" width="3" height="3" />
          <rect x="460" y="70" width="3" height="3" />
          <rect x="554" y="46" width="3" height="3" />
          <rect x="616" y="66" width="3" height="3" />
          <rect x="696" y="50" width="3" height="3" />
        </g>
        <g fill="#5a727f" opacity="0.56">
          <rect x="180" y="38" width="580" height="3" />
          <rect x="180" y="92" width="580" height="3" />
        </g>
      </g>

      <g>
        <rect x="540" y="24" width="310" height="72" fill="#dbe3e7" stroke="#7d8e97" strokeWidth="2" />
        <g stroke="#5f7c8b" strokeWidth="2" opacity="0.7">
          <path d="M556 76 H598 V52 H646 V72 H700 V40 H744 V66 H806 V50 H836" fill="none" />
          <circle cx="598" cy="52" r="6" fill="#dbe3e7" />
          <circle cx="646" cy="72" r="6" fill="#dbe3e7" />
          <circle cx="700" cy="40" r="6" fill="#dbe3e7" />
          <circle cx="744" cy="66" r="6" fill="#dbe3e7" />
          <circle cx="806" cy="50" r="6" fill="#dbe3e7" />
        </g>
        <circle cx="758" cy="58" r="24" fill="none" stroke="#b84949" strokeWidth="2" />
        <text x="758" y="62" textAnchor="middle" fill="#b84949" fontSize="8" letterSpacing="1" fontFamily="ui-monospace, monospace">HONEYPOT</text>
        <rect x="548" y="28" width="30" height="10" fill="#d8c85f" />
        <rect x="820" y="30" width="20" height="14" fill="#7eb9d4" />
      </g>

      <g>
        <rect x="120" y="160" width="300" height="100" fill="#303e47" stroke="#10171c" strokeWidth="4" />
        <rect x="128" y="168" width="284" height="10" fill="#4d626e" />
        <g>
          <rect x="140" y="180" width="64" height="48" fill="#11181d" stroke="#070a0c" strokeWidth="2" />
          <rect x="146" y="186" width="52" height="34" fill="#173b43" />
          <rect x="218" y="180" width="64" height="48" fill="#11181d" stroke="#070a0c" strokeWidth="2" />
          <rect x="224" y="186" width="52" height="34" fill="#2a3348" />
          <rect x="296" y="180" width="64" height="48" fill="#11181d" stroke="#070a0c" strokeWidth="2" />
          <rect x="302" y="186" width="52" height="34" fill="#263d36" />
        </g>
        <g fill="#7fd4df" opacity="0.5">
          <rect x="152" y="192" width="24" height="2" />
          <rect x="152" y="198" width="38" height="2" />
          <rect x="230" y="192" width="32" height="2" />
          <rect x="230" y="198" width="20" height="2" />
          <rect x="308" y="192" width="28" height="2" />
          <rect x="308" y="198" width="36" height="2" />
        </g>
        <rect x="140" y="234" width="90" height="8" fill="#71838d" />
        <rect x="244" y="234" width="76" height="8" fill="#71838d" />
        <rect x="334" y="234" width="24" height="8" fill="#71838d" />
        <rect x="156" y="248" width="40" height="8" fill="#12191e" />
        <rect x="270" y="248" width="40" height="8" fill="#12191e" />
        <rect x="360" y="176" width="46" height="62" fill="#1a2228" />
        <rect x="366" y="182" width="34" height="14" fill="#0d1317" />
      </g>

      <g>
        <rect x="120" y="400" width="300" height="100" fill="#303e47" stroke="#10171c" strokeWidth="4" />
        <rect x="128" y="408" width="284" height="10" fill="#4d626e" />
        <g>
          <rect x="142" y="420" width="58" height="44" fill="#11181d" stroke="#070a0c" strokeWidth="2" />
          <rect x="148" y="426" width="46" height="30" fill="#2a3c47" />
          <rect x="212" y="420" width="58" height="44" fill="#11181d" stroke="#070a0c" strokeWidth="2" />
          <rect x="218" y="426" width="46" height="30" fill="#1f342e" />
          <rect x="282" y="420" width="58" height="44" fill="#11181d" stroke="#070a0c" strokeWidth="2" />
          <rect x="288" y="426" width="46" height="30" fill="#3b3038" />
        </g>
        <g fill="#7fd4df" opacity="0.48">
          <rect x="154" y="432" width="26" height="2" />
          <rect x="154" y="438" width="36" height="2" />
          <rect x="224" y="432" width="30" height="2" />
          <rect x="224" y="438" width="18" height="2" />
          <rect x="294" y="432" width="22" height="2" />
          <rect x="294" y="438" width="34" height="2" />
        </g>
        <rect x="142" y="476" width="80" height="8" fill="#71838d" />
        <rect x="240" y="476" width="64" height="8" fill="#71838d" />
        <rect x="336" y="476" width="36" height="8" fill="#71838d" />
      </g>

      <g>
        <rect x="620" y="130" width="130" height="170" fill="#171f25" stroke="#070b0e" strokeWidth="4" />
        <rect x="628" y="138" width="114" height="20" fill="#2b3941" />
        <g fill="#5ff0c8" opacity="0.7">
          <circle cx="642" cy="150" r="2" />
          <circle cx="652" cy="150" r="2" />
          <circle cx="662" cy="150" r="2" />
          <circle cx="672" cy="150" r="2" />
        </g>
        <g fill="#63d8ff" opacity="0.5">
          <rect x="634" y="170" width="102" height="4" />
          <rect x="634" y="180" width="88" height="4" />
          <rect x="634" y="190" width="96" height="4" />
          <rect x="634" y="200" width="72" height="4" />
          <rect x="634" y="210" width="100" height="4" />
          <rect x="634" y="220" width="82" height="4" />
        </g>
        <rect x="634" y="244" width="48" height="32" fill="#0b1013" />
        <circle cx="658" cy="260" r="11" fill="none" stroke="#63d8ff" strokeWidth="2" opacity="0.5" />
        <g stroke="#40515a" strokeWidth="2">
          <line x1="750" y1="140" x2="750" y2="300" />
          <line x1="736" y1="140" x2="736" y2="300" />
        </g>
      </g>
      <g>
        <rect x="780" y="130" width="90" height="170" fill="#171f25" stroke="#070b0e" strokeWidth="4" />
        <rect x="788" y="138" width="74" height="18" fill="#2b3941" />
        <g fill="#63d8ff" opacity="0.6">
          <rect x="794" y="166" width="60" height="4" />
          <rect x="794" y="176" width="48" height="4" />
          <rect x="794" y="186" width="56" height="4" />
          <rect x="794" y="196" width="34" height="4" />
          <rect x="794" y="206" width="52" height="4" />
        </g>
        <rect x="794" y="236" width="52" height="44" fill="#0b1013" />
        <circle cx="820" cy="258" r="12" fill="none" stroke="#5ff0c8" strokeWidth="2" opacity="0.45" />
      </g>

      <g>
        <rect x="680" y="390" width="170" height="80" fill="#2b3942" stroke="#0b1115" strokeWidth="4" />
        <rect x="688" y="398" width="154" height="10" fill="#4b5e68" />
        <rect x="704" y="352" width="82" height="62" fill="#11171b" stroke="#05080a" strokeWidth="3" />
        <rect x="710" y="358" width="70" height="48" fill="#241318" />
        <g stroke="#ff6b7b" strokeWidth="2" opacity="0.65">
          <path d="M718 368 H772 M718 376 H764 M718 384 H770 M718 392 H752" />
        </g>
        <circle cx="746" cy="374" r="12" fill="none" stroke="#ff6b7b" strokeWidth="2" />
        <rect x="798" y="368" width="42" height="22" fill="#11171b" />
        <rect x="804" y="374" width="30" height="4" fill="#c6d2d7" />
        <rect x="804" y="382" width="20" height="4" fill="#c6d2d7" />
        <rect x="696" y="416" width="92" height="8" fill="#81939c" />
        <rect x="808" y="414" width="14" height="10" fill="#d0c6a7" />
        <rect x="720" y="438" width="8" height="20" fill="#0b1115" />
        <rect x="798" y="438" width="8" height="20" fill="#0b1115" />
      </g>

      <g>
        <rect x="54" y="296" width="42" height="76" fill="#d9e2e5" stroke="#5a6c74" strokeWidth="2" />
        <rect x="60" y="304" width="30" height="28" fill="#9fc3d2" />
        <rect x="60" y="336" width="30" height="28" fill="#9fc3d2" />
        <rect x="68" y="372" width="14" height="14" fill="#6d8793" />
        <circle cx="76" cy="300" r="10" fill="#87aab7" opacity="0.55" />
      </g>
      <g>
        <rect x="360" y="132" width="64" height="64" fill="#1b262d" />
        <path d="M392 154 Q368 132 354 146 Q366 170 392 154" fill="#5a8f68" />
        <path d="M392 154 Q416 130 430 146 Q418 170 392 154" fill="#5a8f68" />
        <path d="M392 154 Q368 176 374 190 Q398 184 392 154" fill="#5a8f68" />
        <path d="M392 154 Q416 176 410 190 Q386 184 392 154" fill="#5a8f68" />
      </g>
      <g>
        <rect x="568" y="338" width="34" height="54" fill="#26353d" />
        <rect x="574" y="330" width="22" height="10" fill="#8f6d4d" />
        <path d="M574 342 Q556 326 550 344 Q560 358 574 348" fill="#4f7e5d" />
        <path d="M596 342 Q612 324 620 342 Q610 358 596 348" fill="#4f7e5d" />
      </g>

      <g stroke="#0b1115" strokeWidth="3" fill="none" opacity="0.7">
        <path d="M420 260 C430 290 450 310 470 330" />
        <path d="M420 400 C450 380 480 360 520 342" />
        <path d="M340 260 C360 290 380 300 400 312" />
      </g>

      <rect x="900" y="238" width="60" height="144" fill="#1a252b" stroke="#38505a" strokeWidth="3" />
      <rect x="906" y="246" width="48" height="128" fill="#22343c" />
      <rect x="912" y="254" width="36" height="112" fill="#0d171b" />
      <circle cx="930" cy="300" r="3" fill="#63d8ff" />
      <rect x="40" y="120" width="880" height="3" fill="#63d8ff" opacity="0.18" />
      <g fill="#d6e6ec" opacity="0.18">
        <rect x="300" y="520" width="70" height="2" />
        <rect x="300" y="528" width="46" height="2" />
        <rect x="760" y="518" width="50" height="2" />
      </g>
    </Room>
  )
}

function SteelMountain() {
  return (
    <Room floor="url(#sm-floor)" wall="#101820" trim="#394b56" accent="#ffb347">
      <defs>
        <pattern id="sm-floor" width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="#38444c" />
          <rect width="96" height="1" fill="#4b5962" />
          <rect width="1" height="96" fill="#4b5962" />
          <path d="M14 18 H46 M58 44 H82 M28 74 H60 M70 84 H88" stroke="#2b353c" strokeWidth="1" />
          <path d="M20 30 L28 22 M62 66 L70 58" stroke="#596872" strokeWidth="1" opacity="0.5" />
          <rect x="80" y="8" width="10" height="10" fill="#2c363d" />
        </pattern>
        <pattern id="sm-hazard" width="32" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="32" height="16" fill="#d9a12c" />
          <rect x="0" width="16" height="16" fill="#181b1d" />
        </pattern>
      </defs>

      <g fill="#1b2228">
        <path d="M40 120 H960 V136 H40 Z" />
        <rect x="40" y="136" width="880" height="16" fill="#232d34" />
        <rect x="40" y="152" width="880" height="4" fill="url(#sm-hazard)" opacity="0.55" />
      </g>
      <g fill="#232d34" stroke="#0b0f12" strokeWidth="2">
        <rect x="80" y="20" width="780" height="28" />
        <rect x="80" y="54" width="780" height="20" />
        <rect x="860" y="20" width="28" height="92" />
        <rect x="60" y="20" width="20" height="92" />
      </g>
      <g fill="#53626b">
        <rect x="92" y="26" width="756" height="4" />
        <rect x="92" y="58" width="756" height="3" />
        <rect x="866" y="30" width="4" height="76" />
      </g>
      <g>
        <rect x="180" y="22" width="90" height="18" fill="#d9a12c" opacity="0.8" />
        <rect x="188" y="27" width="74" height="3" fill="#191b1c" />
        <rect x="188" y="33" width="46" height="3" fill="#191b1c" />
      </g>
      <g>
        <path d="M676 24 V52 H720 V24" fill="none" stroke="#8c9aa2" strokeWidth="6" />
        <circle cx="698" cy="52" r="9" fill="#c84e4e" />
        <rect x="694" y="60" width="8" height="14" fill="#8c9aa2" />
      </g>

      <g>
        <rect x="72" y="140" width="180" height="140" fill="#182229" stroke="#06090b" strokeWidth="4" />
        <rect x="84" y="152" width="68" height="116" fill="#2c4855" />
        <rect x="172" y="152" width="68" height="116" fill="#2c4855" />
        <rect x="90" y="158" width="56" height="104" fill="#3f6270" />
        <rect x="178" y="158" width="56" height="104" fill="#3f6270" />
        <ellipse cx="118" cy="158" rx="28" ry="9" fill="#5d7f89" />
        <ellipse cx="206" cy="158" rx="28" ry="9" fill="#5d7f89" />
        <rect x="84" y="208" width="156" height="6" fill="#14242c" />
        <rect x="94" y="222" width="46" height="8" fill="#0d151a" />
        <rect x="182" y="222" width="46" height="8" fill="#0d151a" />
        <g fill="#9cd7df" opacity="0.55">
          <rect x="96" y="172" width="10" height="2" />
          <rect x="184" y="172" width="10" height="2" />
          <rect x="96" y="180" width="30" height="2" />
          <rect x="184" y="180" width="30" height="2" />
        </g>
        <path d="M164 190 H180 M250 168 H300 V230" stroke="#788a93" strokeWidth="5" fill="none" />
        <circle cx="164" cy="190" r="5" fill="#c84e4e" />
      </g>

      <g>
        <rect x="600" y="140" width="220" height="100" fill="#192229" stroke="#06090b" strokeWidth="4" />
        <g fill="#0d151b">
          <rect x="612" y="152" width="48" height="76" />
          <rect x="666" y="152" width="48" height="76" />
          <rect x="720" y="152" width="48" height="76" />
          <rect x="774" y="152" width="34" height="76" />
        </g>
        <g fill="#5ff0c8" opacity="0.55">
          <circle cx="622" cy="162" r="2" />
          <circle cx="630" cy="162" r="2" />
          <circle cx="638" cy="162" r="2" />
          <circle cx="676" cy="162" r="2" />
          <circle cx="684" cy="162" r="2" />
          <circle cx="730" cy="162" r="2" />
          <circle cx="738" cy="162" r="2" />
          <circle cx="784" cy="162" r="2" />
        </g>
        <g fill="#31414a">
          <rect x="614" y="178" width="44" height="4" />
          <rect x="614" y="188" width="30" height="4" />
          <rect x="668" y="178" width="44" height="4" />
          <rect x="668" y="188" width="24" height="4" />
          <rect x="722" y="178" width="44" height="4" />
          <rect x="722" y="188" width="36" height="4" />
        </g>
        <rect x="600" y="240" width="220" height="8" fill="#0a0e11" />
        <text x="710" y="266" textAnchor="middle" fill="#8d9aa2" fontSize="7" letterSpacing="3" fontFamily="ui-monospace, monospace">COOLANT ARRAY</text>
      </g>

      <g>
        <rect x="400" y="150" width="160" height="60" fill="#202b32" stroke="#06090b" strokeWidth="3" />
        <rect x="408" y="158" width="68" height="44" fill="#10181d" />
        <rect x="484" y="158" width="66" height="26" fill="#10181d" />
        <g fill="#ffb347">
          <rect x="414" y="166" width="8" height="8" />
          <rect x="414" y="180" width="8" height="8" />
          <rect x="426" y="166" width="8" height="8" />
          <rect x="426" y="180" width="8" height="8" />
          <rect x="438" y="166" width="8" height="8" />
          <rect x="438" y="180" width="8" height="8" />
          <rect x="450" y="166" width="8" height="8" />
          <rect x="450" y="180" width="8" height="8" />
        </g>
        <circle cx="516" cy="172" r="16" fill="#0b1114" stroke="#8c9aa2" strokeWidth="2" />
        <path d="M516 172 L525 164" stroke="#c84e4e" strokeWidth="2" />
        <rect x="500" y="194" width="42" height="6" fill="#788a93" />
        <rect x="410" y="204" width="136" height="4" fill="#3a4b54" />
      </g>

      <g>
        <rect x="300" y="450" width="180" height="90" fill="#5a4630" stroke="#1e1710" strokeWidth="3" />
        <rect x="306" y="456" width="80" height="78" fill="#6d5438" />
        <rect x="392" y="456" width="82" height="78" fill="#4b3a28" />
        <g stroke="#2b2118" strokeWidth="2">
          <line x1="306" y1="470" x2="386" y2="470" />
          <line x1="306" y1="516" x2="386" y2="516" />
          <line x1="392" y1="470" x2="474" y2="470" />
          <line x1="392" y1="516" x2="474" y2="516" />
        </g>
        <text x="390" y="500" textAnchor="middle" fill="#b7a17e" fontSize="8" letterSpacing="2" fontFamily="ui-monospace, monospace">STEEL MTN</text>
        <rect x="308" y="536" width="20" height="8" fill="#3a2b1e" />
        <rect x="452" y="536" width="20" height="8" fill="#3a2b1e" />
      </g>

      <g>
        <rect x="700" y="430" width="180" height="100" fill="#d9a12c" stroke="#4b3512" strokeWidth="3" />
        <rect x="716" y="444" width="66" height="52" fill="#222a2d" />
        <rect x="722" y="450" width="54" height="28" fill="#5d7f89" />
        <rect x="788" y="452" width="42" height="36" fill="#1b2226" />
        <circle cx="730" cy="508" r="10" fill="#11181c" />
        <circle cx="804" cy="508" r="10" fill="#11181c" />
        <rect x="700" y="514" width="80" height="8" fill="#6d5730" />
        <path d="M696 470 H672 M696 486 H672 M696 502 H672" stroke="#b0b9be" strokeWidth="5" />
      </g>

      <g stroke="#8d9aa2" strokeWidth="9" fill="none">
        <path d="M40 104 H240 V140" />
        <path d="M540 104 H820 V140" />
        <path d="M920 180 V400" />
        <path d="M40 380 H70 V560" />
      </g>
      <g fill="#5f707a">
        <rect x="220" y="96" width="20" height="20" />
        <rect x="800" y="96" width="20" height="20" />
        <rect x="912" y="380" width="20" height="20" />
      </g>
      <g fill="#d9a12c" opacity="0.65">
        <rect x="696" y="228" width="24" height="8" />
        <rect x="736" y="228" width="24" height="8" />
      </g>
      <g fill="#cfe0e8" opacity="0.18">
        <circle cx="286" cy="332" r="12" />
        <circle cx="316" cy="352" r="7" />
        <circle cx="274" cy="366" r="5" />
        <circle cx="556" cy="320" r="9" />
        <circle cx="580" cy="342" r="5" />
        <circle cx="880" cy="340" r="7" />
      </g>
      <path d="M230 360 Q260 350 286 362 T340 370" stroke="#2b353c" strokeWidth="3" fill="none" />
      <rect x="494" y="510" width="80" height="34" fill="#10171b" stroke="#0a0e11" strokeWidth="2" />
      <g stroke="#4c5b63" strokeWidth="2">
        <line x1="502" y1="518" x2="566" y2="518" />
        <line x1="502" y1="528" x2="566" y2="528" />
        <line x1="502" y1="538" x2="566" y2="538" />
      </g>

      <rect x="900" y="238" width="60" height="144" fill="#1b2329" stroke="#4b5b64" strokeWidth="3" />
      <rect x="906" y="246" width="48" height="128" fill="#26333a" />
      <rect x="912" y="254" width="36" height="112" fill="#11191d" />
      <rect x="900" y="238" width="60" height="10" fill="url(#sm-hazard)" opacity="0.6" />
      <circle cx="930" cy="310" r="3" fill="#ffb347" />
    </Room>
  )
}

function WhiteRose() {
  return (
    <Room floor="url(#wr-floor)" wall="#16080c" trim="#6f4a2b" accent="#e5c07a">
      <defs>
        <pattern id="wr-floor" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#3b2119" />
          <rect width="40" height="40" fill="#47281d" />
          <rect x="40" y="40" width="40" height="40" fill="#47281d" />
          <rect x="0" y="38" width="80" height="4" fill="#8b6a3c" opacity="0.55" />
          <rect x="38" y="0" width="4" height="80" fill="#8b6a3c" opacity="0.35" />
          <path d="M8 8 H30 M50 50 H72" stroke="#2a160f" strokeWidth="1" opacity="0.6" />
        </pattern>
        <pattern id="wr-rug" width="48" height="48" patternUnits="userSpaceOnUse">
          <rect width="48" height="48" fill="#4a1219" />
          <path d="M24 0 L48 24 L24 48 L0 24 Z" fill="#641922" />
          <path d="M24 10 L38 24 L24 38 L10 24 Z" fill="#371016" />
          <rect x="22" y="22" width="4" height="4" fill="#d0a85c" />
        </pattern>
      </defs>

      <rect x="254" y="286" width="452" height="252" fill="#1d0d0e" stroke="#7f5a31" strokeWidth="4" />
      <rect x="264" y="296" width="432" height="232" fill="url(#wr-rug)" />
      <g stroke="#b48a4c" strokeWidth="2" opacity="0.45">
        <path d="M264 296 H696 M264 528 H696 M264 296 V528 M696 296 V528" fill="none" />
      </g>

      <g>
        <rect x="0" y="0" width="960" height="120" fill="#1d0b10" />
        <rect x="0" y="104" width="960" height="16" fill="#5b3424" />
        <rect x="0" y="110" width="960" height="4" fill="#d0a85c" opacity="0.55" />
        <g fill="#2a0d13">
          <rect x="30" y="0" width="34" height="120" />
          <rect x="66" y="0" width="18" height="120" />
          <rect x="846" y="0" width="32" height="120" />
          <rect x="880" y="0" width="20" height="120" />
        </g>
        <g stroke="#4a1820" strokeWidth="4" opacity="0.7">
          <path d="M30 0 V120 M64 0 V120 M846 0 V120 M878 0 V120" />
        </g>
        <g>
          <rect x="250" y="18" width="460" height="84" fill="#12070a" stroke="#7e5530" strokeWidth="3" />
          <rect x="260" y="26" width="440" height="68" fill="#1b0c11" />
          <ClockFace cx={480} cy={58} r={38} hour={10} minute={10} />
          <ClockFace cx={330} cy={52} r={22} hour={3} minute={0} />
          <ClockFace cx={630} cy={52} r={22} hour={11} minute={59} />
          <text x="480" y="112" textAnchor="middle" fill="#b48a4c" fontSize="7" letterSpacing="5" fontFamily="ui-monospace, monospace">ALWAYS ON TIME</text>
        </g>
        <g>
          <rect x="86" y="26" width="104" height="58" fill="#2a1518" stroke="#8b6135" strokeWidth="2" />
          <rect x="94" y="34" width="88" height="42" fill="#4b1a21" />
          <circle cx="138" cy="55" r="13" fill="#e0cba4" opacity="0.25" />
          <path d="M124 55 Q138 38 152 55 Q138 72 124 55" fill="none" stroke="#d0a85c" strokeWidth="1" />
        </g>
        <g>
          <rect x="770" y="26" width="112" height="58" fill="#2a1518" stroke="#8b6135" strokeWidth="2" />
          <rect x="778" y="34" width="96" height="42" fill="#4b1a21" />
          <path d="M788 70 Q804 40 820 70 M820 70 Q836 40 852 70" fill="none" stroke="#d0a85c" strokeWidth="1" opacity="0.6" />
        </g>
      </g>

      <g>
        <rect x="70" y="140" width="180" height="80" fill="#2a1318" stroke="#090506" strokeWidth="3" />
        <rect x="78" y="148" width="164" height="64" fill="#1a0c10" />
        <g>
          <rect x="84" y="154" width="10" height="50" fill="#8f2f3a" />
          <rect x="96" y="160" width="7" height="44" fill="#c6a567" />
          <rect x="105" y="152" width="12" height="52" fill="#3e6b70" />
          <rect x="119" y="158" width="8" height="46" fill="#9d6a86" />
          <rect x="129" y="154" width="11" height="50" fill="#b06a44" />
          <rect x="142" y="162" width="6" height="42" fill="#d8cbb2" />
        </g>
        <rect x="76" y="206" width="170" height="8" fill="#6b4428" />
      </g>

      <g>
        <rect x="800" y="120" width="100" height="190" fill="#3b2118" stroke="#0b0606" strokeWidth="3" />
        <rect x="810" y="130" width="80" height="64" fill="#1d0d0e" />
        <rect x="816" y="136" width="68" height="52" fill="#e5d5b5" />
        <ClockFace cx={850} cy={162} r={23} hour={11} minute={59} face="#efe4c9" trim="#7e5530" />
        <rect x="820" y="204" width="60" height="86" fill="#1b0c0d" stroke="#7e5530" strokeWidth="1" />
        <line x1="850" y1="212" x2="850" y2="268" stroke="#b48a4c" strokeWidth="2" />
        <circle cx="850" cy="272" r="8" fill="#b48a4c" />
        <rect x="808" y="298" width="84" height="12" fill="#24110e" />
        <rect x="816" y="134" width="68" height="4" fill="#6b4428" />
      </g>

      <g>
        <rect x="380" y="270" width="180" height="110" fill="#4a2a1e" stroke="#130908" strokeWidth="3" />
        <rect x="390" y="280" width="160" height="90" fill="#5c3523" />
        <ellipse cx="470" cy="292" rx="80" ry="12" fill="#3e2118" />
        <ellipse cx="470" cy="326" rx="64" ry="30" fill="#6d432a" />
        <ellipse cx="470" cy="326" rx="50" ry="22" fill="#7f5333" />
        <ellipse cx="470" cy="326" rx="36" ry="15" fill="#5c3523" />
        <g>
          <ellipse cx="450" cy="320" rx="15" ry="8" fill="#d8cbb2" />
          <path d="M438 318 Q432 310 438 304" stroke="#d8cbb2" strokeWidth="4" fill="none" />
          <ellipse cx="494" cy="332" rx="11" ry="6" fill="#e5d5b5" />
          <path d="M504 331 Q510 328 506 324" stroke="#e5d5b5" strokeWidth="3" fill="none" />
          <ellipse cx="470" cy="342" rx="28" ry="5" fill="#b48a4c" opacity="0.7" />
          <rect x="456" y="306" width="18" height="4" fill="#d0a85c" />
        </g>
      </g>

      <g>
        <rect x="250" y="470" width="160" height="70" fill="#3b1a21" stroke="#0b0607" strokeWidth="3" />
        <rect x="260" y="480" width="140" height="34" fill="#5a2732" />
        <rect x="260" y="514" width="140" height="18" fill="#2a1118" />
        <rect x="250" y="476" width="12" height="64" fill="#221016" />
        <rect x="388" y="476" width="12" height="64" fill="#221016" />
        <rect x="276" y="484" width="46" height="26" fill="#71303b" />
        <rect x="326" y="484" width="46" height="26" fill="#71303b" />
      </g>

      <g>
        <rect x="600" y="430" width="140" height="76" fill="#2a1415" stroke="#0a0506" strokeWidth="3" />
        <rect x="608" y="438" width="124" height="10" fill="#5b3424" />
        <rect x="616" y="452" width="108" height="42" fill="#12080a" />
        <g fill="#b48a4c" opacity="0.65">
          <rect x="626" y="460" width="60" height="2" />
          <rect x="626" y="466" width="44" height="2" />
          <rect x="626" y="472" width="52" height="2" />
        </g>
        <circle cx="700" cy="472" r="9" fill="#2a1118" stroke="#b48a4c" strokeWidth="1" />
        <path d="M676 462 Q686 452 696 462" stroke="#b48a4c" strokeWidth="1" fill="none" />
      </g>

      <g>
        <rect x="70" y="140" width="180" height="7" fill="#8b6135" />
        <rect x="70" y="212" width="180" height="7" fill="#8b6135" />
        <rect x="72" y="176" width="8" height="34" fill="#b48a4c" opacity="0.5" />
      </g>

      <g>
        <circle cx="480" cy="8" r="22" fill="#2a1118" stroke="#b48a4c" strokeWidth="2" />
        <circle cx="480" cy="8" r="8" fill="#d0a85c" />
        <g fill="#f5d9a0">
          <circle cx="446" cy="26" r="4" />
          <circle cx="464" cy="30" r="4" />
          <circle cx="496" cy="30" r="4" />
          <circle cx="514" cy="26" r="4" />
        </g>
        <g stroke="#b48a4c" strokeWidth="2">
          <line x1="446" y1="26" x2="480" y2="8" />
          <line x1="514" y1="26" x2="480" y2="8" />
        </g>
      </g>

      <g>
        <rect x="900" y="238" width="60" height="144" fill="#3b2118" stroke="#8b6135" strokeWidth="3" />
        <rect x="906" y="246" width="48" height="128" fill="#24110e" />
        <rect x="912" y="254" width="17" height="112" fill="#4a2418" />
        <rect x="933" y="254" width="17" height="112" fill="#4a2418" />
        <circle cx="921" cy="310" r="3" fill="#d0a85c" />
        <circle cx="942" cy="310" r="3" fill="#d0a85c" />
      </g>

      <g fill="#e5c07a" opacity="0.35">
        <rect x="40" y="120" width="880" height="2" />
        <rect x="40" y="558" width="880" height="2" />
      </g>
      <g fill="#d8cbb2" opacity="0.14">
        <rect x="560" y="250" width="40" height="2" />
        <rect x="560" y="258" width="28" height="2" />
        <rect x="220" y="360" width="34" height="2" />
      </g>
    </Room>
  )
}

function Fsociety() {
  return (
    <Room floor="url(#fs-floor)" wall="#0b0710" trim="#34203f" accent="#ff5fa8">
      <defs>
        <pattern id="fs-floor" width="64" height="64" patternUnits="userSpaceOnUse">
          <rect width="64" height="64" fill="#17101f" />
          <rect width="32" height="32" fill="#1f1529" />
          <rect x="32" y="32" width="32" height="32" fill="#1f1529" />
          <rect width="64" height="1" fill="#3a2547" opacity="0.55" />
          <rect width="1" height="64" fill="#3a2547" opacity="0.55" />
          <rect x="4" y="4" width="4" height="4" fill="#ff5fa8" opacity="0.09" />
          <rect x="52" y="44" width="4" height="4" fill="#5ff0c8" opacity="0.08" />
        </pattern>
        <pattern id="fs-brick" width="64" height="32" patternUnits="userSpaceOnUse">
          <rect width="64" height="32" fill="#120c18" />
          <rect y="0" width="64" height="1" fill="#2e1e39" />
          <rect y="16" width="64" height="1" fill="#2e1e39" />
          <rect x="16" y="1" width="1" height="15" fill="#2e1e39" />
          <rect x="48" y="17" width="1" height="15" fill="#2e1e39" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="960" height="120" fill="url(#fs-brick)" />
      <g stroke="#4a2b5d" strokeWidth="2" opacity="0.55">
        <path d="M40 120 H920 M40 120 V560 M920 120 V560" fill="none" />
      </g>

      <g>
        <rect x="270" y="18" width="420" height="72" fill="#100914" stroke="#ff5fa8" strokeWidth="3" />
        <rect x="278" y="26" width="404" height="56" fill="#1b0d22" />
        <text x="480" y="62" textAnchor="middle" fill="#ff5fa8" fontSize="28" fontWeight="700" letterSpacing="8" fontFamily="ui-monospace, monospace">FUN SOCIETY</text>
        <g fill="#5ff0c8">
          <circle cx="292" cy="34" r="3" />
          <circle cx="668" cy="34" r="3" />
        </g>
      </g>
      <g>
        <rect x="70" y="34" width="120" height="62" fill="#1a0d20" stroke="#6f3f7e" strokeWidth="2" />
        <path d="M104 50 Q124 38 144 50 Q162 62 146 78 Q124 92 102 78 Q86 62 104 50" fill="none" stroke="#e8dfc8" strokeWidth="2" />
        <rect x="112" y="54" width="2" height="9" fill="#e8dfc8" />
        <rect x="122" y="54" width="2" height="9" fill="#e8dfc8" />
        <rect x="132" y="54" width="2" height="9" fill="#e8dfc8" />
        <text x="130" y="104" textAnchor="middle" fill="#b89dc4" fontSize="7" letterSpacing="2" fontFamily="ui-monospace, monospace">CONTROL</text>
      </g>
      <g>
        <rect x="760" y="34" width="120" height="62" fill="#1a0d20" stroke="#6f3f7e" strokeWidth="2" />
        <text x="820" y="58" textAnchor="middle" fill="#5ff0c8" fontSize="10" letterSpacing="3" fontFamily="ui-monospace, monospace">1 PLAYER</text>
        <text x="820" y="76" textAnchor="middle" fill="#ff5fa8" fontSize="9" letterSpacing="2" fontFamily="ui-monospace, monospace">NO REFUNDS</text>
      </g>

      <g>
        <rect x="70" y="130" width="320" height="90" fill="#23142b" stroke="#070409" strokeWidth="4" />
        <g>
          <rect x="78" y="138" width="68" height="74" fill="#120b17" stroke="#3b2547" strokeWidth="2" />
          <rect x="86" y="146" width="52" height="30" fill="#2b1238" />
          <g fill="#ff5fa8" opacity="0.7">
            <rect x="94" y="154" width="6" height="6" />
            <rect x="104" y="160" width="6" height="6" />
            <rect x="118" y="150" width="6" height="6" />
            <rect x="126" y="164" width="4" height="4" />
          </g>
          <rect x="86" y="184" width="28" height="18" fill="#1d2a27" />
          <rect x="94" y="190" width="12" height="3" fill="#5ff0c8" />
          <circle cx="110" cy="204" r="6" fill="#b84966" />
          <rect x="148" y="138" width="68" height="74" fill="#120b17" stroke="#3b2547" strokeWidth="2" />
          <rect x="156" y="146" width="52" height="30" fill="#1b2637" />
          <g fill="#5ff0c8" opacity="0.6">
            <rect x="164" y="152" width="20" height="3" />
            <rect x="164" y="160" width="30" height="3" />
            <rect x="164" y="168" width="14" height="3" />
          </g>
          <rect x="156" y="184" width="28" height="18" fill="#2d1c23" />
          <rect x="164" y="190" width="12" height="3" fill="#ff5fa8" />
          <circle cx="180" cy="204" r="6" fill="#c8b05a" />
          <rect x="218" y="138" width="68" height="74" fill="#120b17" stroke="#3b2547" strokeWidth="2" />
          <rect x="226" y="146" width="52" height="30" fill="#301c24" />
          <g fill="#ffb347" opacity="0.6">
            <rect x="234" y="154" width="8" height="8" />
            <rect x="246" y="158" width="8" height="8" />
            <rect x="258" y="150" width="8" height="8" />
          </g>
          <rect x="226" y="184" width="28" height="18" fill="#1b2a28" />
          <rect x="234" y="190" width="12" height="3" fill="#5ff0c8" />
          <circle cx="250" cy="204" r="6" fill="#5fa8d8" />
          <rect x="288" y="138" width="94" height="74" fill="#120b17" stroke="#3b2547" strokeWidth="2" />
          <rect x="296" y="146" width="78" height="30" fill="#241229" />
          <text x="335" y="166" textAnchor="middle" fill="#ff5fa8" fontSize="8" letterSpacing="2" fontFamily="ui-monospace, monospace">ARCADE</text>
          <rect x="296" y="184" width="38" height="18" fill="#1b2a28" />
          <rect x="340" y="184" width="34" height="18" fill="#2b1c24" />
          <circle cx="316" cy="204" r="6" fill="#d0a85c" />
          <circle cx="352" cy="204" r="6" fill="#c84e8a" />
        </g>
      </g>

      <g>
        <rect x="450" y="120" width="140" height="110" fill="#2b1634" stroke="#08050a" strokeWidth="4" />
        <rect x="460" y="130" width="120" height="20" fill="#140a19" />
        <text x="520" y="144" textAnchor="middle" fill="#5ff0c8" fontSize="8" letterSpacing="2" fontFamily="ui-monospace, monospace">MR ROBOT</text>
        <rect x="468" y="158" width="104" height="40" fill="#080c12" />
        <g fill="#5ff0c8" opacity="0.7">
          <rect x="476" y="166" width="24" height="4" />
          <rect x="476" y="174" width="42" height="4" />
          <rect x="476" y="182" width="16" height="4" />
        </g>
        <rect x="468" y="204" width="104" height="18" fill="#1a0e20" />
        <circle cx="482" cy="213" r="6" fill="#ff5fa8" />
        <circle cx="502" cy="213" r="6" fill="#5ff0c8" />
        <circle cx="522" cy="213" r="6" fill="#ffd166" />
        <circle cx="542" cy="213" r="6" fill="#7ee081" />
      </g>

      <g>
        <rect x="620" y="430" width="220" height="90" fill="#2b1b33" stroke="#08050a" strokeWidth="4" />
        <rect x="630" y="440" width="200" height="34" fill="#4b2f58" />
        <rect x="630" y="474" width="200" height="30" fill="#3a2345" />
        <rect x="620" y="472" width="16" height="44" fill="#1c1022" />
        <rect x="824" y="472" width="16" height="44" fill="#1c1022" />
        <rect x="646" y="446" width="56" height="22" fill="#3b2547" />
        <rect x="710" y="446" width="56" height="22" fill="#3b2547" />
        <rect x="774" y="446" width="42" height="22" fill="#3b2547" />
        <path d="M700 480 L724 500 L688 504 Z" fill="#d9a12c" opacity="0.5" />
        <rect x="760" y="506" width="34" height="10" fill="#b84966" opacity="0.75" />
        <path d="M660 490 Q680 484 700 490" stroke="#1b1021" strokeWidth="2" fill="none" />
      </g>

      <g>
        <rect x="770" y="140" width="130" height="80" fill="#23142b" stroke="#070409" strokeWidth="4" />
        <rect x="780" y="148" width="110" height="12" fill="#3a2345" />
        <rect x="786" y="166" width="42" height="30" fill="#3b1d2b" />
        <path d="M796 170 H818 L814 194 H800 Z" fill="#c84e66" />
        <rect x="792" y="160" width="30" height="8" fill="#e8dfc8" opacity="0.65" />
        <rect x="838" y="166" width="42" height="30" fill="#1b2a28" />
        <rect x="844" y="172" width="30" height="18" fill="#5ff0c8" opacity="0.35" />
        <rect x="780" y="206" width="110" height="6" fill="#3a2345" />
      </g>

      <g>
        <rect x="360" y="250" width="120" height="50" fill="#2b1634" stroke="#08050a" strokeWidth="3" />
        <rect x="368" y="258" width="104" height="30" fill="#1a0e20" />
        <g fill="#5ff0c8" opacity="0.6">
          <rect x="374" y="264" width="18" height="3" />
          <rect x="374" y="272" width="38" height="3" />
          <rect x="374" y="280" width="26" height="3" />
        </g>
        <rect x="380" y="300" width="10" height="24" fill="#1c1022" />
        <rect x="450" y="300" width="10" height="24" fill="#1c1022" />
      </g>

      <g>
        <rect x="560" y="300" width="80" height="100" fill="#1b1022" stroke="#08050a" strokeWidth="3" />
        <rect x="568" y="308" width="64" height="52" fill="#0a0e14" />
        <g fill="#ff5fa8" opacity="0.55">
          <rect x="574" y="316" width="22" height="4" />
          <rect x="574" y="324" width="44" height="4" />
          <rect x="574" y="332" width="30" height="4" />
          <rect x="574" y="340" width="48" height="4" />
        </g>
        <rect x="568" y="368" width="64" height="22" fill="#2b1a34" />
        <circle cx="584" cy="379" r="5" fill="#5ff0c8" />
        <circle cx="600" cy="379" r="5" fill="#ff5fa8" />
        <circle cx="616" cy="379" r="5" fill="#ffd166" />
      </g>

      <g fill="#5ff0c8" opacity="0.24">
        <rect x="40" y="120" width="880" height="2" />
        <rect x="40" y="558" width="880" height="2" />
      </g>
      <g fill="#ff5fa8" opacity="0.2">
        <rect x="100" y="560" width="180" height="2" />
        <rect x="620" y="560" width="120" height="2" />
      </g>

      <g>
        <rect x="900" y="238" width="60" height="144" fill="#2b1634" stroke="#6f3f7e" strokeWidth="3" />
        <rect x="906" y="246" width="48" height="128" fill="#1a0e20" />
        <rect x="912" y="254" width="36" height="112" fill="#100914" />
        <g fill="#b89dc4" opacity="0.35">
          <rect x="918" y="262" width="24" height="2" />
          <rect x="918" y="268" width="16" height="2" />
          <rect x="918" y="350" width="24" height="2" />
        </g>
        <circle cx="930" cy="310" r="3" fill="#5ff0c8" />
      </g>
    </Room>
  )
}

const ROOMS = {
  hello: Apartment,
  ecorp: Ecorp,
  allsafe: Allsafe,
  steel: SteelMountain,
  whiterose: WhiteRose,
  fsociety: Fsociety,
}

export function RoomBackdrop({ room }) {
  const Component = ROOMS[room]
  return Component ? <Component /> : null
}
