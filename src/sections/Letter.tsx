import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import { birthday } from '../config/birthday'
import { LetterPanda } from '../components/LetterPanda'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Letter({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState(false)
  const reduceMotion = useReducedMotion()
  return <motion.section
    className="screen letter-screen"
    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
    animate={{ opacity: 1, x: 0 }}
    exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
    transition={{ duration: reduceMotion ? 0 : 0.35 }}
  >
    <p className="eyebrow">CON TODO MI CARIÑO</p><h1>{birthday.letter.title}</h1>
    <LetterPanda opened={opened} onOffer={() => setOpened(true)} />
    <button id="birthday-letter" className={`envelope ${opened ? 'open' : ''}`} onClick={() => setOpened(true)} aria-label={opened ? 'Carta abierta' : birthday.letter.open} aria-expanded={opened}>
      <div className="envelope-back" /><article className="letter-paper"><p className="letter-greeting">{birthday.letter.greeting}</p>{birthday.letter.paragraphs.map((line, i) => <p key={i}>{line}</p>)}</article><div className="envelope-flap" /><div className="envelope-front" />{!opened && <span className="seal"><Heart fill="currentColor" /></span>}
    </button>
    {!opened ? <button className="primary-button" onClick={() => setOpened(true)}>{birthday.letter.open} <span>♡</span></button> : <button className="primary-button" onClick={onNext}>Hay algo más para ti <span>→</span></button>}
    <p className="soft-note">{opened ? `Con amor, ${birthday.sender} ❤️` : 'Una carta escrita pensando en ti'}</p>
  </motion.section>
}
