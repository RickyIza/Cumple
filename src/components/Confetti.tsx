import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const colors = ['#d4af37', '#f3dc8d', '#f8f8f8', '#b88b28', '#ff6b9a']
export function Confetti() {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return null
  return <div className="confetti-layer" aria-hidden="true">{Array.from({ length: 48 }, (_, i) =>
    <motion.i key={i} style={{ left: `${(i * 37) % 100}%`, background: colors[i % colors.length], rotate: i * 31 }}
      initial={{ y: -20, opacity: 1 }} animate={{ y: '105vh', opacity: [1, 1, 0], rotate: i * 31 + 360 }}
      transition={{ duration: 2.6 + (i % 8) * 0.2, delay: (i % 12) * 0.035, ease: 'easeIn' }} />,
  )}</div>
}
