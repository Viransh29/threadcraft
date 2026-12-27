import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BrandEmblemSvg } from './AnimatedCraftIcons'

const INDIC_CRAFT_WORDS = [
  'हस्तकला',
  'હસ્તકલા',
  'कला',
  'ಹಸ್ತಕಲೆ',
  'హస్తకళ',
  'ਹਸਤਕਲਾ',
  'কলা',
  'கலை',
  'കല',
  'हस्तकला',
]

function getInitialScale() {
  if (typeof window === 'undefined') return 1.62
  const vw = window.innerWidth
  if (vw < 400) return 1.18
  if (vw < 640) return 1.36
  return 1.62
}

/**
 * 120fps Zero-Rerender Handcrafting Swatch Preloader:
 * - Drives all sewing paths (perimeter running stitch, twin botanical vines,
 *   woven collar-shield logo, seam bar, gliding needle tip, and percentage text)
 *   directly via DOM refs in `requestAnimationFrame` with ZERO React state updates
 *   during load so rendering stays silk-smooth across 60Hz/120Hz/144Hz screens.
 * - Uses native Web Animations API on settle so the crest + wordmark glide seamlessly
 *   into `#hero-brand-inner` with zero stutter.
 */
export default function EmbroideryPreloader({ onComplete }) {
  const [done, setDone] = useState(false)
  const initialScale = getInitialScale()

  const rootRef = useRef(null)
  const backdropRef = useRef(null)
  const swatchCardRef = useRef(null)
  const lockupRef = useRef(null)
  const emblemSvgRef = useRef(null)
  const frameTrackRef = useRef(null)
  const vineLeftRef = useRef(null)
  const vineRightRef = useRef(null)
  const vineBudsRef = useRef(null)
  const barTrackRef = useRef(null)
  const barFillRef = useRef(null)
  const needleCarrierRef = useRef(null)
  const pctRef = useRef(null)
  const kalaWordRef = useRef(null)
  const quoteRef = useRef(null)

  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const svg = emblemSvgRef.current
    const framePath = frameTrackRef.current
    const vineL = vineLeftRef.current
    const vineR = vineRightRef.current

    const getLen = (el, fallback) => {
      try {
        return el?.getTotalLength?.() || fallback
      } catch {
        return fallback
      }
    }

    if (framePath) {
      framePath.style.strokeDasharray = '100'
      framePath.style.strokeDashoffset = '100'
    }

    const vineLLen = getLen(vineL, 95)
    const vineRLen = getLen(vineR, 95)
    if (vineL) {
      vineL.style.strokeDasharray = `${vineLLen}`
      vineL.style.strokeDashoffset = `${vineLLen}`
    }
    if (vineR) {
      vineR.style.strokeDasharray = `${vineRLen}`
      vineR.style.strokeDashoffset = `${vineRLen}`
    }

    const crestPath = svg?.querySelector('[data-stitch-path="crest"]')
    const needlePath = svg?.querySelector('[data-stitch-path="needle"]')
    const stemPath = svg?.querySelector('[data-stitch-path="stem"]')
    const silkPath = svg?.querySelector('[data-stitch-path="silk"]')
    const hemEl = svg?.querySelector('[data-stitch-fade="hem"]')
    const tipEl = svg?.querySelector('[data-stitch-fade="tip"]')
    const eyeEl = svg?.querySelector('[data-stitch-fade="eye"]')
    const leavesEl = svg?.querySelector('[data-stitch-fade="leaves"]')

    const crestLen = getLen(crestPath, 108)
    const needleLen = getLen(needlePath, 18)
    const stemLen = getLen(stemPath, 13)
    const silkLen = getLen(silkPath, 34)

    for (const [el, len] of [
      [crestPath, crestLen],
      [needlePath, needleLen],
      [stemPath, stemLen],
      [silkPath, silkLen],
    ]) {
      if (el) {
        el.style.strokeDasharray = `${len}`
        el.style.strokeDashoffset = `${len}`
      }
    }

    const stitchDuration = 1950
    const settleDuration = 920
    const start = performance.now()
    let rafId = null
    let cancelled = false
    let lastPctText = ''
    let lastKalaWord = ''
    let settleStarted = false
    let settleStart = 0
    let settleDx = 0
    let settleDy = 0

    const measureSettleDelta = () => {
      const inner = document.getElementById('hero-brand-inner')
      const rootRect = rootRef.current?.getBoundingClientRect()
      if (inner && rootRect && rootRect.width > 0 && rootRect.height > 0) {
        const innerRect = inner.getBoundingClientRect()
        if (innerRect.width > 0 && innerRect.height > 0) {
          const anchorX = rootRect.left + rootRect.width * 0.5
          const anchorY = rootRect.top + rootRect.height * 0.46
          settleDx = innerRect.left + innerRect.width * 0.5 - anchorX
          settleDy = innerRect.top + innerRect.height * 0.5 - anchorY
          return
        }
      }
      const vh = document.documentElement.clientHeight || window.innerHeight
      settleDx = 0
      settleDy = 62 - vh * 0.46
    }

    const onViewportChange = () => {
      if (settleStarted && !cancelled) {
        measureSettleDelta()
      }
    }
    window.addEventListener('resize', onViewportChange)
    window.addEventListener('scroll', onViewportChange, { passive: true })
    document.fonts?.ready?.then(() => {
      if (settleStarted && !cancelled) measureSettleDelta()
    })

    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
    const easeInOutCubic = (x) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
    const easeInOutSine = (x) => -(Math.cos(Math.PI * x) - 1) / 2

    const tick = (now) => {
      if (cancelled) return
      const elapsed = now - start

      if (!settleStarted) {
        const t = clamp01(elapsed / stitchDuration)
        // Smooth continuous curve without stalling at the tail
        const eased = easeInOutSine(t)
        const p = 0.04 + eased * 0.96

        // 0. Fade-rise catchy editorial motto smoothly inside swatch
        if (quoteRef.current) {
          const q = clamp01((eased - 0.04) / 0.26)
          quoteRef.current.style.opacity = q.toFixed(3)
          quoteRef.current.style.transform = `translate3d(0, ${((1 - q) * 8).toFixed(2)}px, 0)`
        }

        // 1. Perimeter tailor seam stitches seamlessly around swatch card
        if (framePath) {
          const frameRatio = clamp01(eased / 0.94)
          if (frameRatio >= 1) {
            framePath.style.strokeDasharray = 'none'
            framePath.style.strokeDashoffset = '0'
          } else {
            framePath.style.strokeDashoffset = `${(100 * (1 - frameRatio)).toFixed(2)}`
          }
        }

        // 2. Twin botanical vines embroider symmetrically above the crest
        const vineRatio = clamp01((eased - 0.06) / 0.72)
        if (vineL) vineL.style.strokeDashoffset = `${(vineLLen * (1 - vineRatio)).toFixed(2)}`
        if (vineR) vineR.style.strokeDashoffset = `${(vineRLen * (1 - vineRatio)).toFixed(2)}`
        if (vineBudsRef.current) {
          vineBudsRef.current.style.opacity = `${clamp01((eased - 0.62) / 0.24).toFixed(3)}`
        }

        // 3. Center BrandEmblemSvg stitches line-by-line at 120fps float precision
        if (crestPath) {
          const cr = clamp01(eased / 0.54)
          crestPath.style.strokeDashoffset = `${(crestLen * (1 - cr)).toFixed(2)}`
        }
        if (hemEl) {
          hemEl.style.opacity = `${(clamp01((eased - 0.26) / 0.22) * 0.92).toFixed(3)}`
        }
        if (needlePath) {
          const nr = clamp01((eased - 0.2) / 0.36)
          needlePath.style.strokeDashoffset = `${(needleLen * (1 - nr)).toFixed(2)}`
        }
        if (eyeEl) {
          eyeEl.style.opacity = `${clamp01((eased - 0.4) / 0.14).toFixed(3)}`
        }
        if (tipEl) {
          tipEl.style.opacity = `${clamp01((eased - 0.5) / 0.12).toFixed(3)}`
        }
        if (stemPath) {
          const sr = clamp01((eased - 0.34) / 0.32)
          stemPath.style.strokeDashoffset = `${(stemLen * (1 - sr)).toFixed(2)}`
        }
        if (leavesEl) {
          leavesEl.style.opacity = `${clamp01((eased - 0.56) / 0.22).toFixed(3)}`
        }
        if (silkPath) {
          const skr = clamp01((eased - 0.44) / 0.48)
          silkPath.style.strokeDashoffset = `${(silkLen * (1 - skr)).toFixed(2)}`
        }

        // 4. Bottom seam track + live bobbing hand-sewing needle gliding flush at stitch tip
        if (barFillRef.current) {
          barFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`
        }
        if (needleCarrierRef.current && barTrackRef.current) {
          const trackW = barTrackRef.current.clientWidth || 168
          const x = p * trackW
          const amp = t < 0.85 ? 2.2 : 2.2 * (1 - (t - 0.85) / 0.15)
          const stitchBob = Math.sin(elapsed * 0.017) * Math.max(0, amp)
          needleCarrierRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${stitchBob.toFixed(2)}px, 0)`
        }

        // 5. Imperative DOM text updates only when visible string changes
        const pct = Math.min(100, Math.max(4, Math.round(p * 100)))
        const pctStr = `${String(pct).padStart(2, '0')}%`
        if (pctRef.current && pctStr !== lastPctText) {
          lastPctText = pctStr
          pctRef.current.textContent = pctStr
        }

        const nextKalaWord =
          t >= 0.9
            ? 'हस्तकला'
            : INDIC_CRAFT_WORDS[Math.floor(elapsed / 110) % (INDIC_CRAFT_WORDS.length - 1)]
        if (kalaWordRef.current && nextKalaWord !== lastKalaWord) {
          lastKalaWord = nextKalaWord
          kalaWordRef.current.textContent = nextKalaWord
        }

        if (t >= 1) {
          settleStarted = true
          settleStart = now
          measureSettleDelta()
          if (backdropRef.current) {
            backdropRef.current.style.pointerEvents = 'none'
          }
        }
        rafId = requestAnimationFrame(tick)
        return
      }

      // Continuous Phase B: zero-freeze smooth S-curve dissolve + glide to #hero-brand-inner
      const st = clamp01((now - settleStart) / settleDuration)
      const su = easeInOutCubic(st)
      const fadeU = easeInOutSine(clamp01(st / 0.82))

      if (swatchCardRef.current) {
        swatchCardRef.current.style.opacity = `${(1 - fadeU).toFixed(3)}`
        swatchCardRef.current.style.transform = `scale(${(1 - fadeU * 0.045).toFixed(4)})`
      }
      if (backdropRef.current) {
        backdropRef.current.style.opacity = `${(1 - fadeU).toFixed(3)}`
      }
      if (lockupRef.current) {
        const curX = settleDx * su
        const curY = settleDy * su
        const curScale = initialScale + (1 - initialScale) * su
        lockupRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${curScale.toFixed(4)})`
      }

      if (st < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        onCompleteRef.current?.()
        requestAnimationFrame(() => {
          if (!cancelled) setDone(true)
        })
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      window.removeEventListener('resize', onViewportChange)
      window.removeEventListener('scroll', onViewportChange)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [initialScale])

  useEffect(() => {
    const safety = setTimeout(() => {
      onCompleteRef.current?.()
      setDone(true)
    }, 4600)
    return () => clearTimeout(safety)
  }, [])

  if (done) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
      aria-label="Loading Threadcraft"
    >
      {/* LAYER 10: Woven Linen Backdrop + Tailored Swatch Card Stage */}
      <div
        ref={backdropRef}
        className="absolute inset-0 z-10 bg-linen bg-linen-weave pointer-events-auto"
      >
        {/* Corner tailor pattern brackets */}
        <div className="absolute left-5 top-5 sm:left-8 sm:top-8 h-9 w-9 sm:h-10 sm:w-10 border-l-2 border-t-2 border-dashed border-terracotta/65" />
        <div className="absolute right-5 top-5 sm:right-8 sm:top-8 h-9 w-9 sm:h-10 sm:w-10 border-r-2 border-t-2 border-dashed border-sage/65" />
        <div className="absolute left-5 bottom-5 sm:left-8 sm:bottom-8 h-9 w-9 sm:h-10 sm:w-10 border-l-2 border-b-2 border-dashed border-indigo-soft/55" />
        <div className="absolute right-5 bottom-5 sm:right-8 sm:bottom-8 h-9 w-9 sm:h-10 sm:w-10 border-r-2 border-b-2 border-dashed border-brass/75" />

        {/* Centered Compact 3-Row Linen Swatch Canvas */}
        <div
          ref={swatchCardRef}
          className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[min(88vw,390px)] rounded-[24px] border border-ink/10 bg-linen-dark/55 px-5 py-4 sm:px-7 sm:py-5 shadow-[0_28px_75px_-22px_rgba(29,38,59,0.16)] grid grid-rows-[1fr_auto_1fr] items-center justify-items-center"
        >
          {/* Live SVG Running Stitch Sewing Around the Compact Swatch Perimeter */}
          <svg
            viewBox="0 0 390 268"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <rect
              x="10"
              y="10"
              width="370"
              height="248"
              rx="18"
              vectorEffect="non-scaling-stroke"
              stroke="rgba(29,38,59,0.09)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <rect
              ref={frameTrackRef}
              pathLength="100"
              x="10"
              y="10"
              width="370"
              height="248"
              rx="18"
              vectorEffect="non-scaling-stroke"
              stroke="url(#swatchSeamGrad)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="swatchSeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D9532F" />
                <stop offset="55%" stopColor="#DFA837" />
                <stop offset="100%" stopColor="#2D6A4F" />
              </linearGradient>
            </defs>
          </svg>

          {/* ROW 1: Compact Atelier Stamp & Hand-Embroidered Botanical Sprig */}
          <div className="relative z-10 self-end pb-2 sm:pb-2.5 flex flex-col items-center gap-1.5 text-center">
            <span className="font-mono text-[8px] sm:text-[8.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Hand-Embroidered Menswear · Ahmedabad
            </span>
            <svg
              width="154"
              height="24"
              viewBox="0 0 180 32"
              fill="none"
              className="shrink-0"
            >
              <path
                ref={vineLeftRef}
                d="M84 18 C72 18, 66 10, 52 10 C40 10, 32 18, 18 18"
                stroke="#2D6A4F"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                ref={vineRightRef}
                d="M96 18 C108 18, 114 10, 128 10 C140 10, 148 18, 162 18"
                stroke="#2D6A4F"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Center knot + blooming terracotta & gold French-knot buds */}
              <g ref={vineBudsRef} style={{ opacity: 0 }}>
                <path
                  d="M90 11 L93 18 L90 25 L87 18 Z"
                  fill="#DFA837"
                />
                <circle cx="52" cy="10" r="2.6" fill="#D9532F" />
                <circle cx="128" cy="10" r="2.6" fill="#D9532F" />
                <circle cx="18" cy="18" r="2" fill="#DFA837" />
                <circle cx="162" cy="18" r="2" fill="#DFA837" />
              </g>
            </svg>
          </div>

          {/* ROW 2: Exact Vertical Center Reserve for Layer 30 Wordmark & Woven Shield */}
          <div className="h-12 sm:h-14 w-full" aria-hidden="true" />

          {/* ROW 3: Compact Editorial Hook + Rapid Multi-Language Hastkala/Kala + Needle Seam */}
          <div className="relative z-10 self-start pt-2 sm:pt-2.5 flex w-full flex-col items-center gap-2 text-center">
            <div ref={quoteRef} style={{ opacity: 0 }}>
              <p className="font-serif text-[16px] sm:text-[18.5px] font-medium text-ink leading-snug tracking-tight">
                Never printed.{' '}
                <span className="italic text-terracotta font-semibold">
                  Stitched to be felt.
                </span>
              </p>
            </div>

            {/* Fast-cycling Indian craft word (Hastkala / Kala across regional scripts) */}
            <div className="h-6 sm:h-7 flex items-center justify-center gap-2.5">
              <span className="h-px w-5 bg-brass/65" />
              <span
                ref={kalaWordRef}
                className="font-sans text-[14px] sm:text-[16px] font-bold tracking-[0.06em] text-terracotta leading-none"
              >
                हस्तकला
              </span>
              <span className="h-px w-5 bg-brass/65" />
            </div>

            <div className="mt-0.5 flex items-center gap-2.5">
              {/* Compact Stitch Track + Moving Hand-Sewing Needle Tip */}
              <div
                ref={barTrackRef}
                className="relative h-[3.5px] w-36 sm:w-44 rounded-full bg-ink/12"
              >
                <div
                  ref={barFillRef}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-indigo-thread via-terracotta to-brass"
                  style={{ transform: 'scaleX(0.04)' }}
                />

                {/* Bobbing Mini Sewing Needle pulling silk stitch */}
                <div
                  ref={needleCarrierRef}
                  className="pointer-events-none absolute -top-3.5 left-0 -ml-1.5"
                  style={{ transform: 'translate3d(6px, 0px, 0)' }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 18 18"
                    fill="none"
                    style={{ transform: 'rotate(-34deg)' }}
                  >
                    <line
                      x1="9"
                      y1="2.5"
                      x2="9"
                      y2="16"
                      stroke="#1D263B"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <ellipse
                      cx="9"
                      cy="4.2"
                      rx="1.15"
                      ry="1.9"
                      fill="#FFFDF9"
                      stroke="#DFA837"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>

              <span
                ref={pctRef}
                className="w-8 text-right font-mono text-[10px] font-bold tabular-nums tracking-wider text-ink/85"
              >
                04%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* LAYER 30: Center Brand Lockup driven at 120fps & settled cleanly onto #hero-brand-inner */}
      <div
        ref={lockupRef}
        className="absolute left-1/2 top-[46%] z-30 flex items-center gap-2 sm:gap-2.5 whitespace-nowrap"
        style={{
          transform: `translate3d(0px, 0px, 0) translate(-50%, -50%) scale(${initialScale})`,
        }}
      >
        <BrandEmblemSvg progress={0} svgRef={emblemSvgRef} />

        <span className="font-serif text-xl sm:text-[26px] font-bold tracking-[0.05em] lowercase text-ink leading-none">
          threadcraft
        </span>
      </div>
    </div>
  )
}
