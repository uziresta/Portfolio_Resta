import { capabilities } from '../data/portfolio'

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-line px-4 py-20 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2
          id="capabilities-heading"
          className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.035em]"
        >
          What I build
        </h2>
        <p className="max-w-[44ch] text-sm leading-relaxed text-ink-soft">
          End-to-end web products, internal business tools, and applied computer vision built to run cleanly in production.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
        {capabilities.map((cap) => (
          <article key={cap.name} className="flex flex-col justify-between gap-7 bg-stage p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{cap.name}</h3>
              <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-ink-soft">{cap.detail}</p>

              <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ink-soft">
                {cap.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-ink-mute" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="flex flex-wrap gap-1.5">
              {cap.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded border border-line bg-raised px-2.5 py-1 font-mono text-xs text-ink-soft"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
