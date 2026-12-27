import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ShoppingBag, X } from 'lucide-react'
import { GARMENT_COLOURS, THREAD_PALETTE } from '../data/products'
import RollingNumber from './RollingNumber'

export default function ExpressBuyModal({
  target,
  discountUnlocked = false,
  onClose,
  onMoveToCart,
}) {
  const product = target?.product || null

  const [size, setSize] = useState('M')
  const [colourId, setColourId] = useState('ivory')
  const [threadId, setThreadId] = useState(THREAD_PALETTE[0].id)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (!target?.product) return
    setSize(target.size || target.product.sizes[1] || target.product.sizes[0])
    setColourId(target.colourId || target.product.colours[0])
    setThreadId(target.threadId || THREAD_PALETTE[0].id)
    setQty(target.qty || 1)
  }, [target])

  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!target?.product) return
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
  }, [target])

  const effectivePrice = product
    ? discountUnlocked
      ? Math.round(product.price * 0.85)
      : product.price
    : 0
  const selectedColourObj = GARMENT_COLOURS.find((c) => c.id === colourId)
  const selectedThreadObj =
    product && product.category !== 'plain'
      ? THREAD_PALETTE.find((t) => t.id === threadId)
      : null
  const previewImg = product
    ? product.colourGalleries?.[colourId]?.[0] || product.images[0]
    : ''

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
        >
        <motion.div
          initial={{ scale: 0.94, y: 12 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl border border-ink/15 bg-linen p-5 sm:p-6 shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-1.5 text-ink-muted hover:bg-linen-dark hover:text-ink cursor-pointer"
            aria-label="Close express buy modal"
          >
            <X className="h-5 w-5" />
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sage">
            <Check className="h-3.5 w-3.5" /> Express Buy Now
          </span>

          <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
            Ready for Your Wardrobe
          </h3>

          <div className="mt-4 flex gap-3.5 rounded-2xl border border-ink/10 bg-linen-dark/45 p-3.5">
            <img
              src={previewImg}
              alt={product.shortName}
              className="h-24 w-20 shrink-0 rounded-xl object-cover object-top border border-ink/10"
            />
            <div className="min-w-0 text-xs">
              <p className="font-serif text-base font-semibold text-ink leading-snug">
                {product.name}
              </p>
              <p className="mt-1 font-mono text-ink-muted">
                {selectedColourObj?.name} · Size {size} · Qty <RollingNumber value={qty} />
              </p>
              {selectedThreadObj && (
                <p className="mt-0.5 font-mono text-terracotta">
                  Thread: {selectedThreadObj.name}
                </p>
              )}
              <p className="mt-1.5 font-mono text-base font-bold text-ink">
                <RollingNumber prefix="₹" value={effectivePrice * qty} />
              </p>
            </div>
          </div>

          {/* Quick Colour + Size Picker inside Buy Now */}
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Colour: <strong className="text-ink">{selectedColourObj?.name}</strong>
              </span>
              <div className="flex gap-1.5">
                {product.colours.map((cid) => {
                  const col = GARMENT_COLOURS.find((c) => c.id === cid)
                  if (!col) return null
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => setColourId(cid)}
                      aria-label={`Select colour ${col.name}`}
                      className={`h-6 w-6 rounded-full border-2 cursor-pointer transition-transform ${
                        colourId === cid
                          ? 'scale-110 border-terracotta ring-2 ring-terracotta/25'
                          : 'border-ink/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  )
                })}
              </div>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Size
              </span>
              <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-lg border py-1.5 font-mono text-xs font-semibold cursor-pointer transition-colors ${
                      size === s
                        ? 'border-ink bg-ink text-linen'
                        : 'border-ink/15 bg-linen text-ink hover:border-terracotta'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-4 font-mono text-[10px] text-ink-muted">
            Front-end prototype: checkout &amp; payment gateways are omitted per task specification.
          </p>

          <div className="mt-4 flex gap-2.5">
            <button
              type="button"
              onClick={() =>
                onMoveToCart({
                  product,
                  size,
                  colour: selectedColourObj?.name || colourId,
                  colourId,
                  thread: selectedThreadObj?.name || null,
                  qty,
                  image: previewImg,
                })
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta py-3 text-xs font-semibold text-linen shadow-md hover:bg-terracotta-dark transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Deliver to Atelier Bag
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-ink/20 px-5 py-3 text-xs font-semibold text-ink hover:border-ink transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
