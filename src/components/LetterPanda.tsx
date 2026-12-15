import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

type LetterPandaProps = {
  opened: boolean
  onOffer: () => void
}

export function LetterPanda({ opened, onOffer }: LetterPandaProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      className={`letter-panda-trigger ${opened ? 'is-offering' : ''}`}
      onClick={onOffer}
      aria-label={opened
        ? 'El panda ya te entregó la carta'
        : 'Toca para que el panda te entregue la carta'}
      aria-controls="birthday-letter"
      aria-expanded={opened}
      initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: opened ? -3 : 0, scale: 1 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
    >
      <svg className="panda letter-panda-art" viewBox="0 0 220 200" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="letter-panda-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#e8e5df" />
          </linearGradient>
          <linearGradient id="letter-panda-envelope" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#26232a" />
            <stop offset="1" stopColor="#111116" />
          </linearGradient>
          <radialGradient id="letter-panda-cheek">
            <stop offset="0" stopColor="#ff6b9a" stopOpacity=".48" />
            <stop offset="1" stopColor="#ff6b9a" stopOpacity="0" />
          </radialGradient>
          <filter id="letter-panda-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000" floodOpacity=".28" />
          </filter>
        </defs>

        <ellipse cx="110" cy="187" rx="57" ry="8" fill="#d4af37" opacity=".12" />

        <g filter="url(#letter-panda-shadow)">
          <ellipse cx="110" cy="145" rx="43" ry="47" fill="url(#letter-panda-face)" />
          <ellipse cx="82" cy="176" rx="22" ry="13" fill="#141319" />
          <ellipse cx="138" cy="176" rx="22" ry="13" fill="#141319" />

          <g className="letter-panda-ear letter-panda-ear-left">
            <circle cx="65" cy="47" r="25" fill="#101015" stroke="#b99131" strokeWidth="1.5" />
            <circle cx="65" cy="47" r="13" fill="#27232a" />
          </g>
          <g className="letter-panda-ear letter-panda-ear-right">
            <circle cx="155" cy="47" r="25" fill="#101015" stroke="#b99131" strokeWidth="1.5" />
            <circle cx="155" cy="47" r="13" fill="#27232a" />
          </g>

          <path d="M53 78c0-34 24-58 57-58s57 24 57 58v7c0 34-23 56-57 56S53 119 53 85z"
            fill="url(#letter-panda-face)" stroke="#d4af37" strokeOpacity=".48" strokeWidth="1.5" />

          <ellipse cx="81" cy="79" rx="17" ry="23" transform="rotate(21 81 79)" fill="#17171d" />
          <ellipse cx="139" cy="79" rx="17" ry="23" transform="rotate(-21 139 79)" fill="#17171d" />
          <ellipse cx="84" cy="79" rx="8" ry="11" fill="#fff" />
          <ellipse cx="136" cy="79" rx="8" ry="11" fill="#fff" />
          <ellipse cx="86" cy="81" rx="4.5" ry="6.5" fill="#17171d" />
          <ellipse cx="134" cy="81" rx="4.5" ry="6.5" fill="#17171d" />
          <circle cx="87.5" cy="78.5" r="1.8" fill="#fff" />
          <circle cx="135.5" cy="78.5" r="1.8" fill="#fff" />
          <ellipse className="letter-panda-blink" cx="84" cy="80" rx="15" ry="20" fill="#f4f1eb" />
          <ellipse className="letter-panda-blink letter-panda-blink-right" cx="136" cy="80" rx="15" ry="20" fill="#f4f1eb" />

          <ellipse cx="66" cy="104" rx="16" ry="9" fill="url(#letter-panda-cheek)" />
          <ellipse cx="154" cy="104" rx="16" ry="9" fill="url(#letter-panda-cheek)" />
          <ellipse cx="110" cy="99" rx="5" ry="3.5" fill="#17171d" />
          <path d="M104 106q6 7 12 0" fill="none" stroke="#5c4447" strokeWidth="1.8" strokeLinecap="round" />

          <path d="M79 130c-14 1-22 11-26 25l21 8 23-15M141 130c14 1 22 11 26 25l-21 8-23-15"
            fill="none" stroke="#17171d" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />

          <g className="letter-panda-envelope">
            <rect x="72" y="130" width="76" height="48" rx="5" fill="url(#letter-panda-envelope)" stroke="#d4af37" strokeWidth="2" />
            <path d="m74 134 36 27 36-27" fill="none" stroke="#b99232" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M110 145c-8-8-14 2 0 12 14-10 8-20 0-12" fill="#ff6b9a" />
            <path d="m74 174 25-22m42 22-25-22" fill="none" stroke="#d4af37" strokeOpacity=".55" strokeWidth="1" />
          </g>
        </g>
      </svg>
      <span className="letter-panda-hint">{opened ? 'Con cariño para ti' : 'Toca para recibir tu carta'}</span>
    </motion.button>
  )
}
