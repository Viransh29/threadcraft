import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Ruler, X } from 'lucide-react'
import { SIZE_CHARTS } from '../data/products'
import { AnimatedHangerIcon } from './AnimatedCraftIcons'
import RollingNumber from './RollingNumber'

/**
 * Artisanal Tailored Size & Fit Atelier Modal:
 * Replaces cramped inline sizing notes with an interactive in/cm measurement chart
 * synced to the garment silhouette and active selected size.
 */
export default function SizeGuideModal({
  isOpen,
  product,
  selectedSize,
  onSelectSize,
  onClose,
}) {
  const [unit, setUnit] = useState('in') // 'in' | 'cm'
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const chart = SIZE_CHARTS[product?.silhouette] || SIZE_CHARTS.shirt
  const formatVal = (inches) => (
    <RollingNumber
      value={unit === 'in' ? inches : Math.round(inches * 2.54)}
      decimals={unit === 'in' && inches % 1 !== 0 ? 1 : 0}
      suffix={unit === 'in' ? '"' : ''}
    />
  )

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-3 sm:p-5 backdrop-blur-sm overscroll-contain"
        >
          <motion.div
            initial={{ scale: 0.94, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 14 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-3xl border border-ink/15 bg-linen p-5 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-ink-muted hover:bg-linen-dark hover:text-ink cursor-pointer"
              aria-label="Close size guide"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta font-semibold">
              <AnimatedHangerIcon className="h-4 w-4 text-terracotta" />
              <span>Atelier Tailoring Chart</span>
            </div>

            <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
              {chart.fitLabel}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              {chart.note}
            </p>

            {/* Unit Toggle + Selected Prompt */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                Tap any row to select size
              </span>
              <div className="inline-flex rounded-full border border-ink/15 bg-linen-dark p-0.5 font-mono text-[10px] font-semibold">
                {['in', 'cm'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`rounded-full px-3 py-1 uppercase transition-colors cursor-pointer ${
                      unit === u
                        ? 'bg-ink text-linen shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            {/* Responsive Measurement Table */}
            <div className="mt-3 overflow-x-auto rounded-2xl border border-ink/10 bg-linen-dark/35">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-ink/10 bg-linen-dark/80 text-[10px] uppercase tracking-wider text-ink-muted">
                    <th className="px-3.5 py-2.5">Size</th>
                    <th className="px-3 py-2.5">Chest</th>
                    <th className="px-3 py-2.5">Shoulder</th>
                    <th className="px-3 py-2.5">Length</th>
                    <th className="px-3 py-2.5">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  {chart.rows
                    .filter((row) => product.sizes.includes(row.size))
                    .map((row) => {
                      const active = selectedSize === row.size
                      return (
                        <tr
                          key={row.size}
                          onClick={() => {
                            onSelectSize?.(row.size)
                          }}
                          className={`border-b last:border-b-0 border-ink/8 transition-colors cursor-pointer ${
                            active
                              ? 'bg-terracotta/12 text-ink font-bold'
                              : 'text-ink-muted hover:bg-linen-dark/60 hover:text-ink'
                          }`}
                        >
                          <td className="px-3.5 py-2.5 flex items-center gap-1.5">
                            <span
                              className={`inline-block h-1.5 w-1.5 rounded-full ${
                                active ? 'bg-terracotta' : 'bg-transparent'
                              }`}
                            />
                            <span className={active ? 'text-terracotta' : 'text-ink font-semibold'}>
                              {row.size}
                            </span>
                          </td>
                          <td className="px-3 py-2.5">{formatVal(row.chest)}</td>
                          <td className="px-3 py-2.5">{formatVal(row.shoulder)}</td>
                          <td className="px-3 py-2.5">{formatVal(row.length)}</td>
                          <td className="px-3 py-2.5">{formatVal(row.sleeve)}</td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>

            {/* How We Measure Note */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-linen-dark/55 p-3 text-[11px] text-ink-muted">
              <Ruler className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
              <p>
                Garment measurements laid flat (Chest measured 1&quot; below armhole × 2).{' '}
                <span className="text-ink font-semibold">{product.fitDetails}</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

