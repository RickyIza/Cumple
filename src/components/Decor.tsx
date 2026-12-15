export function Decor() {
  return <div className="ambient" aria-hidden="true">
    {Array.from({ length: 30 }, (_, i) => <i key={i} className={`star star-${i % 5}`} style={{ left: `${(i * 41) % 100}%`, top: `${(i * 67) % 100}%`, animationDelay: `${(i % 7) * -.7}s` }} />)}
    {Array.from({ length: 6 }, (_, i) => <span key={`h${i}`} className={`float-heart heart-${i}`} style={{ left: `${(i * 23 + 8) % 95}%`, top: `${(i * 29 + 12) % 85}%` }}>♥</span>)}
    <span className="glow glow-one" /><span className="glow glow-two" />
  </div>
}
