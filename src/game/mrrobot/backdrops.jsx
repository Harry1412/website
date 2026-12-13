// Scene backdrops. Each is an SVG painted at 1440x720 and cropped to fill the
// area above the floor line, so it lines up with the character sprites.
// Gradient ids are namespaced per scene because every backdrop is mounted at
// once in the same document.

const VIEW = { viewBox: '0 0 1440 720', preserveAspectRatio: 'xMidYMid slice' }

function Screen({ children, className = '' }) {
  return (
    <svg className={className} aria-hidden="true" {...VIEW}>
      {children}
    </svg>
  )
}

function Rain({ count = 44 }) {
  return (
    <g className="mr-rain">
      {Array.from({ length: count }, (_, i) => {
        const x = 806 + ((i * 97) % 508)
        const y = 80 + ((i * 61) % 360)
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - 4}
            y2={y + 20}
            stroke="#a9ddff"
            strokeOpacity="0.3"
            strokeWidth="1.3"
            style={{ animationDelay: `${-((i % 7) * 0.13)}s` }}
          />
        )
      })}
    </g>
  )
}

function Snow({ count = 70 }) {
  return (
    <g className="mr-snow">
      {Array.from({ length: count }, (_, i) => {
        const x = (i * 173 + 40) % 1440
        const y = (i * 97 + 20) % 700
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={1 + (i % 3) * 0.6}
            fill="#dff3ff"
            fillOpacity={0.35 + (i % 4) * 0.12}
            style={{
              animationDelay: `${-((i % 11) * 0.9)}s`,
              animationDuration: `${9 + (i % 5) * 2}s`,
            }}
          />
        )
      })}
    </g>
  )
}

function Apartment() {
  return (
    <Screen>
      <defs>
        <linearGradient id="ap-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1017" />
          <stop offset="1" stopColor="#0c1219" />
        </linearGradient>
        <linearGradient id="ap-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1c2a" />
          <stop offset="1" stopColor="#123044" />
        </linearGradient>
        <radialGradient id="ap-monitor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5ff0c8" stopOpacity="0.42" />
          <stop offset="1" stopColor="#5ff0c8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ap-lamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.24" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ap-glass">
          <rect x="794" y="72" width="532" height="384" />
        </clipPath>
      </defs>

      <rect width="1440" height="720" fill="url(#ap-wall)" />
      <g stroke="#ffffff" strokeOpacity="0.022" strokeWidth="1">
        {Array.from({ length: 19 }, (_, i) => (
          <line key={i} x1={i * 80} y1="0" x2={i * 80} y2="720" />
        ))}
      </g>

      {/* wall of paper, like a detective's bad dream */}
      <polyline
        points="56,196 128,158 214,178 292,138 372,166 438,132"
        stroke="#e8eef5"
        strokeOpacity="0.14"
        strokeWidth="1.5"
        fill="none"
      />
      {[
        [56, 140, -6],
        [138, 178, 4],
        [226, 128, -3],
        [310, 186, 6],
        [392, 134, -5],
      ].map(([x, y, rot], i) => (
        <g key={i} transform={`rotate(${rot} ${x + 32} ${y + 38})`}>
          <rect
            x={x}
            y={y}
            width="64"
            height="78"
            fill="#dfe7ee"
            fillOpacity="0.12"
          />
          <line x1={x + 10} y1={y + 18} x2={x + 54} y2={y + 18} stroke="#dfe7ee" strokeOpacity="0.28" strokeWidth="2" />
          <line x1={x + 10} y1={y + 30} x2={x + 44} y2={y + 30} stroke="#dfe7ee" strokeOpacity="0.2" strokeWidth="2" />
          <line x1={x + 10} y1={y + 42} x2={x + 50} y2={y + 42} stroke="#dfe7ee" strokeOpacity="0.2" strokeWidth="2" />
          <circle cx={x + 32} cy={y + 6} r="2.6" fill="#e05a5a" />
        </g>
      ))}

      {/* bookshelf */}
      <rect x="58" y="322" width="320" height="9" fill="#2a2019" />
      <g>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <rect
            key={i}
            x={70 + i * 27}
            y={258 + ((i * 11) % 34)}
            width={i % 3 === 0 ? 18 : 14}
            height={322 - (258 + ((i * 11) % 34))}
            fill={['#3c4b58', '#5a4a3a', '#3d4a3f', '#4a3d50'][i % 4]}
          />
        ))}
      </g>
      <rect x="58" y="366" width="320" height="7" fill="#221a14" />

      {/* window */}
      <rect x="780" y="58" width="560" height="412" rx="5" fill="#060b10" stroke="#1d2a36" strokeWidth="12" />
      <rect x="794" y="72" width="532" height="384" fill="url(#ap-window)" />
      <g clipPath="url(#ap-glass)">
        <circle cx="1204" cy="132" r="26" fill="#d8ecff" fillOpacity="0.16" />
        <circle cx="1204" cy="132" r="52" fill="#d8ecff" fillOpacity="0.05" />
        <g fill="#08131d">
          {[
            [800, 300, 70, 156],
            [866, 250, 54, 206],
            [918, 322, 78, 134],
            [994, 276, 46, 180],
            [1036, 312, 66, 144],
            [1100, 240, 58, 216],
            [1156, 296, 74, 160],
            [1228, 262, 48, 194],
            [1272, 320, 66, 136],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} />
          ))}
        </g>
        <g fill="#ffd27a" fillOpacity="0.5">
          {Array.from({ length: 40 }, (_, i) => (
            <rect
              key={i}
              x={808 + ((i * 47) % 500)}
              y={266 + ((i * 31) % 170)}
              width="4"
              height="5"
            />
          ))}
        </g>
        <Rain />
      </g>
      <rect x="1052" y="72" width="9" height="384" fill="#0e1a24" />
      <rect x="794" y="258" width="532" height="8" fill="#0e1a24" />

      {/* desk */}
      <rect x="506" y="510" width="500" height="16" rx="3" fill="#2b2019" />
      <rect x="506" y="510" width="500" height="5" fill="#3c2c21" />
      <rect x="530" y="526" width="13" height="112" fill="#201812" />
      <rect x="968" y="526" width="13" height="112" fill="#1b140f" />
      <rect x="700" y="558" width="132" height="82" rx="3" fill="#241b14" />
      <line x1="712" y1="578" x2="820" y2="578" stroke="#3a2b1f" strokeWidth="3" />
      <line x1="712" y1="598" x2="820" y2="598" stroke="#3a2b1f" strokeWidth="3" />
      <rect x="856" y="512" width="46" height="14" rx="2" fill="#18212a" />
      <rect x="642" y="522" width="150" height="12" rx="2" fill="#18212a" />
      <g stroke="#2b3a48" strokeWidth="1">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={650 + i * 11} y1="523" x2={650 + i * 11} y2="533" />
        ))}
      </g>

      {/* CRT */}
      <ellipse cx="730" cy="430" rx="250" ry="140" fill="url(#ap-monitor)" />
      <rect x="632" y="382" width="196" height="130" rx="10" fill="#0b1015" stroke="#1e2b36" strokeWidth="4" />
      <rect x="648" y="396" width="164" height="94" rx="4" fill="#092520" />
      <g fill="#5ff0c8" fillOpacity="0.6">
        <rect x="660" y="408" width="64" height="4" />
        <rect x="660" y="420" width="102" height="3" />
        <rect x="660" y="429" width="84" height="3" />
        <rect x="660" y="438" width="112" height="3" />
        <rect x="660" y="447" width="58" height="3" />
      </g>
      <rect x="660" y="466" width="7" height="10" fill="#5ff0c8" fillOpacity="0.85" />
      <g stroke="#2b3a48" strokeWidth="1" strokeOpacity="0.5">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="648" y1={402 + i * 11} x2="812" y2={402 + i * 11} />
        ))}
      </g>
      <rect x="716" y="512" width="26" height="10" fill="#111a22" />
      <path d="M742 520 Q770 542 804 534" stroke="#111a22" strokeWidth="4" fill="none" />

      {/* mug and steam */}
      <rect x="852" y="492" width="24" height="20" rx="3" fill="#c9c1b3" />
      <path d="M876 496 Q884 500 876 507" stroke="#c9c1b3" strokeWidth="3" fill="none" />
      <path d="M858 486 Q854 478 860 472 M866 486 Q862 476 868 470" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" fill="none" />

      {/* desk lamp */}
      <rect x="548" y="440" width="7" height="72" fill="#29323a" />
      <path d="M522 440 L582 440 L570 414 L534 414 Z" fill="#38424c" />
      <ellipse cx="552" cy="470" rx="90" ry="70" fill="url(#ap-lamp)" />
      <rect x="526" y="510" width="52" height="7" rx="3" fill="#29323a" />

      {/* radiator */}
      <g stroke="#1c2731" strokeWidth="4" fill="#111a22">
        <rect x="820" y="486" width="300" height="18" rx="3" />
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={832 + i * 23} y1="504" x2={832 + i * 23} y2="522" />
        ))}
      </g>
    </Screen>
  )
}

