import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import RollingNumber from './RollingNumber'

const STITCH_COUNT = 8
const THREAD_WISPS = [
  { x: -34, y: -22, rot: -24, color: '#DFA837' },
  { x: 26, y: -28, rot: 18, color: '#D9532F' },
  { x: -18, y: 24, rot: 35, color: '#FFFDF9' },
  { x: 42, y: 18, rot: -15, color: '#DFA837' },
  { x: 6, y: -32, rot: 10, color: '#D9532F' },
  { x: 56, y: -14, rot: 42, color: '#2D6A4F' },
]

/**
 * Ultra-Realistic Woven Seam & Pull-Needle Unstitch Card:
 * - Physical woven cotton-twill upper & lower flaps with fine warp/weft grain
 *   split progressively as you drag the miniature gilded embroidery needle
 *   & trailing silk cord (or tap once cleanly).
 * - Progressive seam separation (`seamGap`) opens a live peek beneath the
 *   lacing before both cloth flaps peel backward in 3D, revealing a woven
 *   ribbon-tied parchment hang-tag for THREAD15 with gentle thread wisps.
 */
export default function StickerDiscountButton({ isPeeled, onPeel, ready = true }) {
  const [unravelPct, setUnravelPct] = useState(isPeeled ? 100 : 0)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [copied, setCopied] = useState(false)
  const cardRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, moved: false })

  const completeUnstitch = () => {
    setUnravelPct(100)
    setIsDragging(false)
    dragRef.current.active = false
    onPeel?.()
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText('THREAD15').catch(() => {})
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleCopyCode = (e) => {
    e.stopPropagation()
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText('THREAD15').catch(() => {})
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const onPointerDown = (e) => {
    if (isPeeled) return
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId)
    } catch {
      // Ignore synthetic capture unsupported cases
    }
    setIsDragging(true)
    dragRef.current = { active: true, startX: e.clientX, moved: false }
  }

  const onPointerMove = (e) => {
    if (!dragRef.current.active || isPeeled || !cardRef.current) return
    const dist = Math.abs(e.clientX - dragRef.current.startX)
    if (dist > 6) dragRef.current.moved = true

    const width = cardRef.current.offsetWidth || 320
    const next = Math.min(100, Math.max(8, Math.round((dist / (width * 0.44)) * 100)))
    setUnravelPct(next)

    if (next >= 62) {
      completeUnstitch()
    }
  }

  const onPointerUp = (e) => {
    if (!dragRef.current.active || isPeeled) return
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId)
    } catch {
      // Ignore
    }
    const wasTap = !dragRef.current.moved
    const pastThreshold = unravelPct >= 36
    dragRef.current.active = false
    setIsDragging(false)

    if (wasTap || pastThreshold) {
      completeUnstitch()
    } else {
      setUnravelPct(0)
    }
  }

  const activeProgress = isPeeled
    ? 100
    : isDragging
      ? unravelPct
      : isHovered
        ? 18
        : 0

  // Subtle physical separation between upper and lower woven flaps while pulling
  const seamGapPx = isDragging ? Math.round((activeProgress / 100) * 10) : isHovered ? 2 : 0

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isPeeled) {
          e.preventDefault()
          completeUnstitch()
        }
      }}
      aria-label="Pull needle cord to unstitch woven label and unlock 15% discount"
      style={{ perspective: '950px' }}
      className="relative h-[104px] sm:h-[112px] w-full max-w-[368px] select-none cursor-pointer touch-none overflow-visible"
    >
      {/* Subtle flying thread wisps on unstitch reveal */}
      <AnimatePresence>
        {isPeeled && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          >
            {THREAD_WISPS.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.5, rotate: 0 }}
                animate={{
                  opacity: [0.95, 1, 0],
                  x: w.x * 2.1,
                  y: w.y * 1.9,
                  scale: [0.6, 1.15, 0.7],
                  rotate: w.rot * 2,
                }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: i * 0.025 }}
                style={{ backgroundColor: w.color }}
                className="absolute h-1 w-3 rounded-full"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* LAYER 0: EMBOSSED PARCHMENT GARMENT HANG-TAG (REVEALED) */}
      <motion.div
        animate={isPeeled ? { scale: [0.97, 1.015, 1] } : { scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(29,38,59,0.02) 0 1px, transparent 1px 4px), repeating-linear-gradient(rgba(217,83,47,0.015) 0 1px, transparent 1px 4px), linear-gradient(135deg, #FFFDF9 0%, #FAF3E5 55%, #ECE0CB 100%)',
        }}
        className="absolute inset-0 z-0 flex items-center justify-between gap-3 rounded-2xl border border-[#C5B397] px-4 sm:px-5 text-ink shadow-[0_22px_50px_-12px_rgba(17,19,26,0.58)]"
      >
        {/* Inner debossed stitch border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-xl border border-dashed border-terracotta/40"
        />

        {/* Woven terracotta silk ribbon loop threaded through brass punch eyelet */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 h-2 w-4 rounded-l-full bg-terracotta/90 shadow-xs"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-ink/85 ring-2 ring-[#C5A375] shadow-inner"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-ink/85"
        />

        <div className="relative flex items-center gap-3 pl-3.5 min-w-0">
          <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-terracotta/12 border border-terracotta/30 text-terracotta font-sticker shadow-inner">
            <span className="text-base font-bold tracking-tight leading-none">
              <RollingNumber value={15} suffix="%" />
            </span>
            <span className="mt-0.5 text-[8px] font-bold uppercase tracking-widest text-terracotta">
              OFF
            </span>
          </div>

          <div className="min-w-0 font-sticker">
            <span className="block text-[9.5px] font-semibold uppercase tracking-[0.15em] text-sage">
              Seam Unstitched
            </span>
            <p className="mt-0.5 text-base sm:text-xl font-bold tracking-[0.12em] text-ink leading-none">
              THREAD15
            </p>
            <span className="mt-1 block text-[10px] sm:text-[10.5px] font-medium text-ink-muted truncate">
              Active on every shirt &amp; tee
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyCode}
          className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 font-sticker text-[11px] font-semibold tracking-wide shadow-sm transition-all cursor-pointer ${
            copied
              ? 'bg-sage text-linen'
              : 'bg-terracotta text-linen hover:bg-terracotta-dark'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </motion.div>

      {/* LAYER 20: TEXTURED WOVEN TWILL FLAPS LACING OVER THE HANG-TAG */}
      <AnimatePresence>
        {!isPeeled && (
          <motion.div
            key="stitched-cover"
            initial={false}
            exit={{ opacity: 1, transition: { duration: 0.48 } }}
            className="absolute inset-0 z-20 rounded-2xl shadow-[0_20px_45px_-12px_rgba(0,0,0,0.52)]"
          >
            {/* Top Woven Cotton Twill Flap */}
            <motion.div
              initial={false}
              animate={{
                y: -seamGapPx,
                rotateX: isDragging ? activeProgress * 0.16 : isHovered ? 3 : 0,
              }}
              exit={{
                y: -54,
                rotateX: 62,
                opacity: 0,
                transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
              }}
              style={{
                transformOrigin: 'top center',
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(255,253,249,0.045) 0 2px, transparent 2px 6px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.03) 0 2px, transparent 2px 6px), linear-gradient(180deg, #F06741 0%, #D9532F 100%)',
                boxShadow:
                  'inset 0 1px 0 rgba(255,253,249,0.32), 0 4px 10px rgba(0,0,0,0.22)',
              }}
              className="absolute inset-x-0 top-0 h-[51.5%] rounded-t-2xl px-4 pt-2.5 flex items-center justify-between border-b border-black/25"
            >
              {/* Needle-pierce eyelets along lower edge */}
              <div className="pointer-events-none absolute inset-x-4 bottom-1 flex justify-between opacity-60">
                {Array.from({ length: STITCH_COUNT }).map((_, i) => (
                  <span key={i} className="h-1 w-1 rounded-full bg-ink/50" />
                ))}
              </div>

              <div className="relative z-10 flex items-center gap-2 font-sticker">
                <span className="h-1.5 w-1.5 rounded-full bg-linen animate-pulse" />
                <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-linen/95">
                  Woven Seam · Pull Needle to Unstitch
                </span>
              </div>
            </motion.div>

            {/* Bottom Woven Cotton Twill Flap */}
            <motion.div
              initial={false}
              animate={{
                y: seamGapPx,
                rotateX: isDragging ? -(activeProgress * 0.16) : isHovered ? -3 : 0,
              }}
              exit={{
                y: 54,
                rotateX: -62,
                opacity: 0,
                transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
              }}
              style={{
                transformOrigin: 'bottom center',
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(255,253,249,0.045) 0 2px, transparent 2px 6px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.03) 0 2px, transparent 2px 6px), linear-gradient(180deg, #CF4B27 0%, #B33716 100%)',
                boxShadow:
                  'inset 0 -1px 0 rgba(0,0,0,0.28), inset 0 2px 4px rgba(255,253,249,0.16)',
              }}
              className="absolute inset-x-0 bottom-0 h-[50%] rounded-b-2xl px-4 pb-3 flex items-end justify-between border-t border-white/15"
            >
              {/* Needle-pierce eyelets along upper edge */}
              <div className="pointer-events-none absolute inset-x-4 top-1 flex justify-between opacity-60">
                {Array.from({ length: STITCH_COUNT }).map((_, i) => (
                  <span key={i} className="h-1 w-1 rounded-full bg-ink/50" />
                ))}
              </div>

              <p className="relative z-10 font-sticker text-base sm:text-[21px] font-bold tracking-tight text-linen">
                Unlock <RollingNumber value={15} suffix="% Off" animateOnView ready={ready} />
              </p>
              <span className="relative z-10 font-sticker text-[9.5px] sm:text-[10.5px] font-semibold text-linen/92">
                {isDragging ? `${activeProgress}% unlaced` : 'Tap or drag needle →'}
              </span>
            </motion.div>

            {/* INTERLOCKED BASTING STITCHES + CONTINUOUS UNLACING RUNNING THREAD & NEEDLE TAB */}
            <motion.div
              exit={{ opacity: 0, scaleX: 1.08, transition: { duration: 0.25 } }}
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between px-4"
            >
              {/* Continuous horizontal running thread underneath the X-stitches */}
              <svg
                viewBox="0 0 240 12"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-4 right-16 top-1/2 -translate-y-1/2 h-3"
                fill="none"
              >
                <motion.line
                  x1="0"
                  y1="6"
                  x2="240"
                  y2="6"
                  stroke="#DFA837"
                  strokeWidth="1.6"
                  strokeDasharray="6 4"
                  animate={{ pathLength: Math.max(0.05, 1 - activeProgress / 66) }}
                  transition={{ duration: 0.12 }}
                />
              </svg>

              <div className="relative z-10 flex flex-1 items-center justify-between pr-2">
                {Array.from({ length: STITCH_COUNT }).map((_, idx) => {
                  const threshold = ((idx + 1) / STITCH_COUNT) * 62
                  const pulledOut = activeProgress >= threshold
                  return (
                    <motion.div
                      key={idx}
                      animate={{
                        scaleY: pulledOut ? 0 : 1,
                        scaleX: pulledOut ? 0.5 : 1,
                        opacity: pulledOut ? 0 : 1,
                        y: pulledOut ? (idx % 2 === 0 ? -8 : 8) : 0,
                      }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="flex items-center justify-center"
                    >
                      <svg
                        width="18"
                        height="20"
                        viewBox="0 0 18 20"
                        fill="none"
                        className="drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.45)]"
                      >
                        <path
                          d="M3 3 L15 17 M15 3 L3 17"
                          stroke="#16181F"
                          strokeOpacity="0.35"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M3 2 L15 16 M15 2 L3 16"
                          stroke="#FFFDF9"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                        <circle cx="9" cy="9" r="1.45" fill="#DFA837" />
                      </svg>
                    </motion.div>
                  )
                })}
              </div>

              {/* Miniature Gilded Sewing Needle & Trailing Cord Pull Tab */}
              <motion.div
                animate={{
                  x: isDragging ? Math.min(30, activeProgress * 0.3) : isHovered ? 7 : [0, 4, 0],
                }}
                transition={
                  isDragging || isHovered
                    ? { type: 'spring', stiffness: 280, damping: 20 }
                    : { duration: 1.9, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-20 flex items-center"
              >
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="-mr-1">
                  <path
                    d="M0 5 Q 6 1, 15 5"
                    stroke="#FFFDF9"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="flex items-center gap-1.5 rounded-full border border-linen/55 bg-ink px-2.5 py-1 shadow-lg">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M2 5 L13 5" stroke="#DFA837" strokeWidth="1.8" strokeLinecap="round" />
                    <ellipse cx="3" cy="5" rx="1.6" ry="1.1" fill="#FFFDF9" stroke="#D9532F" strokeWidth="1" />
                  </svg>
                  <span className="font-sticker text-[9px] font-bold uppercase tracking-wider text-linen">
                    Pull
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
