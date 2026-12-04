import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero, type IntroPhase } from './components/Hero'
import { WorkSection, type OriginRect } from './components/WorkSection'
import { ProjectModal } from './components/ProjectModal'
import { CapabilitiesSection } from './components/CapabilitiesSection'
import { AboutFooterSection } from './components/AboutFooterSection'
import type { Project } from './data/portfolio'

type ActiveSelection = {
  project: Project
  originRect: OriginRect
}

function PortfolioApp() {
  const reducedMotion = useReducedMotion()
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() =>
    reducedMotion ? 'settled' : 'solo',
  )
  const [active, setActive] = useState<ActiveSelection | null>(null)
  const lastTriggerRef = useRef<HTMLElement | null>(null)

  const resolvedPhase: IntroPhase = reducedMotion ? 'settled' : introPhase
  const siteVisible = resolvedPhase !== 'solo'
  const lockScroll = resolvedPhase !== 'settled'

  // Lock scroll cleanly via a single boolean so solo -> shrinking never thrashes overflow.
  useEffect(() => {
    if (!lockScroll) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [lockScroll])

  const handleSelectProject = useCallback(
    (project: Project, originRect: OriginRect, focusTarget: HTMLElement | null) => {
      lastTriggerRef.current = focusTarget
      setActive({ project, originRect })
    },
    [],
  )

  const handleCloseModal = useCallback(() => {
    setActive(null)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  return (
    <div className="min-h-svh overflow-x-clip bg-stage text-ink">
      <Navbar visible={siteVisible} />
      <main>
        <Hero phase={resolvedPhase} onPhaseChange={setIntroPhase} />
        <div
          inert={!siteVisible}
          className={`transition-opacity duration-700 ease-out ${
            siteVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <WorkSection
            onSelectProject={handleSelectProject}
            forcePaused={Boolean(active)}
          />
          <CapabilitiesSection />
          <AboutFooterSection />
        </div>
      </main>
      <ProjectModal
        project={active?.project ?? null}
        originRect={active?.originRect ?? null}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioApp />
    </MotionConfig>
  )
}

export default App
