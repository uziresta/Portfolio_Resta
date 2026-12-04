import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play, ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

export type OriginRect = {
  left: number
  top: number
  width: number
  height: number
}

type WorkSectionProps = {
  onSelectProject: (
    project: Project,
    originRect: OriginRect,
    focusTarget: HTMLElement | null,
  ) => void
  forcePaused?: boolean
}

// Repeat each half so even wide desktop screens stay filled across the seamless -50% loop.
const halfTrack = [...projects, ...projects]

export function WorkSection({ onSelectProject, forcePaused = false }: WorkSectionProps) {
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  const renderCards = (items: Project[], isDuplicateGroup: boolean) => (
    <div className="flex shrink-0 gap-3 pr-3" aria-hidden={isDuplicateGroup || undefined}>
      {items.map((project, idx) => {
        const isFirstOccurrence = !isDuplicateGroup && idx < projects.length
        return (
          <button
            key={`${project.slug}-${isDuplicateGroup ? 'b' : 'a'}-${idx}`}
            type="button"
            tabIndex={isFirstOccurrence ? 0 : -1}
            aria-hidden={isFirstOccurrence ? undefined : true}
            aria-label={isFirstOccurrence ? `View ${project.title} case study` : undefined}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              onSelectProject(
                project,
                { left: r.left, top: r.top, width: r.width, height: r.height },
                isFirstOccurrence ? e.currentTarget : null,
              )
            }}
            className="group relative flex aspect-[357/460] w-[clamp(245px,24vw,310px)] shrink-0 flex-col justify-between overflow-hidden rounded-[10px] border border-[#262626] bg-[radial-gradient(circle_at_50%_0%,#1c1c1e_0%,#09090a_68%,#050505_100%)] p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[transform,border-radius,border-color,box-shadow] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-5 hover:scale-[1.025] hover:rounded-[18px] hover:border-[#525252] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_30px_60px_rgba(0,0,0,0.92)] focus-visible:z-20 focus-visible:-translate-y-5 focus-visible:rounded-[18px] cursor-pointer"
          >
            {/* Top metadata bar */}
            <div className="flex w-full items-center justify-between font-mono text-[11px] text-ink-mute">
              <span className="truncate pr-2">{project.category}</span>
              <span className="shrink-0">{project.year}</span>
            </div>

            {/* Floating readable monochrome UI window */}
            <div className="my-auto w-full transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03] group-focus-visible:-translate-y-1.5 group-focus-visible:scale-[1.03]">
              <ProjectArtwork slug={project.slug} />
            </div>

            {/* Bottom title + hover-revealed details cue */}
            <div className="w-full">
              <p className="text-xl font-medium tracking-[-0.03em] text-ink">
                {project.title}
              </p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                {project.pitch}
              </p>
              <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
                <div className="overflow-hidden">
                  <span className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs text-ink">
                    View details
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line py-20 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
        <h2
          id="work-heading"
          className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.035em]"
        >
          Selected work
        </h2>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-ink-mute sm:inline">
            Hover to inspect · Click for details
          </span>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-line bg-raised px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  Resume reel
                </>
              ) : (
                <>
                  <Pause className="size-3.5" aria-hidden="true" />
                  Pause reel
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Full-bleed horizontal moving portrait marquee with exact -50% seam */}
      <div
        className="reel mt-6 overflow-x-clip overflow-y-visible py-8 motion-reduce:overflow-x-auto"
        data-paused={paused || forcePaused}
      >
        <div className={reducedMotion ? 'flex w-max px-4 sm:px-8' : 'reel-track flex w-max'}>
          {reducedMotion ? (
            renderCards(projects, false)
          ) : (
            <>
              {renderCards(halfTrack, false)}
              {renderCards(halfTrack, true)}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
