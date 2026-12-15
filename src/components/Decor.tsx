export function Decor() {
  const heartTops = [12, 26, 41, 57, 72, 86]
  return <div className="ambient" aria-hidden="true">
    {Array.from({ length: 30 }, (_, i) => <i key={i} className={`star star-${i % 5}`} style={{ left: `${(i * 41) % 100}%`, top: `${(i * 67) % 100}%`, animationDelay: `${(i % 7) * -.7}s` }} />)}
    {heartTops.map((top, i) => <span key={`h${i}`} className={`float-heart heart-${i}`} style={{ left: i % 2 === 0 ? '3%' : '94%', top: `${top}%` }}>♥</span>)}
    <span className="glow glow-one" /><span className="glow glow-two" />
  </div>
}
