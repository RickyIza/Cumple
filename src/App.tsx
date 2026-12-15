import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Decor } from './components/Decor'
import { MusicButton } from './components/MusicButton'
import { Progress } from './components/Progress'
import { Welcome } from './sections/Welcome'
import { Cake } from './sections/Cake'
import { MagicGardenSection } from './sections/MagicGardenSection'
import { Letter } from './sections/Letter'
import { Gift } from './sections/Gift'

const total = 5
export default function App() {
  const [step, setStep] = useState(0)
  const next = () => setStep(s => Math.min(s + 1, total - 1))
  return <main className="app-shell"><Decor /><Progress step={step + 1} total={total} /><MusicButton />
    <AnimatePresence mode="wait">
      {step === 0 && <Welcome key="welcome" onNext={next} />}
      {step === 1 && <Cake key="cake" onNext={next} />}
      {step === 2 && <MagicGardenSection key="magic-garden" onNext={next} />}
      {step === 3 && <Letter key="letter" onNext={next} />}
      {step === 4 && <Gift key="gift" onRestart={() => setStep(0)} />}
    </AnimatePresence>
    <footer className="footer">HECHO CON <span>♥</span> PARA TI</footer>
  </main>
}
