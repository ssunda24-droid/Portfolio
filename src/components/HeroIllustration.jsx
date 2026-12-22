const sparkle = 'M0 -12 C1.5 -3 3 -1.5 12 0 C3 1.5 1.5 3 0 12 C-1.5 3 -3 1.5 -12 0 C-3 -1.5 -1.5 -3 0 -12Z';

export default function HeroIllustration() {
  return <svg viewBox="0 0 560 480" className="h-auto w-full" role="img" aria-label="Illustration of a laptop on a desk with a plant, a mug, and an AI chat bubble">
    <circle cx="290" cy="230" r="200" fill="var(--illo-glow)"/>

    {/* floating shapes */}
    <g className="float-slow"><circle cx="92" cy="110" r="18" fill="#5889aa" opacity=".85"/></g>
    <g className="float" style={{ animationDelay: '-2s' }}><rect x="470" y="70" width="34" height="34" rx="8" fill="#c19086" transform="rotate(18 487 87)"/></g>
    <g className="float" style={{ animationDelay: '-4s' }}><path d={sparkle} transform="translate(150 70)" fill="#c59416"/></g>
    <g className="float-slow" style={{ animationDelay: '-1s' }}><path d={sparkle} transform="translate(510 230) scale(.7)" fill="#c59416"/></g>

    {/* AI chat bubble */}
    <g className="float" style={{ animationDelay: '-3s' }}>
      <rect x="340" y="76" width="128" height="62" rx="18" fill="var(--bg)" stroke="var(--fg)" strokeWidth="3"/>
      <path d="M368 136 L360 156 L384 137Z" fill="var(--bg)" stroke="var(--fg)" strokeWidth="3" strokeLinejoin="round"/>
      <rect x="363" y="134" width="24" height="5" fill="var(--bg)"/>
      <path d={sparkle} transform="translate(372 107) scale(.85)" fill="#c59416"/>
      <rect x="392" y="96" width="56" height="8" rx="4" fill="#5889aa"/>
      <rect x="392" y="111" width="38" height="8" rx="4" fill="#a9adc1"/>
    </g>

    {/* laptop */}
    <rect x="170" y="168" width="236" height="160" rx="14" fill="#2e3039"/>
    <rect x="182" y="180" width="212" height="136" rx="6" fill="#1f2028"/>
    <circle cx="196" cy="193" r="3.5" fill="#ff4545"/><circle cx="208" cy="193" r="3.5" fill="#fbda56"/><circle cx="220" cy="193" r="3.5" fill="#30c85e"/>
    <rect x="196" y="210" width="44" height="7" rx="3.5" fill="#c19086"/><rect x="246" y="210" width="70" height="7" rx="3.5" fill="#fbda56"/>
    <rect x="212" y="226" width="58" height="7" rx="3.5" fill="#5889aa"/><rect x="276" y="226" width="40" height="7" rx="3.5" fill="#a9adc1"/>
    <rect x="212" y="242" width="96" height="7" rx="3.5" fill="#6fa287"/>
    <rect x="228" y="258" width="54" height="7" rx="3.5" fill="#fbda56"/><rect x="288" y="258" width="60" height="7" rx="3.5" fill="#c19086"/>
    <rect x="212" y="274" width="34" height="7" rx="3.5" fill="#5889aa"/>
    <rect x="196" y="290" width="22" height="7" rx="3.5" fill="#a9adc1"/>
    <rect x="252" y="272" width="3" height="11" fill="#fbda56"><animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite"/></rect>
    <path d="M146 328 H430 L448 344 H128Z" fill="#a9adc1"/>
    <rect x="262" y="328" width="52" height="5" rx="2.5" fill="#818890"/>

    {/* desk */}
    <rect x="70" y="344" width="440" height="18" rx="9" fill="#855b1a"/>
    <rect x="112" y="362" width="14" height="96" rx="4" fill="#855b1a"/>
    <rect x="454" y="362" width="14" height="96" rx="4" fill="#855b1a"/>

    {/* plant */}
    <g>
      <ellipse cx="96" cy="250" rx="13" ry="34" fill="#6fa287" transform="rotate(-28 96 250)"/>
      <ellipse cx="132" cy="244" rx="13" ry="36" fill="#5c8f74" transform="rotate(22 132 244)"/>
      <ellipse cx="114" cy="232" rx="12" ry="40" fill="#7fb497"/>
      <path d="M86 286 H142 L134 344 H94Z" fill="#c19086"/>
      <rect x="82" y="280" width="64" height="12" rx="6" fill="#ad7a70"/>
    </g>

    {/* mug */}
    <g>
      <path className="steam" d="M458 270 q-8 -12 0 -24 q8 -12 0 -24" fill="none" stroke="var(--fg-2)" strokeWidth="3" strokeLinecap="round"/>
      <path className="steam" style={{ animationDelay: '-1.5s' }} d="M476 270 q-8 -12 0 -24 q8 -12 0 -24" fill="none" stroke="var(--fg-2)" strokeWidth="3" strokeLinecap="round"/>
      <path d="M494 298 a14 14 0 0 1 0 28" fill="none" stroke="#5889aa" strokeWidth="7"/>
      <rect x="444" y="284" width="52" height="60" rx="10" fill="#5889aa"/>
      <path d={sparkle} transform="translate(470 314) scale(.7)" fill="#fbda56"/>
    </g>
  </svg>;
}
