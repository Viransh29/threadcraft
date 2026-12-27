/**
 * AtelierAmbientBackdrop:
 * Ultra-lightweight, zero-jank craft-themed UI background at -z-10.
 * Avoids fullscreen animated SVG stroke-dashoffset repaints and moving 1px grids;
 * uses static linen weave texture, two compact edge dye washes, and small
 * cached 52x52px embroidered star motifs rotating gently on outer margins.
 */
export default function AtelierAmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Crisp static woven linen grain (zero frame repaint cost) */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(29, 38, 59, 0.025) 1px, transparent 1px), linear-gradient(rgba(217, 83, 47, 0.022) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Top-right compact terracotta dye glow */}
      <div
        className="atelier-aura-a absolute -top-24 -right-20 h-[340px] w-[340px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 83, 47, 0.085) 0%, rgba(217, 83, 47, 0.025) 45%, transparent 72%)',
        }}
      />

      {/* Bottom-left compact brass & sage warmth glow */}
      <div
        className="atelier-aura-b absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(223, 168, 55, 0.1) 0%, rgba(45, 106, 79, 0.03) 48%, transparent 72%)',
        }}
      />

      {/* Small localized embroidered French-knot corner motifs (52x52px cached bitmaps) */}
      <svg
        width="52"
        height="52"
        viewBox="0 0 52 52"
        fill="none"
        className="atelier-motif-drift hidden md:block absolute right-10 top-28 opacity-45"
      >
        <circle
          cx="26"
          cy="26"
          r="21"
          stroke="#D9532F"
          strokeOpacity="0.32"
          strokeDasharray="3 5"
        />
        <path
          d="M26 13 L28.8 23.2 L39 26 L28.8 28.8 L26 39 L23.2 28.8 L13 26 L23.2 23.2 Z"
          stroke="#DFA837"
          strokeWidth="1.2"
        />
      </svg>

      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        className="atelier-motif-drift-reverse hidden md:block absolute left-8 bottom-24 opacity-40"
      >
        <circle
          cx="24"
          cy="24"
          r="19"
          stroke="#2D6A4F"
          strokeOpacity="0.3"
          strokeDasharray="2.5 5"
        />
        <path
          d="M24 14 L26.2 21.8 L34 24 L26.2 26.2 L24 34 L21.8 26.2 L14 24 L21.8 21.8 Z"
          stroke="#D9532F"
          strokeWidth="1.15"
        />
      </svg>
    </div>
  )
}