function ECorp() {
  return (
    <Screen>
      <defs>
        <linearGradient id="ec-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070a0e" />
          <stop offset="1" stopColor="#0c1118" />
        </linearGradient>
        <linearGradient id="ec-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081420" />
          <stop offset="1" stopColor="#123044" />
        </linearGradient>
        <linearGradient id="ec-door" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#161d25" />
          <stop offset="0.45" stopColor="#2b3540" />
          <stop offset="0.55" stopColor="#202932" />
          <stop offset="1" stopColor="#121820" />
        </linearGradient>
        <radialGradient id="ec-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#bcd6ea" stopOpacity="0.16" />
          <stop offset="0.55" stopColor="#9fc3dd" stopOpacity="0.05" />
          <stop offset="1" stopColor="#9fc3dd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ec-console" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#242c35" />
          <stop offset="1" stopColor="#0e141a" />
        </linearGradient>
        <clipPath id="ec-globe">
          <circle cx="720" cy="240" r="138" />
        </clipPath>
      </defs>

      <rect width="1440" height="720" fill="url(#ec-wall)" />
      <g stroke="#ffffff" strokeOpacity="0.03" strokeWidth="1">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={i * 120} y1="64" x2={i * 120} y2="720" />
        ))}
      </g>

      {/* ceiling */}
      <rect width="1440" height="64" fill="#05080c" />
      <g fill="#dff0ff" fillOpacity="0.2">
        <rect x="180" y="50" width="360" height="5" rx="2" />
        <rect x="680" y="50" width="240" height="5" rx="2" />
        <rect x="1060" y="50" width="300" height="5" rx="2" />
      </g>
      <g fill="#dff0ff" fillOpacity="0.035">
        <ellipse cx="360" cy="154" rx="220" ry="104" />
        <ellipse cx="800" cy="154" rx="180" ry="92" />
        <ellipse cx="1210" cy="154" rx="220" ry="104" />
      </g>

      {/* elevator bank */}
      <rect x="26" y="196" width="372" height="466" fill="#05080c" />
      <rect x="36" y="206" width="352" height="446" fill="#090d13" stroke="#1b232c" strokeWidth="2" />
      {[56, 186, 316].map((x, i) => (
        <g key={i}>
          <rect
            x={x}
            y="224"
            width="92"
            height="410"
            fill="url(#ec-door)"
            stroke="#2a333d"
            strokeWidth="1.5"
          />
          <line x1={x + 46} y1="224" x2={x + 46} y2="634" stroke="#05080c" strokeWidth="2" />
          <rect x={x + 28} y="246" width="38" height="18" fill="#05080b" />
          <text
            x={x + 47}
            y="260"
            textAnchor="middle"
            fill="#e7b978"
            fontSize="10"
            fontFamily="ui-monospace, monospace"
          >
            {42 + i}
          </text>
          <circle cx={x + 46} cy="296" r="3" fill="#e7b978" fillOpacity="0.75" />
          <rect x={x + 30} y="580" width="32" height="5" rx="2" fill="#313b46" />
        </g>
      ))}
      <text
        x="212"
        y="188"
        textAnchor="middle"
        fill="#8b99a8"
        fontSize="9"
        letterSpacing="6"
        fontFamily="ui-monospace, monospace"
      >
        EXECUTIVE
      </text>

      {/* E Corp emblem */}
      <ellipse cx="720" cy="258" rx="290" ry="210" fill="url(#ec-halo)" />
      <circle cx="720" cy="240" r="150" fill="#0a0f15" stroke="#28323d" strokeWidth="2" />
      <circle cx="720" cy="240" r="140" fill="none" stroke="#3c4753" strokeWidth="1.2" />
      <g clipPath="url(#ec-globe)" fill="none" stroke="#506072" strokeOpacity="0.5" strokeWidth="1.2">
        <ellipse cx="720" cy="240" rx="52" ry="138" />
        <ellipse cx="720" cy="240" rx="100" ry="138" />
        <ellipse cx="720" cy="240" rx="138" ry="52" />
        <ellipse cx="720" cy="240" rx="138" ry="96" />
        <line x1="582" y1="240" x2="858" y2="240" />
      </g>
      <text
        x="720"
        y="304"
        textAnchor="middle"
        fill="#c3cdd7"
        fillOpacity="0.9"
        fontSize="190"
        fontWeight="700"
        fontFamily="ui-monospace, monospace"
      >
        E
      </text>
      <path
        d="M600 158 A150 150 0 0 1 810 122"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.12"
        strokeWidth="2"
      />
      <text
        x="720"
        y="448"
        textAnchor="middle"
        fill="#93a1af"
        fontSize="26"
        letterSpacing="16"
        fontFamily="ui-monospace, monospace"
      >
        E CORP
      </text>
      <path d="M600 470 L840 470" stroke="#2c3641" strokeWidth="1" />

      {/* window wall */}
      <rect x="1004" y="84" width="400" height="430" fill="#060b10" stroke="#1e2833" strokeWidth="8" />
      <rect x="1016" y="96" width="376" height="406" fill="url(#ec-glass)" />
      <g fill="#08131d">
        <rect x="1028" y="316" width="58" height="186" />
        <rect x="1092" y="276" width="46" height="226" />
        <rect x="1144" y="336" width="72" height="166" />
        <rect x="1222" y="292" width="54" height="210" />
        <rect x="1282" y="326" width="48" height="176" />
        <rect x="1336" y="282" width="44" height="220" />
      </g>
      <g fill="#ffd27a" fillOpacity="0.4">
        {Array.from({ length: 34 }, (_, i) => (
          <rect key={i} x={1028 + ((i * 43) % 330)} y={288 + ((i * 31) % 160)} width="4" height="5" />
        ))}
      </g>
      <rect x="1140" y="96" width="8" height="406" fill="#16202a" />
      <rect x="1264" y="96" width="8" height="406" fill="#16202a" />
      <rect x="1016" y="286" width="376" height="7" fill="#16202a" />

      {/* reception console */}
      <rect x="1034" y="532" width="330" height="76" rx="4" fill="url(#ec-console)" />
      <rect x="1034" y="532" width="330" height="8" fill="#3a4550" />
      <rect x="1074" y="504" width="70" height="28" rx="3" fill="#0a1016" stroke="#2b3540" strokeWidth="2" />
      <rect x="1082" y="511" width="54" height="14" fill="#0d2621" />
      <text x="1109" y="522" textAnchor="middle" fill="#5ff0c8" fontSize="8" fontFamily="ui-monospace, monospace" opacity="0.7">
        E CORP
      </text>
      <circle cx="1109" cy="548" r="9" fill="none" stroke="#8b99a8" strokeOpacity="0.5" strokeWidth="1.5" />
      <text x="1109" y="552" textAnchor="middle" fill="#8b99a8" fontSize="10" fontFamily="ui-monospace, monospace">
        E
      </text>
      <rect x="1050" y="566" width="16" height="8" rx="2" fill="#e7b978" fillOpacity="0.5" />
      <ellipse cx="1108" cy="520" rx="150" ry="60" fill="#e7b978" fillOpacity="0.035" />

      {/* uplights */}
      <g fill="#cfe6fa" fillOpacity="0.06">
        <path d="M430 720 L470 420 L560 720 Z" />
        <path d="M880 720 L930 420 L1010 720 Z" />
      </g>
      <rect y="700" width="1440" height="20" fill="#05080c" />
    </Screen>
  )
}

