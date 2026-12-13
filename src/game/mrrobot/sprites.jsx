// Hand-drawn vector cast. Everything is built from simple shapes so the game
// ships without image assets and scales cleanly at any viewport size.
// Canvas is 120x240 with feet resting at y=236.

function Shell({ children, className = '' }) {
  return (
    <svg
      className={`mr-sprite ${className}`}
      viewBox="0 0 120 240"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

function Elliot() {
  return (
    <Shell>
      <rect x="44" y="164" width="14" height="62" rx="4" fill="#222b37" />
      <rect x="61" y="164" width="14" height="62" rx="4" fill="#1c2430" />
      <rect x="39" y="222" width="24" height="13" rx="4" fill="#0a0d12" />
      <rect x="59" y="222" width="24" height="13" rx="4" fill="#080b0f" />
      <path
        d="M33 96 C36 82 84 82 87 96 L91 174 C74 182 46 182 29 174 Z"
        fill="#131922"
      />
      <path
        d="M36 102 C28 122 31 143 41 152"
        stroke="#131922"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M84 102 C92 122 89 143 79 152"
        stroke="#1a222d"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="42" cy="152" rx="4" ry="3" fill="#b98f6d" />
      <ellipse cx="78" cy="152" rx="4" ry="3" fill="#b98f6d" />
      <path
        d="M43 144 Q60 150 77 144 L74 171 Q60 177 46 171 Z"
        fill="#0f141b"
      />
      <path
        d="M44 96 L38 151"
        stroke="#202a36"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M55 104 L53 128 M65 104 L67 124"
        stroke="#33414f"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M30 100 C26 44 94 44 90 100 C74 112 46 112 30 100 Z"
        fill="#1b2431"
      />
      <path
        d="M36 98 C34 54 86 54 84 98 C70 106 50 106 36 98 Z"
        fill="#0b1016"
      />
      <ellipse cx="60" cy="68" rx="16.5" ry="19.5" fill="#c9a07c" />
      <path
        d="M43 61 C45 46 55 42 62 44 C72 45 77 52 78 62 C72 55 65 52 58 53 C51 54 46 57 43 61 Z"
        fill="#0b0e13"
      />
      <ellipse cx="53" cy="67" rx="2.3" ry="2.7" fill="#07090c" />
      <ellipse cx="67" cy="67" rx="2.3" ry="2.7" fill="#07090c" />
      <path
        d="M48.5 73 Q53 75 57 73 M63 73 Q67 75 71.5 73"
        stroke="#8f6b52"
        strokeWidth="1"
        strokeOpacity="0.55"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M58 74 L59 78"
        stroke="#9c7659"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M55 81 Q60 83 65 81"
        stroke="#8e6a51"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </Shell>
  )
}

function Price() {
  return (
    <Shell>
      <rect x="41" y="224" width="25" height="13" rx="4" fill="#080b0f" />
      <rect x="60" y="224" width="25" height="13" rx="4" fill="#06090c" />
      <rect x="44" y="164" width="15" height="62" rx="3" fill="#1a1f27" />
      <rect x="61" y="164" width="15" height="62" rx="3" fill="#161b22" />
      <path
        d="M31 94 Q60 82 89 94 L91 172 Q60 181 29 172 Z"
        fill="#1e242d"
      />
      <path d="M52 92 L68 92 L65 166 L55 166 Z" fill="#e8edf2" />
      <path
        d="M57 94 L63 94 L62 148 L60 157 L58 148 Z"
        fill="#6e2433"
      />
      <path d="M57 94 L60 100 L63 94 Z" fill="#8c3141" />
      <path
        d="M52 92 L60 120 L44 100 Z M68 92 L60 120 L76 100 Z"
        fill="#171d25"
      />
      <path d="M72 128 L82 124 L80 133 Z" fill="#dbe2e8" />
      <path
        d="M34 102 C28 122 32 144 42 156"
        stroke="#1e242d"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="42" cy="158" rx="4.5" ry="4" fill="#d2a883" />
      <path
        d="M86 102 C92 120 92 136 88 146"
        stroke="#1e242d"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="88" cy="149" rx="4.5" ry="4" fill="#d2a883" />
      <path d="M83 137 L93 137" stroke="#b08a3e" strokeWidth="2" />
      <path
        d="M80 149 L97 149 L95 168 Q88.5 172 82 168 Z"
        fill="#d7b56f"
        fillOpacity="0.28"
        stroke="#e6d5a8"
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />
      <path
        d="M80.8 157 Q88.5 160 96.2 157 L95 167 Q88.5 171 82 167 Z"
        fill="#b5762f"
        fillOpacity="0.55"
      />
      <rect x="83" y="151" width="5" height="4" rx="1" fill="#f3e6c8" fillOpacity="0.5" transform="rotate(-8 85 153)" />
      <rect x="55" y="84" width="10" height="10" fill="#d2a883" />
      <ellipse cx="60" cy="60" rx="16.5" ry="19" fill="#d2a883" />
      <path
        d="M42 54 C44 34 76 32 78 52 C80 61 75 62 72 54 C68 43 52 43 48 54 C45 62 41 61 42 54 Z"
        fill="#b9bdc3"
      />
      <path
        d="M42 52 C48 42 54 39 60 39 C66 39 72 42 78 52 L78 57 C71 48 49 48 42 57 Z"
        fill="#d3d6da"
      />
      <path
        d="M44 56 Q49 50 54 52 M76 56 Q71 50 66 52"
        stroke="#8d9298"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="53" cy="61" rx="2" ry="2.3" fill="#20252b" />
      <ellipse cx="67" cy="61" rx="2" ry="2.3" fill="#20252b" />
      <path
        d="M47 68 Q53 65 57 68 M63 68 Q67 65 73 68"
        stroke="#b58b6a"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M56 73 Q60 74 64 73"
        stroke="#b58b6a"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M54 81 Q60 79 66 81"
        stroke="#9c5f56"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M45 76 Q50 70 57 72 M75 76 Q70 70 63 72"
        stroke="#b58b6a"
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M48 89 Q60 95 72 89"
        stroke="#e8edf2"
        strokeWidth="1.4"
        fill="none"
      />
    </Shell>
  )
}

function Angela() {
  return (
    <Shell>
      <path
        d="M46 232 L52 232 L56 220 L50 220 Z"
        fill="#11151c"
      />
      <path
        d="M68 232 L74 232 L70 220 L64 220 Z"
        fill="#0d1117"
      />
      <rect x="47" y="172" width="8" height="52" rx="3" fill="#cfa47f" />
      <rect x="65" y="172" width="8" height="52" rx="3" fill="#c69b77" />
      <path d="M40 148 L80 148 L86 178 L34 178 Z" fill="#222a38" />
      <path
        d="M32 94 Q60 82 88 94 L87 152 Q60 162 33 152 Z"
        fill="#2b3548"
      />
      <path
        d="M52 88 L68 88 L66 150 L54 150 Z"
        fill="#e9eef4"
      />
      <path
        d="M52 88 L60 118 L47 98 Z M68 88 L60 118 L73 98 Z"
        fill="#232c3d"
      />
      <rect x="56" y="82" width="8" height="11" fill="#cfa47f" />
      <path
        d="M36 104 C32 122 38 134 50 136"
        stroke="#2b3548"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M84 104 C88 122 82 134 70 136"
        stroke="#242e40"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="50" cy="136" rx="4.5" ry="3.5" fill="#d3a883" />
      <ellipse cx="70" cy="136" rx="4.5" ry="3.5" fill="#d3a883" />
      <ellipse cx="60" cy="62" rx="15.5" ry="18" fill="#d3a883" />
      <path
        d="M39 66 C36 40 48 32 60 32 C74 32 84 42 81 66 L80 86 C77 92 71 88 71 82 L72 62 C72 50 66 46 60 46 C54 46 47 50 47 62 L48 82 C48 88 42 92 39 86 Z"
        fill="#d9b26a"
      />
      <path
        d="M43 66 Q52 57 60 60 Q70 56 78 66 Q72 52 60 50 Q49 52 43 66 Z"
        fill="#c99f55"
      />
      <ellipse cx="53" cy="64" rx="2.2" ry="2.6" fill="#1d242d" />
      <ellipse cx="67" cy="64" rx="2.2" ry="2.6" fill="#1d242d" />
      <path
        d="M49 70 Q53 71.5 57 70 M63 70 Q67 71.5 71 70"
        stroke="#b07d5c"
        strokeWidth="0.9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M56 74 Q60 75 64 74"
        stroke="#b07d5c"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M56 80 Q60 82 64 80"
        stroke="#9c5f56"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="43" cy="70" r="1.7" fill="#e8c26a" />
      <circle cx="77" cy="70" r="1.7" fill="#e8c26a" />
      <rect x="36" y="146" width="48" height="3" fill="#1b2330" />
    </Shell>
  )
}

function Tyrell() {
  return (
    <Shell>
      <rect x="43" y="222" width="25" height="13" rx="4" fill="#0b0e13" />
      <rect x="60" y="222" width="25" height="13" rx="4" fill="#090c10" />
      <rect x="45" y="164" width="15" height="62" rx="3" fill="#1b2230" />
      <rect x="61" y="164" width="15" height="62" rx="3" fill="#171e2a" />
      <path
        d="M32 94 Q60 82 88 94 L90 172 Q60 180 30 172 Z"
        fill="#232c3d"
      />
      <path d="M52 92 L68 92 L66 162 L54 162 Z" fill="#eef2f6" />
      <path
        d="M58 92 L62 92 L61 154 L59 154 Z"
        fill="#121a27"
      />
      <path
        d="M52 92 L60 122 L47 100 Z M68 92 L60 122 L73 100 Z"
        fill="#1b2331"
      />
      <path
        d="M36 102 C30 120 34 142 44 152"
        stroke="#232c3d"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M84 102 C88 114 88 126 84 134"
        stroke="#1e2634"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="42" cy="154" rx="4.5" ry="3.5" fill="#d2a985" />
      <path
        d="M84 128 L92 140 L84 152"
        stroke="#1e2634"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="91" cy="140" rx="3.5" ry="4" fill="#d2a985" />
      <rect x="88" y="128" width="8" height="14" rx="1.6" fill="#0a0e14" stroke="#5ff0c8" strokeWidth="1" />
      <rect x="90" y="131" width="4" height="7" fill="#5ff0c8" opacity="0.55" />
      <rect x="54" y="86" width="8" height="9" fill="#cda27e" />
      <ellipse cx="60" cy="58" rx="16" ry="18.5" fill="#d8b291" />
      <path
        d="M43 54 C45 36 75 34 78 52 C80 60 76 63 73 56 C69 45 52 44 47 56 C44 63 42 61 43 54 Z"
        fill="#d3ae6a"
      />
      <path
        d="M45 60 Q49 66 54 67 M75 60 Q71 66 66 67"
        stroke="#b18c5a"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M46 66 Q50 60 54 62 M74 66 Q70 60 66 62"
        stroke="#7d6135"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="53" cy="65" rx="2" ry="2.4" fill="#222a33" />
      <ellipse cx="67" cy="65" rx="2" ry="2.4" fill="#222a33" />
      <path
        d="M48 72 Q54 68 60 71 Q66 68 72 72"
        stroke="#b08d6c"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M55 79 Q60 81 65 79"
        stroke="#a4795b"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M47 78 Q53 86 60 85 Q67 86 73 78 Q72 90 60 91 Q48 90 47 78 Z"
        fill="#8f735c"
        opacity="0.45"
      />
      <path d="M76 112 L83 108 L84 114 Z" fill="#7b2333" />
    </Shell>
  )
}

function WhiteRose() {
  return (
    <Shell>
      <path d="M43 234 L57 234 L55 224 L45 224 Z" fill="#0b090c" />
      <path d="M64 234 L78 234 L76 224 L66 224 Z" fill="#09080a" />
      <rect x="47" y="176" width="8" height="50" rx="3" fill="#1c141a" />
      <rect x="65" y="176" width="8" height="50" rx="3" fill="#181116" />
      <path
        d="M33 96 Q60 84 87 96 L84 190 Q60 198 36 190 Z"
        fill="#5e1a24"
      />
      <path d="M52 94 L68 94 L66 190 L54 190 Z" fill="#3c1018" />
      <path d="M56 100 L64 100 L63 188 L57 188 Z" fill="#701e2a" />
      <rect x="36" y="150" width="48" height="6" fill="#0e0a0c" />
      <rect x="56" y="149" width="9" height="8" rx="1" fill="#b28a4f" />
      <path
        d="M46 88 Q60 96 74 88 L76 102 Q60 110 44 102 Z"
        fill="#0e0a0c"
      />
      <path d="M53 94 L67 94 L66 104 L54 104 Z" fill="#d8cbb2" />
      <path
        d="M35 104 C28 124 32 144 42 156"
        stroke="#5e1a24"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="42" cy="158" rx="4" ry="3.5" fill="#dcb08a" />
      <path
        d="M85 104 C92 120 92 132 88 142"
        stroke="#5e1a24"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M88 142 C93 150 91 156 87 160"
        stroke="#5e1a24"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="87" cy="161" rx="4" ry="3.5" fill="#dcb08a" />
      <ellipse cx="96" cy="164" rx="11" ry="3" fill="#c9b48d" />
      <path
        d="M89 151 L103 151 L101 162 Q96 166 91 162 Z"
        fill="#e9dfc8"
        stroke="#b28a4f"
        strokeWidth="1"
      />
      <path d="M103 153 Q109 156 103 160" stroke="#c9b48d" strokeWidth="2" fill="none" />
      <path
        d="M93 147 Q89 140 94 134 M98 147 Q94 138 99 132"
        stroke="#ffffff"
        strokeOpacity="0.2"
        strokeWidth="1.2"
        fill="none"
      />
      <rect x="55" y="84" width="10" height="11" fill="#dcb08a" />
      <ellipse cx="60" cy="61" rx="15.5" ry="18" fill="#dcb08a" />
      <path
        d="M39 62 C39 36 81 36 81 62 L81 86 C77 93 72 88 72 82 L72 64 C72 52 65 47 60 47 C55 47 48 52 48 64 L48 82 C48 88 43 93 39 86 Z"
        fill="#111014"
      />
      <path
        d="M43 58 C45 44 55 40 62 42 C72 44 78 50 78 60 C73 52 67 50 61 52 C54 54 47 55 43 58 Z"
        fill="#1a161b"
      />
      <path
        d="M49 60 Q53 57 57 59 M63 59 Q67 57 71 60"
        stroke="#221a1c"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="53" cy="65" rx="2" ry="2.2" fill="#171216" />
      <ellipse cx="67" cy="65" rx="2" ry="2.2" fill="#171216" />
      <path d="M56 73 Q60 74 64 73" stroke="#b58b6a" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M54 80 Q60 78 66 80 Q60 85 54 80 Z" fill="#a33b43" />
      <circle cx="44" cy="70" r="1.6" fill="#c9a96a" />
      <circle cx="76" cy="70" r="1.6" fill="#c9a96a" />
      <g transform="translate(73 120)">
        <circle r="4.5" fill="#e9dfc8" opacity="0.9" />
        <circle cx="-3" cy="-3" r="2.6" fill="#e9dfc8" />
        <circle cx="3" cy="-3" r="2.6" fill="#e9dfc8" />
        <circle cx="-3" cy="3" r="2.6" fill="#e9dfc8" />
        <circle cx="3" cy="3" r="2.6" fill="#e9dfc8" />
      </g>
      <circle cx="60" cy="118" r="1.5" fill="#b28a4f" />
      <circle cx="60" cy="134" r="1.5" fill="#b28a4f" />
      <circle cx="60" cy="168" r="1.5" fill="#b28a4f" />
    </Shell>
  )
}

function Darlene() {
  return (
    <Shell>
      <rect x="41" y="216" width="22" height="20" rx="4" fill="#12161d" />
      <rect x="59" y="216" width="22" height="20" rx="4" fill="#0e1218" />
      <path d="M41 228 L63 228 L63 236 L41 236 Z" fill="#e6e2d6" />
      <path d="M59 228 L81 228 L81 236 L59 236 Z" fill="#d9d4c6" />
      <rect x="45" y="166" width="14" height="54" rx="3" fill="#2b3340" />
      <rect x="61" y="166" width="14" height="54" rx="3" fill="#252d39" />
      <path d="M47 186 L55 190 L49 198 L45 192 Z" fill="#c69b77" />
      <path
        d="M34 96 Q60 84 86 96 L89 170 Q60 178 31 170 Z"
        fill="#101318"
      />
      <path
        d="M34 102 C28 122 32 142 42 150"
        stroke="#101318"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M86 102 C92 122 88 142 78 150"
        stroke="#0c0f14"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="43" cy="151" rx="4" ry="3" fill="#c69b77" />
      <ellipse cx="77" cy="151" rx="4" ry="3" fill="#c69b77" />
      <path
        d="M43 146 Q60 152 77 146 L74 170 Q60 176 46 170 Z"
        fill="#0b0e13"
      />
      <rect x="51" y="118" width="7" height="7" fill="#5ff0c8" opacity="0.7" />
      <path
        d="M37 96 C31 54 89 54 83 96 C72 104 48 104 37 96 Z"
        fill="#161b22"
      />
      <rect x="54" y="84" width="8" height="11" fill="#ce9f7b" />
      <ellipse cx="60" cy="62" rx="14.5" ry="17" fill="#d6ab88" />
      <path
        d="M44 62 C43 42 54 36 62 37 C72 38 79 46 77 62 C73 52 68 50 62 52 C55 53 49 56 44 62 Z"
        fill="#0c0e12"
      />
      <path
        d="M45 56 C50 46 57 44 62 45 C68 46 73 50 76 57 C70 51 63 49 57 51 C52 52 48 53 45 56 Z"
        fill="#171b22"
      />
      <path
        d="M44 63 Q49 58 53 60 M76 63 Q71 58 67 60"
        stroke="#7c5a44"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="53" cy="65" rx="2.2" ry="2.4" fill="#161b20" />
      <ellipse cx="67" cy="65" rx="2.2" ry="2.4" fill="#161b20" />
      <path
        d="M49 63 Q52 60 55 62"
        stroke="#151a1f"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M55 79 Q61 82 67 77"
        stroke="#8c5c50"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M56 72 Q60 73 64 72"
        stroke="#b07d5c"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M45 88 C45 99 53 101 60 101 C67 101 75 99 75 88"
        stroke="#d8d4c8"
        strokeWidth="1.8"
        fill="none"
      />
      <rect x="42" y="86" width="5" height="7" rx="2" fill="#d8d4c8" />
      <rect x="73" y="86" width="5" height="7" rx="2" fill="#d8d4c8" />
    </Shell>
  )
}

function MrRobot() {
  return (
    <Shell>
      <rect x="41" y="220" width="25" height="15" rx="4" fill="#0a0c0f" />
      <rect x="60" y="220" width="25" height="15" rx="4" fill="#080a0d" />
      <rect x="45" y="164" width="15" height="60" rx="3" fill="#191c21" />
      <rect x="61" y="164" width="15" height="60" rx="3" fill="#15181d" />
      <path
        d="M31 94 Q60 82 89 94 L91 172 Q60 180 29 172 Z"
        fill="#0f1115"
      />
      <path
        d="M52 92 L68 92 L66 160 L54 160 Z"
        fill="#454b52"
      />
      <path
        d="M52 92 L60 120 L42 102 Z M68 92 L60 120 L78 102 Z"
        fill="#15181d"
      />
      <path
        d="M34 102 C28 122 32 143 42 152"
        stroke="#0f1115"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M86 102 C92 122 88 143 78 152"
        stroke="#0b0d11"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="43" cy="153" rx="4" ry="3" fill="#c6a184" />
      <ellipse cx="77" cy="153" rx="4" ry="3" fill="#c6a184" />
      <path
        d="M43 146 Q60 152 77 146 L74 170 Q60 176 46 170 Z"
        fill="#0b0d11"
      />
      <path d="M55 86 L65 86 L63 96 L57 96 Z" fill="#b9987e" />
      <ellipse cx="60" cy="60" rx="17" ry="19" fill="#c6a184" />
      <path
        d="M42 52 C42 34 78 34 78 52 L78 58 L42 58 Z"
        fill="#0a0c0f"
      />
      <rect x="40" y="52" width="40" height="8" rx="3" fill="#171a1e" />
      <path
        d="M46 74 Q53 84 60 83 Q67 84 74 74 Q74 92 60 93 Q46 92 46 74 Z"
        fill="#82868a"
        opacity="0.85"
      />
      <path
        d="M52 79 Q60 84 68 79"
        stroke="#6a6e72"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M47 62 Q52 57 56 60 M73 62 Q68 57 64 60"
        stroke="#5b5f63"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="53" cy="64" rx="2" ry="2.3" fill="#1c1f22" />
      <ellipse cx="67" cy="64" rx="2" ry="2.3" fill="#1c1f22" />
      <path
        d="M56 72 Q60 73.5 64 72"
        stroke="#9a755c"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M54 78 Q60 81 66 78"
        stroke="#8a6a52"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M42 120 L48 120 M72 150 L78 150"
        stroke="#2a2e33"
        strokeWidth="1.5"
      />
    </Shell>
  )
}

function Qwerty() {
  return (
    <Shell>
      <rect x="26" y="214" width="68" height="8" rx="2" fill="#33251b" />
      <rect x="31" y="222" width="5" height="14" fill="#241a13" />
      <rect x="86" y="222" width="5" height="14" fill="#241a13" />
      <circle cx="60" cy="182" r="31" fill="#bde9f4" fillOpacity="0.12" />
      <circle
        cx="60"
        cy="182"
        r="31"
        fill="none"
        stroke="#9fdcea"
        strokeOpacity="0.5"
        strokeWidth="1.6"
      />
      <path
        d="M32 175 Q60 168 88 175 L86 194 Q60 202 34 194 Z"
        fill="#8fd3e4"
        fillOpacity="0.22"
      />
      <ellipse cx="60" cy="188" rx="13" ry="8" fill="#e8963f" />
      <path d="M73 188 L82 181 L82 195 Z" fill="#d9822f" />
      <circle cx="51" cy="186" r="1.6" fill="#1b1410" />
      <path
        d="M53 190 Q58 192 62 190"
        stroke="#c2772b"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="70" cy="164" r="2" fill="#c9f1fa" fillOpacity="0.5" />
      <circle cx="76" cy="156" r="1.4" fill="#c9f1fa" fillOpacity="0.4" />
      <circle cx="66" cy="152" r="1.1" fill="#c9f1fa" fillOpacity="0.35" />
      <path
        d="M42 200 Q60 204 78 200"
        stroke="#7fc3d6"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        fill="none"
      />
    </Shell>
  )
}

export function RobotPlayer() {
  return (
    <svg
      className="mr-bot-svg"
      viewBox="0 0 120 240"
      aria-hidden="true"
      focusable="false"
    >
      <g className="mr-bot-limb mr-bot-limb--a">
        <rect x="47" y="172" width="11" height="52" rx="4" fill="currentColor" />
      </g>
      <g className="mr-bot-limb mr-bot-limb--b">
        <rect x="62" y="172" width="11" height="52" rx="4" fill="currentColor" />
      </g>
      <g className="mr-bot-arm mr-bot-arm--a">
        <rect x="27" y="128" width="10" height="44" rx="5" fill="currentColor" />
      </g>
      <g className="mr-bot-arm mr-bot-arm--b">
        <rect x="83" y="128" width="10" height="44" rx="5" fill="currentColor" />
      </g>
      <rect x="38" y="122" width="44" height="56" rx="10" fill="currentColor" />
      <g className="mr-bot-backpack">
        <rect x="42" y="126" width="36" height="46" rx="6" fill="#05080c" opacity="0.9" />
        <rect x="49" y="132" width="22" height="28" rx="3" fill="currentColor" opacity="0.3" />
        <rect x="45" y="136" width="4" height="20" rx="2" fill="currentColor" />
        <rect x="71" y="136" width="4" height="20" rx="2" fill="currentColor" />
      </g>
      <rect x="48" y="136" width="24" height="12" rx="3" fill="#05080c" opacity="0.4" />
      <rect x="52" y="152" width="16" height="3" rx="1.5" fill="#05080c" opacity="0.3" />
      <rect x="33" y="76" width="54" height="46" rx="12" fill="currentColor" />
      <g className="mr-bot-face">
        <rect x="42" y="86" width="36" height="25" rx="5" fill="#05080c" />
        <g className="mr-bot-eyes">
          <circle cx="53" cy="98" r="3.4" fill="currentColor" />
          <circle cx="67" cy="98" r="3.4" fill="currentColor" />
        </g>
      </g>
      <line x1="60" y1="76" x2="60" y2="62" stroke="currentColor" strokeWidth="3" />
      <circle cx="60" cy="56" r="4.5" fill="currentColor" />
      <rect x="30" y="92" width="4" height="9" rx="2" fill="currentColor" />
      <rect x="86" y="92" width="4" height="9" rx="2" fill="currentColor" />
    </svg>
  )
}

const SPRITES = {
  elliot: Elliot,
  price: Price,
  angela: Angela,
  tyrell: Tyrell,
  whiterose: WhiteRose,
  darlene: Darlene,
  mrrobot: MrRobot,
  qwerty: Qwerty,
}

export function Sprite({ name }) {
  const Component = SPRITES[name]
  return Component ? <Component /> : null
}
