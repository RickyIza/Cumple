import { motion } from 'motion/react'

type MagicFlowerProps = {
  index: number
  title: string
  discovered: boolean
  onDiscover: () => void
  reduceMotion: boolean
}

const petalAngles = [0, 72, 144, 216, 288]

export function MagicFlower({ index, title, discovered, onDiscover, reduceMotion }: MagicFlowerProps) {
  return (
    <motion.button
      type="button"
      className={`magic-flower flower-tone-${index + 1} ${discovered ? 'is-discovered' : ''}`}
      onClick={onDiscover}
      aria-label={`${title}: ${discovered ? 'deseo descubierto, volver a leer' : 'tocar para descubrir el deseo'}`}
      aria-pressed={discovered}
      aria-controls="garden-wish-message"
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      initial={false}
      animate={discovered ? { y: 0 } : { y: reduceMotion ? 0 : [0, -2, 0] }}
      transition={reduceMotion ? { duration: 0 } : { duration: 3 + index * 0.25, repeat: discovered ? 0 : Infinity, ease: 'easeInOut' }}
    >
      <span className="flower-art-wrap" aria-hidden="true">
        <svg className="flower-art" viewBox="0 0 72 82">
          <path className="flower-stem" d="M36 41c-1 13 1 24 0 36" />
          <path className="flower-leaf" d="M36 62c-12-12-22-7-21-2 5 9 13 9 21 2Zm1 8c9-12 19-8 19-3-4 9-12 10-19 3Z" />
          <motion.g
            className="flower-petals"
            animate={discovered ? { scale: 1, rotate: 0 } : { scale: 0.72, rotate: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, type: 'spring', stiffness: 150, damping: 12 }}
          >
            {petalAngles.map(angle => (
              <ellipse
                key={angle}
                className="flower-petal"
                cx="36"
                cy="23"
                rx={discovered ? 8.5 : 6}
                ry={discovered ? 13 : 10}
                transform={`rotate(${angle} 36 36)`}
              />
            ))}
          </motion.g>
          <circle className="flower-center" cx="36" cy="36" r="8" />
          <circle className="flower-center-glint" cx="33" cy="33" r="2" />
        </svg>
        {discovered && <span className="flower-discovery-mark">✦</span>}
      </span>
      <span className="flower-title">{title}</span>
      <span className="flower-state">{discovered ? 'Deseo descubierto' : 'Toca para abrir'}</span>
    </motion.button>
  )
}
