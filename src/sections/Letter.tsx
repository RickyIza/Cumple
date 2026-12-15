import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import { birthday } from '../config/birthday'
import { Panda } from '../components/Panda'

export function Letter({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState(false)
  return <motion.section className="screen letter-screen" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
    <p className="eyebrow">CON TODO MI CARIÑO</p><h1>{birthday.letter.title}</h1><Panda className="letter-panda" />
    <button className={`envelope ${opened ? 'open' : ''}`} onClick={() => setOpened(true)} aria-label={opened ? 'Carta abierta' : birthday.letter.open} aria-expanded={opened}>
      <div className="envelope-back" /><article className="letter-paper"><p className="letter-greeting">{birthday.letter.greeting}</p>{birthday.letter.paragraphs.map((line, i) => <p key={i}>{line}</p>)}</article><div className="envelope-flap" /><div className="envelope-front" />{!opened && <span className="seal"><Heart fill="currentColor" /></span>}
    </button>
    {!opened ? <button className="primary-button" onClick={() => setOpened(true)}>{birthday.letter.open} <span>♡</span></button> : <button className="primary-button" onClick={onNext}>Hay algo más para ti <span>→</span></button>}
    <p className="soft-note">{opened ? `Con amor, ${birthday.sender} ❤️` : 'Una carta escrita pensando en ti'}</p>
  </motion.section>
}
