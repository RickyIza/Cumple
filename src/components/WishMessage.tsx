import { motion } from 'motion/react'
import { Flower2, Heart, Smile, Sparkles, Star, Sun, X } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export type WishIconName = 'sun' | 'sparkles' | 'star' | 'heart' | 'smile'

type WishMessageProps = {
  title: string
  message: string
  icon: WishIconName
  returnLabel: string
  onClose: () => void
}

const icons = {
  sun: Sun,
  sparkles: Sparkles,
  star: Star,
  heart: Heart,
  smile: Smile,
}

export function WishMessage({ title, message, icon, returnLabel, onClose }: WishMessageProps) {
  const reduceMotion = useReducedMotion()
  const Icon = icons[icon]

  return (
    <motion.article
      id="garden-wish-message"
      className="wish-message-panel"
      aria-live="polite"
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
    >
      <div className="wish-message-heading">
        <span className="wish-message-icon" aria-hidden="true"><Icon /></span>
        <h2>{title}</h2>
        <button className="wish-message-close" type="button" onClick={onClose} aria-label="Cerrar mensaje">
          <X size={18} />
        </button>
      </div>
      <p>{message}</p>
      <button className="wish-message-return" type="button" onClick={onClose}>
        <Flower2 size={15} /> {returnLabel}
      </button>
    </motion.article>
  )
}
