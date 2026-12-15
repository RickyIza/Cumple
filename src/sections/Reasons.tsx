import { motion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'
import { Panda } from '../components/Panda'
import { useState } from 'react'
import { birthday } from '../config/birthday'

export function Reasons({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState<number[]>([])
  const messages = birthday.reasons.messages
  const toggle = (i: number) => setOpened(old => old.includes(i) ? old.filter(x => x !== i) : [...old, i])
  return <motion.section className="screen reasons-screen" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
    <p className="eyebrow"><Sparkles size={14} /> UN RAMILLETE DE COSAS BONITAS</p><h1>{birthday.reasons.title}</h1><p className="subtle">{birthday.reasons.subtitle}</p>
    <div className="reason-grid">{messages.map((message, i) => {
      const isOpen = opened.includes(i)
      return <button key={i} className={`reason-card ${isOpen ? 'revealed' : ''}`} onClick={() => toggle(i)} aria-pressed={isOpen}>
        <span className="card-number">{String(i + 1).padStart(2, '0')}</span>{isOpen ? <span className="reason-message">{message}</span> : i % 7 === 0 ? <Panda className="card-panda" /> : <Heart className="card-heart" />}
        <span className="card-hint">{isOpen ? 'con cariño ♡' : 'toca para abrir'}</span>
      </button>
    })}</div>
    <p className="soft-note">No tienes que abrirlas todas. ❤️🐼</p>
    <button className="primary-button" onClick={onNext}>Continuar <span>→</span></button>
  </motion.section>
}
