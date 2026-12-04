type ProjectArtworkProps = {
  slug: string
  className?: string
}

export function ProjectArtwork({ slug, className = '' }: ProjectArtworkProps) {
  if (slug === 'villa-pos') {
    return (
      <div
        aria-hidden="true"
        className={`rounded-lg border border-[#2c2c2e] bg-[#0c0c0e] p-3.5 shadow-2xl ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#1f1f22] pb-2 font-mono text-[10px]">
          <span className="text-[#e5e5e5]">VILLA LEDGER</span>
          <span className="text-[#737373]">DEC 2026</span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono text-[10px]">
          <div className="flex items-center justify-between rounded bg-ink px-2.5 py-1.5 font-medium text-stage">
            <span>VILLA A · CHECK-IN</span>
            <span>05–08</span>
          </div>
          <div className="flex items-center justify-between rounded border border-[#2a2a2e] bg-[#18181b] px-2.5 py-1.5 text-[#d4d4d8]">
            <span>VILLA B · RESERVED</span>
            <span>09–11</span>
          </div>
          <div className="flex items-center justify-between rounded border border-[#222225] bg-[#121214] px-2.5 py-1.5 text-[#8f8f96]">
            <span>FOLIO TOTAL</span>
            <span>PAID ✓</span>
          </div>
        </div>
      </div>
    )
  }

  if (slug === 'aura') {
    return (
      <div
        aria-hidden="true"
        className={`rounded-lg border border-[#2c2c2e] bg-[#0c0c0e] p-3.5 shadow-2xl ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#1f1f22] pb-2 font-mono text-[10px]">
          <span className="text-[#e5e5e5]">YOLOv8 · LIVE</span>
          <span className="text-[#a1a1aa]">58 FPS</span>
        </div>
        <div className="relative mt-2.5 h-28 overflow-hidden rounded border border-[#242428] bg-[#060607] p-2">
          <div className="absolute top-3 left-3 h-16 w-24 border border-ink">
            <span className="inline-block bg-ink px-1 font-mono text-[9px] font-semibold text-stage">
              OBJ 0.96
            </span>
          </div>
          <div className="absolute right-3 bottom-2.5 h-12 w-20 border border-dashed border-[#71717a]">
            <span className="inline-block bg-[#27272a] px-1 font-mono text-[9px] text-[#e5e5e5]">
              REF 0.89
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#71717a]">
          <span>INFERENCE: 14ms</span>
          <span>CUDA</span>
        </div>
      </div>
    )
  }

  // survival-nexus (and fallback)
  return (
    <div
      aria-hidden="true"
      className={`rounded-lg border border-[#2c2c2e] bg-[#0c0c0e] p-3.5 shadow-2xl ${className}`}
    >
      <div className="flex items-center justify-between border-b border-[#1f1f22] pb-2 font-mono text-[10px]">
        <span className="text-[#e5e5e5]">NEXUS HUD</span>
        <span className="text-[#a1a1aa]">DAY 14</span>
      </div>
      <div className="mt-3 space-y-2.5 font-mono text-[10px]">
        <div>
          <div className="mb-1 flex justify-between text-[#a1a1aa]">
            <span>VITALS</span>
            <span>92%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded bg-[#1f1f22]">
            <div className="h-full w-[92%] bg-ink" />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-[#a1a1aa]">
            <span>ENERGY</span>
            <span>68%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded bg-[#1f1f22]">
            <div className="h-full w-[68%] bg-[#a1a1aa]" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-1 text-center text-[9px] text-[#d4d4d8]">
          <span className="rounded border border-[#27272a] bg-[#141416] py-1">CRAFT</span>
          <span className="rounded border border-[#27272a] bg-[#141416] py-1">SCAN</span>
          <span className="rounded bg-ink py-1 font-semibold text-stage">DEPLOY</span>
        </div>
      </div>
    </div>
  )
}