export function ECorpColumns() {
  return (
    <Screen>
      <defs>
        <linearGradient id="ecn-col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#05080c" />
          <stop offset="0.55" stopColor="#18202a" />
          <stop offset="0.8" stopColor="#0d131a" />
          <stop offset="1" stopColor="#05080c" />
        </linearGradient>
      </defs>
      <g>
        <rect x="-50" y="0" width="160" height="720" fill="url(#ecn-col)" />
        <rect x="70" y="0" width="5" height="720" fill="#ffffff" fillOpacity="0.07" />
        <rect x="86" y="0" width="20" height="720" fill="#000000" fillOpacity="0.35" />
      </g>
      <g>
        <rect x="1360" y="0" width="160" height="720" fill="url(#ecn-col)" />
        <rect x="1360" y="0" width="5" height="720" fill="#ffffff" fillOpacity="0.06" />
        <rect x="1346" y="0" width="14" height="720" fill="#000000" fillOpacity="0.3" />
      </g>
    </Screen>
  )
}

function Allsafe() {
  return (
    <Screen>
      <defs>
        <linearGradient id="al-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#080d14" />
          <stop offset="1" stopColor="#0e151e" />
        </linearGradient>
        <linearGradient id="al-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1b28" />
          <stop offset="1" stopColor="#143449" />
        </linearGradient>
        <linearGradient id="al-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a86c8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#3a86c8" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="1440" height="720" fill="url(#al-wall)" />

      {/* glass curtain wall */}
      <rect x="0" y="34" width="1440" height="446" fill="url(#al-glass)" />
      <g fill="#081520">
        <rect x="20" y="272" width="96" height="208" />
        <rect x="126" y="238" width="72" height="242" />
        <rect x="208" y="300" width="110" height="180" />
        <rect x="328" y="252" width="66" height="228" />
        <rect x="404" y="286" width="118" height="194" />
        <rect x="532" y="220" width="84" height="260" />
        <rect x="626" y="308" width="104" height="172" />
        <rect x="740" y="262" width="70" height="218" />
        <rect x="820" y="294" width="112" height="186" />
        <rect x="942" y="230" width="82" height="250" />
        <rect x="1034" y="302" width="96" height="178" />
        <rect x="1140" y="256" width="76" height="224" />
        <rect x="1226" y="284" width="108" height="196" />
        <rect x="1344" y="244" width="76" height="236" />
      </g>
      <g fill="#ffd27a" fillOpacity="0.42">
        {Array.from({ length: 52 }, (_, i) => (
          <rect key={i} x={30 + ((i * 53) % 1380)} y={262 + ((i * 37) % 180)} width="3.5" height="4.5" />
        ))}
      </g>
      <g fill="#15222e">
        {[0, 180, 360, 540, 720, 900, 1080, 1260, 1440].map((x) => (
          <rect key={x} x={x} y="34" width="9" height="446" />
        ))}
        <rect x="0" y="218" width="1440" height="8" />
        <rect x="0" y="34" width="1440" height="10" />
      </g>

      {/* allsafe sign */}
      <g transform="translate(96 300)">
        <path d="M18 0 L36 8 V24 C36 36 28 44 18 48 C8 44 0 36 0 24 V8 Z" fill="none" stroke="#dfe9f3" strokeWidth="2.5" />
        <path d="M8 24 L15 31 L28 17" stroke="#5ff0c8" strokeWidth="2.5" fill="none" />
        <text x="56" y="32" fill="#e8f1f8" fontSize="28" letterSpacing="1" fontFamily="ui-monospace, monospace" fontWeight="700">
          allsafe
        </text>
        <text x="58" y="46" fill="#7f95a8" fontSize="8" letterSpacing="4" fontFamily="ui-monospace, monospace">
          CYBER SECURITY
        </text>
      </g>

      {/* ceiling lights */}
      {[300, 720, 1140].map((x) => (
        <g key={x}>
          <rect x={x - 120} y="14" width="240" height="7" rx="3" fill="#dfefff" fillOpacity="0.22" />
          <ellipse cx={x} cy="110" rx="210" ry="90" fill="#bcdcff" fillOpacity="0.035" />
        </g>
      ))}

      {/* whiteboard network diagram */}
      <rect x="944" y="104" width="356" height="224" rx="3" fill="#dfe7ee" fillOpacity="0.08" stroke="#c9d7e2" strokeOpacity="0.25" strokeWidth="3" transform="rotate(-1 1122 216)" />
      <g stroke="#9fd4e8" strokeOpacity="0.4" strokeWidth="1.6" transform="rotate(-1 1122 216)">
        <line x1="986" y1="156" x2="1060" y2="204" />
        <line x1="1060" y1="204" x2="1146" y2="164" />
        <line x1="1060" y1="204" x2="1094" y2="274" />
        <line x1="1146" y1="164" x2="1230" y2="212" />
        <line x1="1094" y1="274" x2="1206" y2="288" />
        <line x1="1230" y1="212" x2="1206" y2="288" />
      </g>
      <g fill="#0d1922" stroke="#9fd4e8" strokeOpacity="0.55" strokeWidth="1.5" transform="rotate(-1 1122 216)">
        <rect x="966" y="140" width="40" height="26" rx="2" />
        <rect x="1038" y="188" width="44" height="30" rx="2" />
        <rect x="1124" y="148" width="44" height="26" rx="2" />
        <rect x="1076" y="260" width="40" height="26" rx="2" />
        <rect x="1212" y="196" width="44" height="26" rx="2" />
        <rect x="1184" y="274" width="46" height="28" rx="2" />
      </g>
      <text x="960" y="122" fill="#c9d7e2" fillOpacity="0.55" fontSize="9" letterSpacing="3" fontFamily="ui-monospace, monospace">
        THREAT MODEL v4
      </text>

      {/* desks */}
      {[
        [110, 508, 330],
        [494, 508, 330],
        [878, 508, 330],
      ].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height="12" rx="2" fill="#39434f" />
          <rect x={x + 18} y={y + 12} width="10" height="96" fill="#232c36" />
          <rect x={x + w - 30} y={y + 12} width="10" height="96" fill="#1e262f" />
          <rect x={x + 90} y={y - 92} width="120" height="76" rx="4" fill="#0d141b" stroke="#33414f" strokeWidth="3" />
          <rect x={x + 99} y={y - 84} width="102" height="56" fill="url(#al-screen)" />
          <g fill="#7fc4ff" fillOpacity="0.5">
            <rect x={x + 106} y={y - 76} width="42" height="3" />
            <rect x={x + 106} y={y - 68} width="62" height="2" />
            <rect x={x + 106} y={y - 62} width="50" height="2" />
            <rect x={x + 106} y={y - 56} width="70" height="2" />
          </g>
          <rect x={x + 130} y={y - 16} width="42" height="6" fill="#202832" />
          <rect x={x + 84} y={y + 8} width="132" height="9" rx="2" fill="#1a222b" />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={x + 96 + k * 42} y={y + 14} width="34" height="4" rx="2" fill="#2c3742" />
          ))}
          {/* chair */}
          <rect x={x + 170} y={y + 44} width="52" height="58" rx="8" fill="#151d25" />
          <rect x={x + 178} y={y + 36} width="36" height="22" rx="5" fill="#1c2630" />
          <rect x={x + 192} y={y + 102} width="8" height="22" fill="#161e26" />
          <rect x={x + 178} y={y + 122} width="36" height="5" rx="2" fill="#121920" />
        </g>
      ))}

      {/* plant */}
      <rect x="1330" y="508" width="46" height="40" rx="3" fill="#1b252d" />
      <g stroke="#33544a" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M1352 508 Q1342 470 1354 440" />
        <path d="M1352 508 Q1366 472 1378 458" />
        <path d="M1352 508 Q1330 482 1324 460" />
        <path d="M1352 508 Q1352 470 1344 448" />
      </g>
      <ellipse cx="1354" cy="440" rx="10" ry="5" fill="#33544a" transform="rotate(-30 1354 440)" />
      <ellipse cx="1378" cy="458" rx="10" ry="5" fill="#33544a" transform="rotate(20 1378 458)" />
      <ellipse cx="1324" cy="460" rx="10" ry="5" fill="#33544a" transform="rotate(-35 1324 460)" />
    </Screen>
  )
}

