import { Music2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { birthday } from '../config/birthday'

export function MusicButton() {
  const [playing, setPlaying] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    if (audio.current) audio.current.volume = 0.25
  }, [])
  if (!birthday.music.enabled || !birthday.music.src) return null
  const toggle = async () => {
    if (!audio.current) return
    if (playing) { audio.current.pause(); setPlaying(false) }
    else { try { await audio.current.play(); setPlaying(true) } catch { setPlaying(false) } }
  }
  return <><audio ref={audio} src={`${import.meta.env.BASE_URL}${birthday.music.src.replace(/^\/+/, '')}`} loop preload="none" /><button className="music-button" onClick={toggle} aria-label={playing ? 'Pausar música' : 'Reproducir música'}>{playing ? <Music2 /> : <VolumeX />}</button></>
}
