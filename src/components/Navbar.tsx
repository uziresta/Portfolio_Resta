import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

// Two eyes whose pupils follow the pointer. Re-measures after navbar reveal & resize, skips when reduced motion is on.
function Eyes({ visible }: { visible: boolean }) {
  const pupils = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let centers: { x: number; y: number }[] = []
    const measure = () => {
      centers = pupils.current.map((pupil) => {
        const eye = pupil?.parentElement
        if (!eye) return { x: 0, y: 0 }
        const r = eye.getBoundingClientRect()
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
      })
    }

    // Re-measure right away and once the 700ms header reveal transition finishes.
    measure()
    const settleTimer = window.setTimeout(measure, 750)

    const onMove = (e: PointerEvent) => {
      for (let i = 0; i < pupils.current.length; i++) {
        const pupil = pupils.current[i]
        const center = centers[i]
        if (!pupil || !center) continue
        const angle = Math.atan2(e.clientY - center.y, e.clientX - center.x)
        pupil.style.transform = `translate(${Math.cos(angle) * 3.5}px, ${Math.sin(angle) * 3.5}px)`
      }
    }

    window.addEventListener('resize', measure, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.clearTimeout(settleTimer)
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', onMove)
    }
  }, [visible])

  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {[0, 1].map((i) => (
        <span key={i} className="grid size-[18px] place-items-center rounded-full bg-ink">
          <span
            ref={(el) => {
              pupils.current[i] = el
            }}
            className="size-[7px] rounded-full bg-stage transition-transform duration-100 ease-out"
          />
        </span>
      ))}
    </span>
  )
}

type NavbarProps = {
  visible?: boolean
}

export function Navbar({ visible = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,opacity,transform] duration-700 ease-out ${
        scrolled ? 'border-b border-line bg-stage/85 backdrop-blur-md' : 'border-b border-transparent'
      } ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}`}
    >
      <nav aria-label="Main" className="flex h-16 items-center justify-between gap-6 px-4 sm:px-8">
        <a href="#top" className="text-[15px] font-medium tracking-[-0.01em] no-underline">
          {profile.name}
        </a>
        <ul className="hidden items-center gap-7 text-sm text-ink-soft md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="no-underline transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <a href="#contact" className="text-sm text-ink-soft no-underline transition-colors hover:text-ink md:hidden">
            Contact
          </a>
          <Eyes visible={visible} />
        </div>
      </nav>
    </header>
  )
}
