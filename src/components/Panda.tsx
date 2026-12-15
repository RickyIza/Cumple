export function Panda({ className = '', animated = false }: { className?: string; animated?: boolean }) {
  return <svg className={`panda ${className}`} viewBox="0 0 180 180" role="img" aria-label="Panda tierno con un corazón">
    <ellipse cx="90" cy="152" rx="53" ry="11" fill="#d4af37" opacity=".12"/>
    <circle cx="47" cy="38" r="23" fill="#08080b" stroke="#d4af37" strokeWidth="2"/><circle cx="133" cy="38" r="23" fill="#08080b" stroke="#d4af37" strokeWidth="2"/>
    <path d="M48 72c0-31 19-52 42-52s42 21 42 52v35c0 30-18 48-42 48s-42-18-42-48z" fill="#f8f8f8" stroke="#d4af37" strokeWidth="2"/>
    <ellipse cx="70" cy="74" rx="15" ry="21" transform="rotate(25 70 74)" fill="#111116"/><ellipse cx="110" cy="74" rx="15" ry="21" transform="rotate(-25 110 74)" fill="#111116"/>
    <circle cx="72" cy="73" r="4" fill="white"/><circle cx="108" cy="73" r="4" fill="white"/>
    {animated && <>
      <ellipse className="panda-blink-overlay" cx="70" cy="74" rx="12" ry="17" fill="#f8f8f8"/>
      <ellipse className="panda-blink-overlay panda-blink-overlay-right" cx="110" cy="74" rx="12" ry="17" fill="#f8f8f8"/>
    </>}
    <ellipse cx="90" cy="92" rx="6" ry="4" fill="#17171d"/><path d="M84 100q6 7 12 0" fill="none" stroke="#17171d" strokeWidth="2" strokeLinecap="round"/>
    <path d="M62 121q-17 2-15 22 9 9 25-1M118 121q17 2 15 22-9 9-25-1" fill="#101015" stroke="#d4af37" strokeWidth="2"/>
    <path d="M78 127q12-13 24 0l-12 14z" fill="#ff6b9a"/><path d="M90 132c-11-11-20 3 0 16 20-13 11-27 0-16" fill="#ff6b9a"/>
  </svg>
}
