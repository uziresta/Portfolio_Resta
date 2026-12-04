import { useEffect, useMemo, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '../data/portfolio'
import type { OriginRect } from './WorkSection'
import { ProjectArtwork } from './ProjectArtwork'

type ProjectModalProps = {
  project: Project | null
  originRect: OriginRect | null
  onClose: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

type ModalDialogProps = {
  project: Project
  originRect: OriginRect | null
  onClose: () => void
}

function ModalDialog({ project, originRect, onClose }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const reducedMotion = useReducedMotion()

  // Compute FLIP delta from the clicked card's viewport rect to the centered modal.
  const morphFrom = useMemo(() => {
    if (!originRect || reducedMotion) {
      return { x: 0, y: 20, scaleX: 0.97, scaleY: 0.97 }
    }
    const vw = window.innerWidth
    const vh = window.innerHeight
    const targetW = Math.min(672, vw - (vw >= 640 ? 48 : 0))
    const targetH = Math.min(660, vh * 0.86)
    const cardCenterX = originRect.left + originRect.width / 2
    const cardCenterY = originRect.top + originRect.height / 2
    const targetCenterX = vw / 2
    const targetCenterY = vw >= 640 ? vh / 2 : vh - targetH / 2

    return {
      x: cardCenterX - targetCenterX,
      y: cardCenterY - targetCenterY,
      scaleX: Math.max(0.35, Math.min(1, originRect.width / targetW)),
      scaleY: Math.max(0.35, Math.min(1, originRect.height / targetH)),
    }
  }, [originRect, reducedMotion])

  useEffect(() => {
    closeButtonRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        if (nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault()
          ;(e.shiftKey ? last : first).focus()
          return
        }
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        initial={{
          x: morphFrom.x,
          y: morphFrom.y,
          scaleX: morphFrom.scaleX,
          scaleY: morphFrom.scaleY,
          opacity: 0.35,
        }}
        animate={{
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
        }}
        exit={{
          x: morphFrom.x,
          y: morphFrom.y,
          scaleX: morphFrom.scaleX,
          scaleY: morphFrom.scaleY,
          opacity: 0,
          transition: { duration: 0.32, ease: [0.32, 0.72, 0, 1] },
        }}
        className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-line-strong bg-raised p-6 shadow-[0_36px_90px_rgba(0,0,0,0.95)] will-change-transform sm:rounded-xl sm:p-8"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.08, duration: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
        >
          <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="font-mono text-xs text-ink-mute">
                {project.category} · {project.year}
              </p>
              <h3
                id="modal-project-title"
                className="mt-1.5 text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-stage text-ink-soft transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-center rounded-lg border border-line bg-[radial-gradient(circle_at_50%_0%,#1c1c1e_0%,#09090a_70%,#050505_100%)] p-6">
              <ProjectArtwork slug={project.slug} className="w-full max-w-sm" />
            </div>

            <p className="text-base leading-relaxed text-ink">{project.summary}</p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-stage p-4">
                <h4 className="font-mono text-xs uppercase text-ink-mute">Challenge</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.challenge}</p>
              </div>
              <div className="rounded-lg border border-line bg-stage p-4">
                <h4 className="font-mono text-xs uppercase text-ink-mute">Approach</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.approach}</p>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase text-ink-mute">Stack</h4>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-line bg-stage px-2.5 py-1 font-mono text-xs text-ink-soft"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <p className="font-mono text-xs text-signal">{project.outcome}</p>
            <div className="flex items-center gap-2.5">
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-medium text-stage no-underline transition-colors hover:bg-ink-soft"
                >
                  Live site
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && project.repoUrl !== '#' && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-line bg-stage px-4 py-2 text-sm text-ink-soft no-underline transition-colors hover:border-line-strong hover:text-ink"
                >
                  Source
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectModal({ project, originRect, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <ModalDialog
          key={project.slug}
          project={project}
          originRect={originRect}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  )
}
