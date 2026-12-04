import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { profile } from '../data/portfolio'

export type IntroPhase = 'solo' | 'shrinking' | 'settled'

type SoloTransform = {
  x: number
  y: number
  scale: number
}

type HeroProps = {
  phase: IntroPhase
  onPhaseChange: (next: IntroPhase) => void
}

const INTRO_HOLD_MS = 3500
const SHRINK_DURATION_MS = 1100
const SHRINK_TRANSITION = { duration: SHRINK_DURATION_MS / 1000, ease: [0.16, 1, 0.3, 1] as const }
const TITLE_TRANSITION = { duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }

export function Hero({ phase, onPhaseChange }: HeroProps) {
  const reducedMotion = useReducedMotion()
  const slotRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [soloTransform, setSoloTransform] = useState<SoloTransform | null>(null)
  const [videoReady, setVideoReady] = useState(false)

  // Measure the resting slot before first paint and compute the pure-GPU inverse transform
  // that centers and scales the video across the viewport during the solo phase.
  useLayoutEffect(() => {
    if (phase !== 'solo' || reducedMotion) return
    const el = slotRef.current
    if (!el) return

    const measure = () => {
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) return
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      const x = vw / 2 - (r.left + r.width / 2)
      const y = vh / 2 - (r.top + r.height / 2)
      const scaleByH = (vh * 0.88) / r.height
      const scaleByW = (vw * 0.92) / r.width
      const scale = Math.max(1.15, Math.min(scaleByH, scaleByW, 1.85))
      setSoloTransform({ x, y, scale })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [phase, reducedMotion])

  const beginShrink = useCallback(() => {
    onPhaseChange('shrinking')
  }, [onPhaseChange])

  // Start the 3.5s solo countdown once the video can play (with a fallback if slow).
  useEffect(() => {
    if (phase !== 'solo') return
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setVideoReady(true)
    }
    const fallback = window.setTimeout(() => setVideoReady(true), 1200)
    return () => window.clearTimeout(fallback)
  }, [phase])

  useEffect(() => {
    if (phase !== 'solo' || !videoReady) return
    const timer = window.setTimeout(beginShrink, INTRO_HOLD_MS)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        if (e.key === ' ') e.preventDefault()
        beginShrink()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [phase, videoReady, beginShrink])

  // Transition shrinking -> settled cleanly once the GPU shrink duration completes.
  useEffect(() => {
    if (phase !== 'shrinking') return
    const done = window.setTimeout(() => onPhaseChange('settled'), SHRINK_DURATION_MS + 50)
    return () => window.clearTimeout(done)
  }, [phase, onPhaseChange])

  const showTitle = phase !== 'solo'
  const isSolo = phase === 'solo'

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="flex h-[82svh] min-h-[560px] flex-col gap-6 px-4 pt-16 pb-8 sm:h-svh sm:min-h-[640px] sm:gap-8 sm:px-8 sm:pt-20"
    >
      {/* Invisible full-screen click-to-skip layer only during the solo hold */}
      {isSolo && (
        <div
          aria-hidden="true"
          onClick={beginShrink}
          className="fixed inset-0 z-30 cursor-pointer"
        />
      )}

      {/* Resting hero slot: video NEVER leaves this DOM node; pure GPU transform handles the intro */}
      <div ref={slotRef} className="relative z-0 min-h-0 flex-1">
        <motion.div
          initial={false}
          animate={
            isSolo
              ? soloTransform
                ? {
                    x: soloTransform.x,
                    y: soloTransform.y,
                    scale: soloTransform.scale,
                    opacity: 1,
                  }
                : { x: 0, y: 0, scale: 1, opacity: 0 }
              : { x: 0, y: 0, scale: 1, opacity: 1 }
          }
          transition={
            phase === 'shrinking'
              ? SHRINK_TRANSITION
              : isSolo
                ? {
                    opacity: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
                    x: { duration: 0 },
                    y: { duration: 0 },
                    scale: { duration: 0 },
                  }
                : { duration: 0 }
          }
          className="size-full will-change-transform"
        >
          <video
            ref={videoRef}
            src={profile.heroVideo}
            autoPlay={!reducedMotion}
            loop={!reducedMotion}
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            aria-label={`${profile.name}'s 3D avatar turning in place`}
            className="size-full object-contain"
          />
        </motion.div>
      </div>

      <motion.div
        inert={!showTitle}
        className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        initial={reducedMotion ? false : { opacity: 0, y: 28 }}
        animate={showTitle ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={TITLE_TRANSITION}
      >
        <h1 className="max-w-[14ch] text-[clamp(2.5rem,7vw,6rem)] leading-[0.92] font-medium tracking-[-0.04em] text-balance">
          {profile.name}, {profile.role.toLowerCase()}.
        </h1>

        <div className="flex flex-row items-end justify-between gap-6 sm:flex-col sm:items-end sm:gap-3">
          {profile.available && (
            <p className="flex items-center gap-2 text-sm text-ink-soft">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-signal/60 motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-signal" />
              </span>
              {profile.availability}
            </p>
          )}
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-base font-medium underline decoration-line-strong decoration-1 transition-colors hover:decoration-ink"
          >
            Start a project
            <ArrowDownRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