function SteelMountain() {
  return (
    <Screen>
      <defs>
        <linearGradient id="sm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040a13" />
          <stop offset="1" stopColor="#0c1a28" />
        </linearGradient>
        <linearGradient id="sm-building" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b131c" />
          <stop offset="1" stopColor="#070d14" />
        </linearGradient>
        <radialGradient id="sm-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d8ecff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#d8ecff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sm-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe4ff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#bfe4ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sm-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <rect width="1440" height="720" fill="url(#sm-sky)" />
      <circle cx="1138" cy="112" r="90" fill="url(#sm-moon)" />
      <circle cx="1138" cy="112" r="28" fill="#c9e2f6" fillOpacity="0.35" />
      <g fill="#d8ecff">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i * 211 + 60) % 1440} cy={(i * 83 + 20) % 320} r={i % 4 === 0 ? 1.4 : 0.9} fillOpacity={0.25 + (i % 5) * 0.1} />
        ))}
      </g>

      {/* ridges */}
      <path d="M0 372 L110 306 L210 356 L330 274 L440 344 L560 292 L700 366 L820 300 L940 354 L1080 282 L1200 352 L1320 300 L1440 360 L1440 560 L0 560 Z" fill="#081320" />
      <path d="M0 430 L160 372 L300 424 L470 350 L620 428 L790 368 L960 432 L1120 362 L1290 428 L1440 380 L1440 620 L0 620 Z" fill="#0a1725" />

      {/* facility */}
      <g>
        <rect x="456" y="268" width="496" height="332" fill="url(#sm-building)" />
        <rect x="456" y="268" width="496" height="14" fill="#16232f" />
        <rect x="472" y="252" width="120" height="18" fill="#101a24" />
        <rect x="800" y="240" width="70" height="30" fill="#101a24" />
        <rect x="824" y="204" width="20" height="40" fill="#0c151e" />
        <circle cx="834" cy="198" r="4" fill="#ff5a5a" fillOpacity="0.8" />
        {Array.from({ length: 6 }, (_, r) => (
          <g key={r}>
            {Array.from({ length: 16 }, (_, c) => (
              <rect
                key={c}
                x={482 + c * 28}
                y={306 + r * 42}
                width="20"
                height="17"
                fill={(r * 7 + c * 3) % 5 === 0 ? '#ffd27a' : '#1c3448'}
                fillOpacity={(r * 7 + c * 3) % 5 === 0 ? 0.55 : 0.8}
              />
            ))}
          </g>
        ))}
        <text x="704" y="294" textAnchor="middle" fill="#8fb4cc" fontSize="10" letterSpacing="5" fontFamily="ui-monospace, monospace">
          STEEL MOUNTAIN
        </text>
        <rect x="932" y="300" width="20" height="300" fill="#0b131b" />
        <rect x="456" y="586" width="496" height="14" fill="#0d1720" />
      </g>

      {/* cooling towers */}
      {[
        [292, 338, 104],
        [1064, 352, 88],
      ].map(([x, y, w], i) => (
        <g key={i}>
          <path d={`M${x} ${y} L${x + w} ${y} L${x + w - 14} ${y + 190} L${x + 14} ${y + 190} Z`} fill="#0a131c" />
          <ellipse cx={x + w / 2} cy={y + 190} rx={w / 2 - 14} ry="10" fill="#0a131c" />
          <ellipse cx={x + w / 2} cy={y + 4} rx={w / 2} ry="12" fill="#0e1a24" />
          <ellipse cx={x + w / 2} cy={y + 4} rx={w / 2 - 8} ry="8" fill="#060d14" />
          <g fill="#c9dcea" fillOpacity="0.055">
            <ellipse cx={x + w / 2} cy={y - 26} rx={w * 0.5} ry="20" />
            <ellipse cx={x + w / 2 + 8} cy={y - 58} rx={w * 0.36} ry="16" />
            <ellipse cx={x + w / 2 - 10} cy={y - 88} rx={w * 0.24} ry="12" />
          </g>
        </g>
      ))}

      {/* floodlights */}
      {[
        [210, 430, 250],
        [1250, 466, 234],
      ].map(([x, y, top], i) => (
        <g key={i}>
          <rect x={x - 4} y={y} width="8" height="200" fill="#111b25" />
          <rect x={x - 26} y={y - 6} width="52" height="10" rx="2" fill="#1a2835" />
          <circle cx={x} cy={y} r="6" fill="#dff3ff" fillOpacity="0.7" />
          <path d={`M${x - 10} ${y + 4} L${x - 120} 720 L${x + 120} 720 L${x + 10} ${y + 4} Z`} fill="url(#sm-beam)" />
        </g>
      ))}

      {/* thermostat easter egg */}
      <g>
        <rect x="176" y="512" width="8" height="120" fill="#15202b" />
        <rect x="152" y="470" width="56" height="48" rx="4" fill="#0d161f" stroke="#2c4054" strokeWidth="2" />
        <rect x="160" y="478" width="40" height="24" rx="2" fill="#06110d" />
        <text x="180" y="496" textAnchor="middle" fill="#5ff0c8" fontSize="13" fontFamily="ui-monospace, monospace">
          72°F
        </text>
        <circle cx="180" cy="510" r="3" fill="#5ff0c8" fillOpacity="0.6" />
      </g>

      {/* fence */}
      <g stroke="#5d7b91" strokeOpacity="0.35" strokeWidth="2">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <line key={i} x1={i * 130} y1="556" x2={i * 130} y2="650" />
        ))}
        <line x1="0" y1="556" x2="1440" y2="556" />
        <line x1="0" y1="650" x2="1440" y2="650" />
        <line x1="0" y1="586" x2="1440" y2="586" />
        <line x1="0" y1="618" x2="1440" y2="618" />
      </g>
      <path d="M0 538 L1440 538" stroke="#2c4154" strokeWidth="5" />
      <g stroke="#5d7b91" strokeOpacity="0.3" strokeWidth="1">
        {Array.from({ length: 36 }, (_, i) => (
          <line key={i} x1={i * 40} y1="538" x2={i * 40} y2="552" />
        ))}
      </g>

      <Snow />
      <rect y="560" width="1440" height="160" fill="url(#sm-snow)" />
    </Screen>
  )
}

