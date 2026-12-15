import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { birthday } from '../config/birthday'
import { Panda } from '../components/Panda'

export function Welcome({ onNext }: { onNext: () => void }) {
  const text = birthday.welcome
  return <motion.section className="screen welcome-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -18 }}>
    <div className="eyebrow"><span /> {birthday.date} <span /></div>
    <motion.p className="opening" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 2.8 }}>{text.opening}</motion.p>
    <p className="panda-teaser">{text.reveal}</p>
    <motion.div className="welcome-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 1 }}>
      <p className="serif intro">{text.first}</p><p className="subtle">{text.second}</p>
      <div className="hero-character"><Panda className="welcome-panda" /><Heart className="hero-heart" fill="currentColor" /></div>
      <h1>{text.title}</h1>
      <p className="to-name">Para {birthday.name}</p>
      <motion.button className="primary-button" onClick={onNext} whileTap={{ scale: .97 }}>{text.button}<span>→</span></motion.button>
    </motion.div>
  </motion.section>
}
