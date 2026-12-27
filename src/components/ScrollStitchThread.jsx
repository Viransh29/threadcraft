import { useEffect, useRef } from 'react'

/**
 * 120fps Zero-Rerender Delta-Time GPU Stitched Scroll Progress Seam:
 * - Zero React state updates or layout/clip-path recalculations during scroll.
 * - Uses framerate-independent exponential smoothing (`1 - exp(-15 * dt)`) so 60Hz,
 *   120Hz, and 144Hz screens track identically smooth without jumps.
 */
export default function ScrollStitchThread() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  const clipOuterRef = useRef(null)
  const clipInnerRef = useRef(null)
  const needleRef = useRef(null)

  useEffect(() => {
    let target = 0
    let current = 0
    let rafId = null
    let lastTime = performance.now()
    let trackH = 300

    const readScrollTarget = () => {
      if (trackRef.current) {
        trackH = trackRef.current.clientHeight || trackH
      }
      const docH =
        document.documentElement.scrollHeight - window.innerHeight
      target = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0
    }

    const applyTransforms = (p, velocityTilt = 0) => {
      const hiddenPct = (1 - p) * 100
      if (clipOuterRef.current) {
        clipOuterRef.current.style.transform = `translate3d(0, ${-hiddenPct.toFixed(3)}%, 0)`
      }
      if (clipInnerRef.current) {
        clipInnerRef.current.style.transform = `translate3d(0, ${hiddenPct.toFixed(3)}%, 0)`
      }
      if (needleRef.current) {
        needleRef.current.style.transform = `translate3d(-50%, ${(p * trackH).toFixed(2)}px, 0) rotate(${velocityTilt.toFixed(2)}deg)`
      }
      if (containerRef.current) {
        containerRef.current.style.opacity = window.scrollY > 30 ? '1' : '0'
      }
    }

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      const diff = target - current
      if (Math.abs(diff) < 0.00025) {
        current = target
        applyTransforms(current, 0)
        rafId = null
        return
      }

      const alpha = 1 - Math.exp(-15 * dt)
      current += diff * alpha
      const tilt = Math.max(-7, Math.min(7, diff * 46))
      applyTransforms(current, tilt)
      rafId = requestAnimationFrame(tick)
    }

    const schedule = () => {
      readScrollTarget()
      if (containerRef.current) {
        containerRef.current.style.opacity = window.scrollY > 30 ? '1' : '0'
      }
      if (rafId === null) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    readScrollTarget()
    current = target
    applyTransforms(current, 0)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{ opacity: 0, transition: 'opacity 240ms ease-out' }}
      className="pointer-events-none fixed right-3 xl:right-4 top-28 bottom-24 z-20 hidden lg:flex w-4 flex-col items-center select-none"
      aria-hidden="true"
    >
      {/* Top French-knot anchor */}
      <span className="h-2.5 w-2.5 rounded-full bg-terracotta ring-2 ring-linen shadow-xs shrink-0" />

      {/* Straight vertical seam track */}
      <div ref={trackRef} className="relative my-2 flex-1 w-4 flex justify-center">
        {/* Faint tailor chalk guide */}
        <div
          className="h-full w-[1.5px]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(29,38,59,0.14) 0 4px, transparent 4px 10px)',
          }}
        />

        {/* GPU zero-stretch double-translate stitch reveal */}
        <div className="absolute inset-y-0 w-[3px] overflow-hidden rounded-full">
          <div
            ref={clipOuterRef}
            className="h-full w-full overflow-hidden will-change-transform"
          >
            <div
              ref={clipInnerRef}
              className="h-full w-full will-change-transform"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, #D9532F 0 8px, #DFA837 8px 11px, transparent 11px 15px)',
              }}
            />
          </div>
        </div>

        {/* Pure translate3d gliding sewing needle point */}
        <div
          ref={needleRef}
          className="absolute left-1/2 top-0 -mt-2.5 drop-shadow-[0_1px_3px_rgba(29,38,59,0.32)] will-change-transform"
        >
          <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
            <line
              x1="7"
              y1="2"
              x2="7"
              y2="19"
              stroke="#1D263B"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <ellipse
              cx="7"
              cy="4.5"
              rx="1.25"
              ry="2.2"
              fill="#FFFDF9"
              stroke="#D9532F"
              strokeWidth="1.05"
            />
          </svg>
        </div>
      </div>

      {/* Bottom hem bead */}
      <span className="h-2 w-2 rounded-full bg-linen ring-1 ring-ink/25 shrink-0" />
    </div>
  )
}
