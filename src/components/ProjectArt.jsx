// Small illustrated covers for each project, keyed by the project's `tone` in data.js.

function MatchArt() {
  return <>
    <rect x="58" y="44" width="150" height="190" rx="12" fill="#fff"/>
    <circle cx="88" cy="76" r="14" fill="#c19086"/>
    <rect x="110" y="68" width="74" height="8" rx="4" fill="#2e3039"/><rect x="110" y="82" width="50" height="6" rx="3" fill="#a9adc1"/>
    {[110, 128, 146, 176, 194, 212].map((y, i) => <rect key={y} x="76" y={y} width={[112, 96, 104, 88, 110, 70][i]} height="7" rx="3.5" fill="#dde0e4"/>)}
    <circle cx="300" cy="104" r="50" fill="none" stroke="#fff" strokeWidth="14"/>
    <circle cx="300" cy="104" r="50" fill="none" stroke="#5889aa" strokeWidth="14" strokeLinecap="round" strokeDasharray="250 400" transform="rotate(-90 300 104)"/>
    <rect x="282" y="96" width="36" height="16" rx="8" fill="#2e3039"/>
    {[['#30c85e', 178], ['#fbda56', 202], ['#ff4545', 226]].map(([c, y], i) => <g key={c}>
      <rect x="236" y={y - 12} width={[120, 100, 84][i]} height="20" rx="10" fill="#fff"/>
      <circle cx="250" cy={y - 2} r="5" fill={c}/>
      <rect x="262" y={y - 5} width={[80, 60, 46][i]} height="6" rx="3" fill="#a9adc1"/>
    </g>)}
  </>;
}

function NotebookArt() {
  return <>
    <rect x="72" y="70" width="130" height="160" rx="10" fill="#c19086" transform="rotate(-8 137 150)"/>
    <rect x="86" y="60" width="130" height="160" rx="10" fill="#5889aa" transform="rotate(-2 151 140)"/>
    <rect x="100" y="52" width="130" height="160" rx="10" fill="#fff"/>
    <rect x="100" y="52" width="16" height="160" rx="4" fill="#c59416"/>
    {[82, 98, 114, 140, 156].map((y, i) => <rect key={y} x="130" y={y} width={[80, 70, 84, 60, 76][i]} height="7" rx="3.5" fill="#dde0e4"/>)}
    <rect x="236" y="90" width="120" height="70" rx="16" fill="#2e3039"/>
    <path d="M262 158 L254 178 L280 159Z" fill="#2e3039"/>
    <rect x="252" y="108" width="72" height="7" rx="3.5" fill="#fff"/><rect x="252" y="122" width="52" height="7" rx="3.5" fill="#a9adc1"/>
    <rect x="310" y="120" width="28" height="18" rx="5" fill="#fbda56"/>
    <text x="324" y="133" textAnchor="middle" fontSize="11" fontWeight="600" fill="#2e3039" fontFamily="ui-sans-serif, system-ui">[1]</text>
  </>;
}

function BrowserArt() {
  return <>
    <rect x="56" y="40" width="288" height="190" rx="12" fill="#fff"/>
    <rect x="56" y="40" width="288" height="26" rx="12" fill="#2e3039"/><rect x="56" y="56" width="288" height="10" fill="#2e3039"/>
    <circle cx="74" cy="53" r="4" fill="#ff4545"/><circle cx="88" cy="53" r="4" fill="#fbda56"/><circle cx="102" cy="53" r="4" fill="#30c85e"/>
    <rect x="76" y="84" width="110" height="12" rx="6" fill="#2e3039"/><rect x="76" y="102" width="80" height="8" rx="4" fill="#a9adc1"/>
    <rect x="76" y="126" width="120" height="84" rx="8" fill="#c19086"/>
    <rect x="208" y="84" width="116" height="56" rx="8" fill="#5889aa"/>
    <rect x="208" y="150" width="54" height="60" rx="8" fill="#fbda56"/><rect x="270" y="150" width="54" height="60" rx="8" fill="#6fa287"/>
    <g transform="translate(330 196) rotate(35)">
      <rect x="-7" y="-60" width="14" height="56" rx="3" fill="#855b1a"/>
      <path d="M-7 -4 L7 -4 L0 14Z" fill="#2e3039"/>
    </g>
  </>;
}

function HeartArt() {
  return <>
    <rect x="232" y="150" width="20" height="70" rx="6" fill="#fff"/><rect x="262" y="120" width="20" height="100" rx="6" fill="#fff"/>
    <rect x="292" y="168" width="20" height="52" rx="6" fill="#fff"/><rect x="322" y="96" width="20" height="124" rx="6" fill="#6fa287"/>
    <path d="M150 220 C80 170 60 140 60 108 C60 80 82 60 108 60 C126 60 141 70 150 84 C159 70 174 60 192 60 C218 60 240 80 240 108 C240 140 220 170 150 220Z" fill="#ff4545" opacity=".85"/>
    <path d="M40 138 H112 L126 110 L144 168 L162 92 L176 138 H360" fill="none" stroke="#2e3039" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
  </>;
}

const variants = {
  lavender: { bg: 'bg-[#e8f2ff]', Art: MatchArt },
  peach: { bg: 'bg-[#fbf0c9]', Art: NotebookArt },
  mint: { bg: 'bg-[#f6e4df]', Art: BrowserArt },
  blue: { bg: 'bg-[#e7f9ed]', Art: HeartArt },
};

export default function ProjectArt({ tone }) {
  const { bg, Art } = variants[tone] ?? variants.lavender;
  return <div className={`aspect-[400/280] w-full overflow-hidden rounded-2xl ${bg} dark:brightness-90`}>
    <svg viewBox="0 0 400 280" className="size-full transition-transform duration-500 group-hover:scale-[1.04]" aria-hidden="true"><Art/></svg>
  </div>;
}
