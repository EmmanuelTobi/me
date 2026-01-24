import { useEffect, useRef, useState } from 'react'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import CopyText from '@components/CopyText'
import ToneSlider from '@components/ToneSlider'
import { getMetrics, postTone } from '@services/api'
import { FiSmile } from 'react-icons/fi'

export default function Home() {
  const [tone, setTone] = useState(50)
  const [toneCount, setToneCount] = useState<number | null>(null)
  const prevTone = useRef<number>(50)

  useEffect(() => {
    ;(async () => {
      const m = await getMetrics()
      if (m && m.ok) setToneCount(m.toneMoreCount)
    })()
  }, [])

  useEffect(() => {
    if (tone >= 60 && prevTone.current < 60) {
      ;(async () => {
        const ok = await postTone(tone)
        if (ok) {
          const m = await getMetrics()
          if (m && m.ok) setToneCount(m.toneMoreCount)
        }
      })()
    }
    prevTone.current = tone
  }, [tone])

  return (
    <GradientBackground>
      <div className="relative min-h-screen flex flex-col items-center justify-center text-center">
        <div className="absolute top-4 inset-x-0">
          <Header />
        </div>
        <div className="w-full max-w-2xl space-y-8">
          <div id="projects" aria-hidden="true" />
          <CopyText tone={tone} />
          <ToneSlider value={tone} onChange={setTone} />
          <div className="flex items-center justify-center gap-3 text-white/90">
            <FiSmile />
            <span>
              people who went to check more about me
              {toneCount !== null ? `: ${toneCount}` : ''}
            </span>
          </div>
          <div id="contact" aria-hidden="true" />
        </div>
      </div>
    </GradientBackground>
  )
}
