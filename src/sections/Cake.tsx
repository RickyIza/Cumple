import { motion } from 'motion/react'
import { useState } from 'react'
import { birthday } from '../config/birthday'
import { Confetti } from '../components/Confetti'
import { Panda } from '../components/Panda'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Cake({ onNext }: { onNext: () => void }) {
  const [done, setDone] = useState(false)
  const reduceMotion = useReducedMotion()
  return <motion.section
    className="screen cake-screen"
    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
    animate={{ opacity: 1, x: 0 }}
    exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
    transition={{ duration: reduceMotion ? 0 : 0.35 }}
  >
    {done && <Confetti />}
    <p className="eyebrow">UN DESEO SOLO TUYO</p><h1>{birthday.cake.title}</h1><p className="subtle">{birthday.cake.subtitle}</p>
    <div className="cake-scene"><Panda className={`cake-panda ${done ? 'celebrate' : ''}`} /><div className={`cake-wrap ${done ? 'blown' : ''}`} aria-label="Pastel de cumpleaños con velas">
      <div className="candles">{[0,1,2].map(i => <span key={i} className="candle"><i className="flame" /><i className="smoke" /></span>)}</div>
      <div className="cake-top" /><div className="cake-body"><span>28</span><i>✦</i><i>🐼</i></div><div className="cake-plate" />
    </div></div>
    <p className="instruction">{done ? birthday.cake.wish : birthday.cake.instruction}</p>
    {done && <p className="subtle wish-detail">{birthday.cake.wishDetail}</p>}
    {!done ? <button className="primary-button" onClick={() => setDone(true)}>{birthday.cake.button}</button> : <button className="primary-button" onClick={onNext}>Seguir con mi sorpresa <span>→</span></button>}
  </motion.section>
}