function Clock({ cx, cy, r, hour, minute }) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const hourAngle = ((hour % 12) + minute / 60) * 30 - 90
  const minuteAngle = minute * 6 - 90
  const hourRad = toRad(hourAngle)
  const minuteRad = toRad(minuteAngle)
  const hourX = cx + Math.cos(hourRad) * r * 0.46
  const hourY = cy + Math.sin(hourRad) * r * 0.46
  const minuteX = cx + Math.cos(minuteRad) * r * 0.68
  const minuteY = cy + Math.sin(minuteRad) * r * 0.68
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#e9dfc8" stroke="#8a6a3a" strokeWidth={Math.max(2, r * 0.06)} />
      <circle cx={cx} cy={cy} r={r * 0.87} fill="none" stroke="#c9b48d" strokeWidth="1" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy - r * 0.84}
          x2={cx}
          y2={cy - r * 0.73}
          stroke="#5a4430"
          strokeWidth={Math.max(1, r * 0.03)}
          transform={`rotate(${i * 30} ${cx} ${cy})`}
        />
      ))}
      <line x1={cx} y1={cy} x2={hourX} y2={hourY} stroke="#2a1a18" strokeWidth={Math.max(2, r * 0.07)} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={minuteX} y2={minuteY} stroke="#2a1a18" strokeWidth={Math.max(1.4, r * 0.04)} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={Math.max(2, r * 0.06)} fill="#2a1a18" />
    </g>
  )
}

