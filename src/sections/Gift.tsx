import { motion } from 'motion/react'
import { Gift as GiftIcon } from 'lucide-react'
import { useState } from 'react'
import { birthday } from '../config/birthday'
import { Confetti } from '../components/Confetti'
import { Panda } from '../components/Panda'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Gift({ onRestart }: { onRestart: () => void }) {
  const [opened, setOpened] = useState(false)
  const [opening, setOpening] = useState(false)
  const reduceMotion = useReducedMotion()
  const openGift = () => {
    if (opening || opened) return
    setOpening(true)
    window.setTimeout(() => { setOpened(true); setOpening(false) }, 550)
  }
  return <motion.section
    className="screen gift-screen"
    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
    animate={{ opacity: 1, x: 0 }}
    exit={reduceMotion ? undefined : { opacity: 0 }}
    transition={{ duration: reduceMotion ? 0 : 0.35 }}
  >
    {opened && <Confetti />}
    {!opened ? <><p className="eyebrow">EL ÚLTIMO DETALLE (POR AHORA)</p><h1>{birthday.gift.title}</h1><div className="gift-scene"><Panda className="gift-panda" /><motion.button className={`gift-box ${opening ? 'open' : ''}`} onClick={openGift} whileTap={reduceMotion ? undefined : { scale: .95 }} aria-label="Abrir regalo"><span className="gift-bow">✿</span><span className="gift-lid" /><span className="gift-body"><GiftIcon /></span></motion.button></div><button className="primary-button" onClick={openGift}>Abrir mi regalito 🎁</button></> :
    <motion.div className="gift-reveal" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.35 }}>
      <div className="floating-hearts">♡ ♥ ♡</div><Panda className="reveal-panda" /><p className="eyebrow">HECHO CON TODO MI AMOR</p><h1>{birthday.gift.question}</h1><p className="gift-line">{birthday.gift.breakfast}</p><p className="serif">{birthday.gift.beginning}</p><p className="gift-later">{birthday.gift.later}</p>
      <button className="primary-button" onClick={onRestart}>{birthday.gift.button} <span>↺</span></button>
    </motion.div>}
  </motion.section>
}
