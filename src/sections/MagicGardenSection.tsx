import { AnimatePresence, motion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { birthday } from '../config/birthday'
import { Confetti } from '../components/Confetti'
import { MagicFlower } from '../components/MagicFlower'
import { Panda } from '../components/Panda'
import { WishMessage } from '../components/WishMessage'
import { useReducedMotion } from '../hooks/useReducedMotion'

const fireflies = Array.from({ length: 8 }, (_, index) => ({
  left: `${8 + ((index * 31) % 84)}%`,
  top: `${13 + ((index * 23) % 54)}%`,
  animationDelay: `${(index % 5) * -0.8}s`,
}))

const petals = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  animationDelay: `${(index % 7) * 0.16}s`,
  animationDuration: `${2.6 + (index % 4) * 0.35}s`,
}))

export function MagicGardenSection({ onNext }: { onNext: () => void }) {
  const [discovered, setDiscovered] = useState<Set<number>>(() => new Set())
  const [activeFlower, setActiveFlower] = useState<number | null>(null)
  const [reaction, setReaction] = useState(0)
  const reduceMotion = useReducedMotion()
  const garden = birthday.magicGarden
  const complete = discovered.size === garden.flowers.length
  const selectedWish = activeFlower === null ? null : garden.flowers[activeFlower]

  const discoverFlower = (index: number) => {
    setActiveFlower(index)
    if (!discovered.has(index)) {
      setDiscovered(previous => new Set(previous).add(index))
      setReaction(value => value + 1)
    }
  }

  return (
    <motion.section
      className="screen magic-garden-screen"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
      transition={{ duration: reduceMotion ? 0 : 0.35 }}
    >
      <p className="eyebrow"><Sparkles size={14} /> {garden.eyebrow}</p>
      <h1>{garden.title}</h1>
      <p className="subtle garden-subtitle">{garden.subtitle}</p>

      <div className={`garden-stage ${complete ? 'all-discovered' : ''}`}>
        <div className="garden-moon-glow" aria-hidden="true" />
        <div className="garden-stars" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => (
            <i key={index} style={{ left: `${(index * 43) % 100}%`, top: `${(index * 29) % 65}%` }} />
          ))}
        </div>
        <div className="garden-fireflies" aria-hidden="true">
          {fireflies.map((style, index) => <i key={index} style={style} />)}
        </div>
        <div className="garden-hill garden-hill-back" aria-hidden="true" />
        <div className="garden-hill garden-hill-front" aria-hidden="true" />
        <div className="garden-flower-bed">
          {garden.flowers.map((flower, index) => (
            <MagicFlower
              key={flower.title}
              index={index}
              title={flower.title}
              discovered={discovered.has(index)}
              onDiscover={() => discoverFlower(index)}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
        <motion.div
          key={reaction}
          className={`garden-panda ${reaction ? 'is-reacting' : ''}`}
          animate={reduceMotion ? { y: 0 } : { y: [0, -4, 0] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          aria-label="El panda te acompaña en el jardín"
          role="img"
        >
          <Panda className="garden-panda-art" animated />
          <motion.span
            className="garden-heart"
            animate={reduceMotion ? { opacity: 1 } : { opacity: [0.7, 1, 0.7], scale: [0.95, 1.08, 0.95] }}
            transition={reduceMotion ? { duration: 0 } : { duration: 2.8, repeat: Infinity }}
            aria-hidden="true"
          ><Heart fill="currentColor" /></motion.span>
        </motion.div>
      </div>

      <p className="garden-counter" aria-live="polite">
        <span>{garden.counter} <strong>{discovered.size}</strong> {garden.counterSuffix}</span>
      </p>

      <AnimatePresence mode="wait">
        {selectedWish && (
          <WishMessage
            key={activeFlower}
            title={selectedWish.title}
            message={selectedWish.message}
            icon={selectedWish.icon}
            returnLabel={garden.closeMessage}
            onClose={() => setActiveFlower(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {complete && (
          <motion.div
            className="garden-completion"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
            role="status"
          >
            <Confetti />
            <div className="garden-petal-rain" aria-hidden="true">
              {petals.map((style, index) => <i key={index} style={style} />)}
            </div>
            <Panda className="garden-completion-panda" />
            <h2>{garden.completion.title}</h2>
            {garden.completion.lines.map(line => <p key={line}>{line}</p>)}
          </motion.div>
        )}
      </AnimatePresence>

      <button className="primary-button garden-continue" onClick={onNext}>
        {garden.continueButton}
      </button>
    </motion.section>
  )
}