function WhiteRose() {
  return (
    <Screen>
      <defs>
        <linearGradient id="wr-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d0b10" />
          <stop offset="0.55" stopColor="#16090d" />
          <stop offset="1" stopColor="#0e0608" />
        </linearGradient>
        <linearGradient id="wr-drape" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2d0a11" />
          <stop offset="0.55" stopColor="#541522" />
          <stop offset="1" stopColor="#24080e" />
        </linearGradient>
        <radialGradient id="wr-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f0cf9a" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="#b98a52" stopOpacity="0.05" />
          <stop offset="1" stopColor="#b98a52" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wr-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a2a22" />
          <stop offset="1" stopColor="#1c0d0c" />
        </linearGradient>
      </defs>

      <rect width="1440" height="720" fill="url(#wr-wall)" />
      <g stroke="#b28a4f" strokeOpacity="0.18" strokeWidth="1.5">
        {[160, 480, 960, 1280].map((x) => (
          <line key={x} x1={x} y1="110" x2={x} y2="720" />
        ))}
        <line x1="0" y1="110" x2="1440" y2="110" />
        <line x1="0" y1="560" x2="1440" y2="560" />
      </g>

      {/* pendant light */}
      <line x1="720" y1="0" x2="720" y2="62" stroke="#8a6a3a" strokeWidth="2" />
      <path d="M690 82 Q720 100 750 82" stroke="#b28a4f" strokeWidth="3" fill="none" />
      <path d="M680 82 L760 82" stroke="#b28a4f" strokeWidth="3" />
      {[688, 720, 752].map((x) => (
        <g key={x}>
          <line x1={x} y1="82" x2={x} y2="104" stroke="#8a6a3a" strokeWidth="1.5" />
          <circle cx={x} cy="109" r="5" fill="#f5d9a0" />
          <circle cx={x} cy="109" r="16" fill="#f5d9a0" fillOpacity="0.06" />
        </g>
      ))}
      <ellipse cx="720" cy="270" rx="350" ry="240" fill="url(#wr-halo)" />

      {/* clock panels */}
      <rect x="540" y="132" width="360" height="330" fill="#12070a" stroke="#b28a4f" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="556" y="148" width="328" height="298" fill="none" stroke="#b28a4f" strokeOpacity="0.15" strokeWidth="1" />
      <Clock cx={720} cy={250} r={92} hour={10} minute={10} />
      <text x="720" y="446" textAnchor="middle" fill="#b28a4f" fillOpacity="0.65" fontSize="10" letterSpacing="8" fontFamily="ui-monospace, monospace">
        ALWAYS ON TIME
      </text>

      <g>
        <rect x="236" y="150" width="180" height="250" fill="#12070a" stroke="#b28a4f" strokeOpacity="0.2" />
        <Clock cx={326} cy={210} r={42} hour={3} minute={0} />
        <Clock cx={326} cy={320} r={30} hour={7} minute={45} />
      </g>
      <g>
        <rect x="1040" y="150" width="180" height="250" fill="#12070a" stroke="#b28a4f" strokeOpacity="0.2" />
        <Clock cx={1130} cy={210} r={42} hour={4} minute={30} />
        <Clock cx={1130} cy={320} r={30} hour={9} minute={5} />
      </g>

      {/* drapery */}
      <path d="M0 0 H150 L132 720 H0 Z" fill="url(#wr-drape)" />
      <path d="M18 0 Q45 240 26 720 M62 0 Q88 260 70 720 M106 0 Q128 250 114 720" stroke="#1e070b" strokeOpacity="0.6" strokeWidth="10" fill="none" />
      <path d="M1440 0 H1300 L1316 720 H1440 Z" fill="url(#wr-drape)" />
      <path d="M1418 0 Q1390 240 1412 720 M1372 0 Q1346 260 1364 720 M1328 0 Q1308 250 1320 720" stroke="#1e070b" strokeOpacity="0.6" strokeWidth="10" fill="none" />

      {/* tea table */}
      <g>
        <rect x="238" y="586" width="228" height="12" rx="2" fill="url(#wr-wood)" />
        <rect x="256" y="598" width="9" height="122" fill="#2a1712" />
        <rect x="438" y="598" width="9" height="122" fill="#24130f" />
        <ellipse cx="352" cy="582" rx="36" ry="7" fill="#0c0708" opacity="0.6" />
        <ellipse cx="352" cy="564" rx="26" ry="18" fill="#d8cbb2" />
        <path d="M326 560 Q312 548 326 542" stroke="#d8cbb2" strokeWidth="5" fill="none" />
        <path d="M378 562 Q392 552 380 544" stroke="#d8cbb2" strokeWidth="4" fill="none" />
        <rect x="342" y="540" width="20" height="5" rx="2" fill="#b28a4f" />
        <ellipse cx="410" cy="576" rx="15" ry="4" fill="#c9b48d" />
        <path d="M400 564 L414 564 L412 575 L402 575 Z" fill="#e9dfc8" />
        <path d="M414 566 Q420 568 415 572" stroke="#e9dfc8" strokeWidth="2" fill="none" />
        <path d="M404 558 Q400 550 405 544 M409 558 Q405 550 410 544" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" fill="none" />
      </g>

      {/* grandfather clock */}
      <g>
        <rect x="1110" y="372" width="140" height="348" rx="4" fill="#2a1712" stroke="#b28a4f" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M1104 372 Q1180 322 1256 372 Z" fill="#3a2118" />
        <Clock cx={1180} cy={446} r={38} hour={11} minute={59} />
        <rect x="1130" y="504" width="100" height="170" fill="#10090a" stroke="#b28a4f" strokeOpacity="0.2" />
        <line x1="1180" y1="510" x2="1180" y2="640" stroke="#8a6a3a" strokeWidth="2" />
        <circle cx="1180" cy="646" r="15" fill="#8a6a3a" />
        <circle cx="1180" cy="646" r="10" fill="#c9a96a" />
        <rect x="1120" y="680" width="120" height="40" fill="#22120e" />
      </g>

      {/* wall sconces */}
      {[520, 930].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="330" width="8" height="34" fill="#8a6a3a" />
          <path d={`M${x - 18} 330 L${x + 18} 330 L${x + 12} 316 L${x - 12} 316 Z`} fill="#b28a4f" />
          <ellipse cx={x} cy="304" rx="30" ry="18" fill="#f5d9a0" fillOpacity="0.08" />
          <circle cx={x} cy="316" r="4" fill="#f5d9a0" />
        </g>
      ))}

      <rect y="696" width="1440" height="24" fill="#090405" />
    </Screen>
  )
}

