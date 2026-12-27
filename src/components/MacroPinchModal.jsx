import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, RotateCcw, X } from 'lucide-react'

/**
 * Scroll-locked Macro & Touch Pinch-to-Zoom Lightbox:
 * - Prevents background page scroll while open (`document.body.style.overflow = 'hidden'`).
 * - Supports 2-finger pinch-to-zoom (1x - 4x), 1-finger pan when zoomed,
 *   double-tap zoom toggle, wheel zoom, and crisp +/-/Reset controls.
 */
export default function MacroPinchModal({
  isOpen,
  image,
  product,
  onClose,
}) {
  const [scale, setScale] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const stageRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  const gestureRef = useRef({
    pinchStartDist: 0,
    pinchStartScale: 1,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    panStartX: 0,
    panStartY: 0,
    lastTap: 0,
  })

  // Lock background page scroll cleanly while open
  useEffect(() => {
    if (!isOpen) return
    setScale(1)
    setPan({ x: 0, y: 0 })

    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overscrollBehavior = 'none'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current?.()
    }
    window.addEventListener('keydown', onKeyDown)

    const stageEl = stageRef.current
    const onNativeWheel = (e) => {
      e.preventDefault()
      const delta = e.deltaY < 0 ? 0.28 : -0.28
      setScale((prevScale) => {
        const next = Math.min(4, Math.max(1, Number((prevScale + delta).toFixed(2))))
        if (next <= 1 || !stageRef.current) {
          setPan({ x: 0, y: 0 })
        } else {
          const rect = stageRef.current.getBoundingClientRect()
          const maxX = ((next - 1) * rect.width) / 2
          const maxY = ((next - 1) * rect.height) / 2
          setPan((prevPan) => ({
            x: Math.min(Math.max(prevPan.x, -maxX), maxX),
            y: Math.min(Math.max(prevPan.y, -maxY), maxY),
          }))
        }
        return next
      })
    }
    stageEl?.addEventListener('wheel', onNativeWheel, { passive: false })

    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll
      window.removeEventListener('keydown', onKeyDown)
      stageEl?.removeEventListener('wheel', onNativeWheel)
    }
  }, [isOpen])

  const clampPan = (nx, ny, targetScale) => {
    if (targetScale <= 1 || !stageRef.current) return { x: 0, y: 0 }
    const rect = stageRef.current.getBoundingClientRect()
    const maxX = ((targetScale - 1) * rect.width) / 2
    const maxY = ((targetScale - 1) * rect.height) / 2
    return {
      x: Math.min(Math.max(nx, -maxX), maxX),
      y: Math.min(Math.max(ny, -maxY), maxY),
    }
  }

  const applyScale = (nextRaw) => {
    const next = Math.min(4, Math.max(1, Number(nextRaw.toFixed(2))))
    setScale(next)
    setPan((prev) => clampPan(prev.x, prev.y, next))
  }

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      const [t1, t2] = [e.touches[0], e.touches[1]]
      gestureRef.current.pinchStartDist = Math.hypot(
        t1.clientX - t2.clientX,
        t1.clientY - t2.clientY
      )
      gestureRef.current.pinchStartScale = scale
      gestureRef.current.dragging = false
    } else if (e.touches.length === 1) {
      const now = Date.now()
      if (now - gestureRef.current.lastTap < 270) {
        // Double-tap toggles smoothly between 1x and 2.5x
        if (scale > 1.15) {
          applyScale(1)
        } else {
          applyScale(2.5)
        }
        gestureRef.current.lastTap = 0
        return
      }
      gestureRef.current.lastTap = now
      gestureRef.current.dragging = scale > 1
      gestureRef.current.dragStartX = e.touches[0].clientX
      gestureRef.current.dragStartY = e.touches[0].clientY
      gestureRef.current.panStartX = pan.x
      gestureRef.current.panStartY = pan.y
    }
  }

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && gestureRef.current.pinchStartDist > 0) {
      const [t1, t2] = [e.touches[0], e.touches[1]]
      const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY)
      const factor = dist / gestureRef.current.pinchStartDist
      applyScale(gestureRef.current.pinchStartScale * factor)
    } else if (e.touches.length === 1 && gestureRef.current.dragging && scale > 1) {
      const dx = e.touches[0].clientX - gestureRef.current.dragStartX
      const dy = e.touches[0].clientY - gestureRef.current.dragStartY
      setPan(
        clampPan(
          gestureRef.current.panStartX + dx,
          gestureRef.current.panStartY + dy,
          scale
        )
      )
    }
  }

  const handleTouchEnd = () => {
    gestureRef.current.dragging = false
    gestureRef.current.pinchStartDist = 0
  }

  const handleMouseDown = (e) => {
    if (scale <= 1) return
    gestureRef.current.dragging = true
    gestureRef.current.dragStartX = e.clientX
    gestureRef.current.dragStartY = e.clientY
    gestureRef.current.panStartX = pan.x
    gestureRef.current.panStartY = pan.y
  }

  const handleMouseMove = (e) => {
    if (!gestureRef.current.dragging || scale <= 1) return
    const dx = e.clientX - gestureRef.current.dragStartX
    const dy = e.clientY - gestureRef.current.dragStartY
    setPan(
      clampPan(
        gestureRef.current.panStartX + dx,
        gestureRef.current.panStartY + dy,
        scale
      )
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/88 p-3 sm:p-5 backdrop-blur-sm overscroll-contain"
        >
          <motion.div
            initial={{ scale: 0.94, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-linen/20 bg-linen p-3 sm:p-4 shadow-2xl"
          >
            {/* Top Controls: Zoom Level Badge + Close */}
            <div className="absolute left-5 right-5 top-5 z-20 flex items-center justify-between pointer-events-none">
              <span className="rounded-full border border-ink/12 bg-linen/94 px-3 py-1 font-mono text-[10px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                {scale.toFixed(1)}× ZOOM
              </span>
              <button
                type="button"
                onClick={onClose}
                className="pointer-events-auto rounded-full bg-ink/85 p-2 text-linen hover:bg-terracotta transition-colors cursor-pointer shadow"
                aria-label="Close macro modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Interactive Pinch-to-Zoom & Pan Viewport */}
            <div
              ref={stageRef}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={() => {
                gestureRef.current.dragging = false
              }}
              onMouseLeave={() => {
                gestureRef.current.dragging = false
              }}
              onDoubleClick={() => applyScale(scale > 1.15 ? 1 : 2.5)}
              className={`relative h-[62vh] sm:h-[70vh] w-full overflow-hidden rounded-2xl bg-canvas touch-none select-none flex items-center justify-center ${
                scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={image}
                alt={`${product.name} close-up`}
                draggable={false}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
                  transition: gestureRef.current.dragging
                    ? 'none'
                    : 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="max-h-full max-w-full object-contain pointer-events-none"
              />

              {/* Subtle gesture tip while at 1x */}
              {scale <= 1.05 && (
                <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/75 px-3 py-1 font-mono text-[10px] text-linen backdrop-blur-sm">
                  <span className="md:hidden">Pinch with 2 fingers or double-tap to zoom</span>
                  <span className="hidden md:inline">Scroll, double-click, or use controls to inspect stitches</span>
                </div>
              )}
            </div>

            {/* Footer Metadata + Explicit Zoom Buttons */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-0.5">
              <div className="min-w-0">
                <p className="truncate font-serif text-base sm:text-lg font-semibold text-ink">
                  {product.shortName}
                </p>
                <span className="font-mono text-[11px] text-terracotta">
                  {product.stitchCount} · {product.threadType}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => applyScale(scale - 0.5)}
                  disabled={scale <= 1}
                  aria-label="Zoom out"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-linen text-ink hover:border-terracotta disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => applyScale(scale + 0.5)}
                  disabled={scale >= 4}
                  aria-label="Zoom in"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-linen text-ink hover:border-terracotta disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => applyScale(1)}
                  aria-label="Reset zoom"
                  className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-linen px-2.5 h-8 font-mono text-[10px] font-semibold text-ink hover:border-terracotta cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
