import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ShoppingBag } from 'lucide-react'

function easeInOutQuartSmooth(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
}

function getFlightCurve(flight) {
  const { startX, startY, targetX, targetY } = flight
  const dx = targetX - startX
  const dy = targetY - startY

  // Graceful curved arc toward the Navbar Atelier Bag
  const cx =
    Math.abs(dx) < 130
      ? Math.max(48, startX - 90)
      : startX + dx * 0.28
  const cy = Math.max(
    42,
    Math.min(startY, targetY) + Math.abs(dy) * 0.14 - 36
  )

  return { startX, startY, cx, cy, targetX, targetY, dx }
}

function FlyingGarmentParcel({ flight, onLand }) {
  const parcelRef = useRef(null)
  const pathRef = useRef(null)
  const glowPathRef = useRef(null)
  const maskPathRef = useRef(null)
  const landedRef = useRef(false)
  const onLandRef = useRef(onLand)
  onLandRef.current = onLand

  const curve = getFlightCurve(flight)
  const d = `M ${curve.startX} ${curve.startY} Q ${curve.cx} ${curve.cy} ${curve.targetX} ${curve.targetY}`
  const maskId = `flight-mask-${String(flight.id).replace(/[^a-zA-Z0-9_-]/g, '')}`

  useEffect(() => {
    const duration = 740
    let rafId = null
    let startTime = null

    const finishOnce = () => {
      if (!landedRef.current) {
        landedRef.current = true
        onLandRef.current(flight)
      }
    }

    const totalLen = glowPathRef.current?.getTotalLength?.() || 400
    if (maskPathRef.current) {
      maskPathRef.current.style.strokeDasharray = `${totalLen}`
      maskPathRef.current.style.strokeDashoffset = `${totalLen}`
    }
    if (glowPathRef.current) {
      glowPathRef.current.style.strokeDasharray = `${totalLen}`
      glowPathRef.current.style.strokeDashoffset = `${totalLen}`
    }

    const step = (ts) => {
      if (startTime === null) startTime = ts
      const elapsed = ts - startTime
      const raw = Math.min(1, elapsed / duration)
      const u = easeInOutQuartSmooth(raw)
      const inv = 1 - u

      const x =
        inv * inv * curve.startX +
        2 * inv * u * curve.cx +
        u * u * curve.targetX
      const y =
        inv * inv * curve.startY +
        2 * inv * u * curve.cy +
        u * u * curve.targetY

      // Pickup pop on launch, then smooth magnetic tuck into bag
      const scale =
        raw < 0.18
          ? 0.78 + (raw / 0.18) * 0.28
          : 1.06 - ((raw - 0.18) / 0.82) * 0.84

      const tiltDir = curve.dx >= 0 ? 1 : -1
      const rot = Math.sin(raw * Math.PI) * 10 * tiltDir
      const opacity = raw < 0.84 ? 1 : Math.max(0, 1 - (raw - 0.84) / 0.16)

      if (parcelRef.current) {
        parcelRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`
        parcelRef.current.style.opacity = `${opacity}`
      }

      const trailFade =
        raw < 0.62 ? 0.9 : Math.max(0, 0.9 * (1 - (raw - 0.62) / 0.38))

      if (maskPathRef.current) {
        maskPathRef.current.style.strokeDashoffset = `${totalLen * (1 - u)}`
      }
      if (glowPathRef.current) {
        glowPathRef.current.style.strokeDashoffset = `${totalLen * (1 - u)}`
        glowPathRef.current.style.opacity = `${trailFade * 0.4}`
      }
      if (pathRef.current) {
        pathRef.current.style.opacity = `${trailFade * 0.9}`
      }

      if (raw < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        finishOnce()
      }
    }

    rafId = requestAnimationFrame(step)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [
    flight.id,
    curve.startX,
    curve.startY,
    curve.cx,
    curve.cy,
    curve.targetX,
    curve.targetY,
    curve.dx,
  ])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Golden-terracotta embroidered stitch flight arc */}
      <svg className="h-full w-full" aria-hidden="true">
        <defs>
          <mask id={maskId}>
            <path
              ref={maskPathRef}
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <path
          ref={glowPathRef}
          d={d}
          fill="none"
          stroke="#D9532F"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="#DFA837"
          strokeWidth="2.2"
          strokeDasharray="7 6"
          strokeLinecap="round"
          mask={`url(#${maskId})`}
        />
      </svg>

      {/* Flying garment preview card */}
      <div
        ref={parcelRef}
        style={{
          transform: `translate3d(${curve.startX}px, ${curve.startY}px, 0) translate(-50%, -50%) scale(0.78)`,
          willChange: 'transform, opacity',
        }}
        className="fixed left-0 top-0 h-[92px] w-[74px] overflow-hidden rounded-2xl border-2 border-terracotta bg-linen p-1 shadow-[0_18px_40px_-8px_rgba(217,83,47,0.55)] ring-2 ring-brass/70"
      >
        <img
          src={flight.image}
          alt={flight.name}
          className="h-full w-full rounded-xl object-cover object-top"
        />
        <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[9px] font-bold text-linen shadow">
          +1
        </span>
      </div>
    </div>
  )
}

export default function CartFlightOverlay({
  flights,
  onFlightLand,
  deliveryToast,
  onOpenCart,
  onDismissToast,
}) {
  return (
    <>
      {flights.map((flight) => (
        <FlyingGarmentParcel
          key={flight.id}
          flight={flight}
          onLand={onFlightLand}
        />
      ))}

      {/* Subtle receipt toast anchored beneath Navbar Atelier Bag */}
      <AnimatePresence>
        {deliveryToast && (
          <motion.div
            key={deliveryToast.key}
            initial={{ opacity: 0, y: -10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="fixed left-3 right-3 sm:left-auto sm:right-6 top-[100px] sm:top-[104px] z-40 flex items-center justify-between sm:justify-start gap-3 rounded-2xl border border-ink/12 bg-linen/96 px-3.5 py-2.5 shadow-[0_16px_40px_-10px_rgba(29,38,59,0.28)] backdrop-blur-md"
          >
            <img
              src={deliveryToast.image}
              alt={deliveryToast.name}
              className="h-10 w-8 rounded-lg object-cover object-top border border-ink/10"
            />
            <div className="min-w-0 max-w-[180px] sm:max-w-[220px]">
              <p className="flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sage">
                <Check className="h-3 w-3" /> Delivered to Bag
              </p>
              <p className="truncate font-serif text-sm font-semibold text-ink">
                {deliveryToast.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onDismissToast?.()
                onOpenCart?.()
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-linen hover:bg-terracotta transition-colors cursor-pointer shrink-0"
            >
              <ShoppingBag className="h-3 w-3" />
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