function Fsociety() {
  return (
    <Screen>
      <defs>
        <linearGradient id="fs-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0710" />
          <stop offset="1" stopColor="#120b1a" />
        </linearGradient>
        <linearGradient id="fs-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3de0ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3de0ff" stopOpacity="0" />
        </linearGradient>
        <filter id="fs-glow-pink" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="fs-glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="1440" height="720" fill="url(#fs-wall)" />
      <g stroke="#ffffff" strokeOpacity="0.025" strokeWidth="1">
        {Array.from({ length: 25 }, (_, i) => (
          <line key={i} x1={i * 60} y1="0" x2={i * 60} y2="720" />
        ))}
      </g>

      {/* neon sign */}
      <g filter="url(#fs-glow-pink)" opacity="0.95">
        <text x="720" y="228" textAnchor="middle" fill="#ff5fa8" fontSize="66" letterSpacing="12" fontFamily="ui-monospace, monospace" fontWeight="700">
          FUN SOCIETY
        </text>
        <text x="720" y="262" textAnchor="middle" fill="#ff9ec7" fontSize="13" letterSpacing="14" fontFamily="ui-monospace, monospace">
          ARCADE · 24 HRS
        </text>
      </g>
      <path d="M470 282 L970 282" stroke="#3de0ff" strokeOpacity="0.5" strokeWidth="2" filter="url(#fs-glow-cyan)" />
      <g stroke="#ff5fa8" strokeOpacity="0.28" strokeWidth="2">
        <line x1="252" y1="148" x2="252" y2="290" />
        <line x1="1188" y1="148" x2="1188" y2="290" />
      </g>

      {/* fsociety mask */}
      <g transform="translate(232 300) rotate(-4)">
        <path d="M0 0 C-78 0 -92 62 -86 106 C-80 154 -44 186 0 186 C44 186 80 154 86 106 C92 62 78 0 0 0 Z" fill="#e9e6dc" fillOpacity="0.9" />
        <path d="M-58 74 C-42 58 -18 58 -4 72 C-14 94 -46 96 -58 74 Z" fill="#0b0710" />
        <path d="M58 74 C42 58 18 58 4 72 C14 94 46 96 58 74 Z" fill="#0b0710" />
        <path d="M-34 128 Q0 154 34 128" stroke="#0b0710" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M-20 108 L-12 114 M20 108 L12 114" stroke="#0b0710" strokeWidth="2" strokeOpacity="0.5" />
        <path d="M-86 60 Q-64 84 -54 90 M84 116 Q62 134 44 140" stroke="#0b0710" strokeOpacity="0.18" strokeWidth="1.5" fill="none" />
        <text x="0" y="216" textAnchor="middle" fill="#ff5fa8" fontSize="22" letterSpacing="7" fontFamily="ui-monospace, monospace" opacity="0.75">
          fsociety
        </text>
      </g>

      {/* arcade cabinets */}
      {[
        [380, 452, '#3de0ff'],
        [536, 470, '#ff5fa8'],
        [1030, 466, '#ffd166'],
        [1186, 450, '#8d7bff'],
      ].map(([x, y, color], i) => (
        <g key={i}>
          <rect x={x} y={y} width="126" height={720 - y} rx="4" fill="#0a0a0f" stroke="#1b1a24" strokeWidth="2" />
          <rect x={x + 8} y={y + 8} width="110" height="30" rx="2" fill={color} fillOpacity="0.22" stroke={color} strokeOpacity="0.5" />
          <text x={x + 63} y={y + 28} textAnchor="middle" fill={color} fontSize="9" letterSpacing="2" fontFamily="ui-monospace, monospace">
            {['MR. ROBOT', 'EVIL CORP', 'ARCADE', 'FSOCIETY'][i]}
          </text>
          <rect x={x + 16} y={y + 48} width="94" height="76" rx="3" fill="#05070a" stroke="#272633" strokeWidth="2" />
          <rect x={x + 22} y={y + 54} width="82" height="64" fill="url(#fs-screen)" opacity={0.5 + (i % 3) * 0.2} />
          <g fill={color} fillOpacity="0.55">
            <rect x={x + 30} y={y + 66} width="16" height="6" />
            <rect x={x + 52} y={y + 78} width="24" height="6" />
            <rect x={x + 42} y={y + 92} width="34" height="6" />
            <rect x={x + 70} y={y + 62} width="10" height="10" />
          </g>
          <rect x={x + 10} y={y + 138} width="106" height="26" rx="3" fill="#15141c" />
          <circle cx={x + 36} cy={y + 151} r="5" fill="#e04a5f" />
          <rect x={x + 58} y={y + 147} width="14" height="8" rx="2" fill="#3a3846" />
          <rect x={x + 78} y={y + 147} width="14" height="8" rx="2" fill="#3a3846" />
          <rect x={x + 8} y={y + 178} width="110" height={720 - y - 178} fill="#0b0a10" />
          <line x1={x + 8} y1={y + 178} x2={x + 118} y2={y + 178} stroke="#24222d" strokeWidth="2" />
        </g>
      ))}

      {/* CRT on a crate */}
      <rect x="700" y="566" width="132" height="154" fill="#1a1410" />
      <rect x="712" y="580" width="108" height="46" fill="#0c0705" />
      <rect x="680" y="494" width="172" height="104" rx="10" fill="#17151b" stroke="#2b2833" strokeWidth="4" />
      <rect x="694" y="506" width="144" height="78" rx="6" fill="#08120f" />
      <g stroke="#5ff0c8" strokeOpacity="0.22" strokeWidth="1">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="694" y1={512 + i * 9} x2="838" y2={512 + i * 9} />
        ))}
      </g>
      <text x="766" y="548" textAnchor="middle" fill="#5ff0c8" fontSize="13" letterSpacing="4" fontFamily="ui-monospace, monospace" opacity="0.75">
        PLAY
      </text>
      <rect x="746" y="598" width="14" height="10" fill="#2a2630" />

      {/* string lights */}
      <path d="M0 42 Q360 96 720 48 Q1080 0 1440 60" stroke="#3a3346" strokeWidth="1.5" fill="none" />
      {Array.from({ length: 30 }, (_, i) => {
        const x = 24 + i * 48
        const y = 46 + Math.sin(i * 0.6) * 16
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.6"
            fill={['#ffd166', '#ff5fa8', '#3de0ff'][i % 3]}
            fillOpacity="0.85"
          />
        )
      })}

      {/* floor mess */}
      <g fill="#2b2233">
        <rect x="116" y="662" width="70" height="14" rx="2" transform="rotate(-8 151 669)" />
        <rect x="900" y="674" width="90" height="12" rx="2" transform="rotate(5 945 680)" />
        <rect x="1260" y="656" width="54" height="16" rx="2" transform="rotate(-4 1287 664)" />
      </g>
    </Screen>
  )
}

export const BACKDROPS = {
  hello: <Apartment />,
  ecorp: <ECorp />,
  allsafe: <Allsafe />,
  steel: <SteelMountain />,
  whiterose: <WhiteRose />,
  fsociety: <Fsociety />,
}

export const NEAR_LAYERS = {
  ecorp: <ECorpColumns />,
}
