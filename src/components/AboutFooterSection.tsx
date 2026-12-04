import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { about, profile } from '../data/portfolio'

const currentYear = new Date().getFullYear()

export function AboutFooterSection() {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <>
      <section id="about" aria-labelledby="about-heading" className="border-t border-line px-4 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-medium tracking-[-0.035em] text-balance"
            >
              Clean architecture, tactile interfaces.
            </h2>
            <p className="mt-4 font-mono text-xs text-ink-mute">{profile.location}</p>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-ink-soft lg:col-span-7">
            {about.map((paragraph, i) => (
              <p key={i} className="max-w-[65ch]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-line px-4 pt-16 pb-10 sm:px-8 sm:pt-20">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-medium tracking-[-0.035em]">
              Let&apos;s build something.
            </h2>
            <p className="mt-3 text-sm text-ink-soft">
              Have a product or site in mind? Reach out directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-stage transition-colors hover:bg-ink-soft cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-4" aria-hidden="true" />
                  <span>Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" aria-hidden="true" />
                  <span>Copy {profile.email}</span>
                </>
              )}
            </button>

            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-line bg-raised px-4 py-2.5 text-sm text-ink-soft no-underline transition-colors hover:border-line-strong hover:text-ink"
              >
                {s.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-ink-mute">
          <span>
            © {currentYear} {profile.name}
          </span>
          <span>{profile.role}</span>
        </div>
      </footer>
    </>
  )
}
