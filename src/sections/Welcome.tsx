import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { birthday } from '../config/birthday'
import { Panda } from '../components/Panda'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Welcome({ onNext }: { onNext: () => void }) {
  const text = birthday.welcome
  const reduceMotion = useReducedMotion()
  return <motion.section
    className="screen welcome-screen"
    initial={reduceMotion ? false : { opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
    transition={{ duration: reduceMotion ? 0 : 0.35 }}
  >
    <div className="eyebrow"><span /> {birthday.date} <span /></div>
    <motion.p
      className="opening"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: [0, 1, 1, 0] }}
      transition={{ duration: reduceMotion ? 0 : 2.8 }}
    >{text.opening}</motion.p>
    <p className="panda-teaser">{text.reveal}</p>
    <motion.div
      className="welcome-copy"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduceMotion ? 0 : 2.4, duration: reduceMotion ? 0 : 1 }}
    >
      <p className="serif intro">{text.first}</p><p className="subtle">{text.second}</p>
      <div className="hero-character"><Panda className="welcome-panda" /><Heart className="hero-heart" fill="currentColor" /></div>
      <h1>{text.title}</h1>
      <p className="to-name">Para {birthday.name}</p>
      <motion.button className="primary-button" onClick={onNext} whileTap={reduceMotion ? undefined : { scale: .97 }}>{text.button}<span>→</span></motion.button>
    </motion.div>
  </motion.section>
}
