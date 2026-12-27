import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { AnimatedBagIcon } from './AnimatedCraftIcons'
import RollingNumber from './RollingNumber'

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onBrowseProducts,
  discountUnlocked = false,
}) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!isOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0)
  const rawSubtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  )
  const finalSubtotal = discountUnlocked
    ? Math.round(rawSubtotal * 0.85)
    : rawSubtotal
  const freeShippingThreshold = 2499
  const remaining = Math.max(0, freeShippingThreshold - finalSubtotal)

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Atelier Cart"
        >
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55 backdrop-blur-xs cursor-pointer"
          />

          <motion.aside
            key="cart-sidebar"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'spring',
              stiffness: 330,
              damping: 34,
              mass: 0.88,
            }}
            className="relative z-10 flex h-dvh w-[84vw] max-w-[340px] sm:w-full sm:max-w-md flex-col overflow-hidden rounded-l-3xl sm:rounded-l-2xl bg-linen shadow-[-18px_0_44px_-12px_rgba(24,26,31,0.38)] border-l border-ink/12 will-change-transform"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-4 sm:px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta text-linen shadow-xs shrink-0">
                  <AnimatedBagIcon className="h-4.5 w-4.5 text-linen" count={totalCount} />
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                  Your Atelier Cart
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-ink-muted hover:bg-linen-dark hover:text-ink transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

        {/* Free shipping progress */}
        <div className="border-b border-ink/10 bg-linen-dark/60 px-5 py-3">
          <p className="font-mono text-[11px] text-ink-muted">
            {remaining === 0 ? (
              <span className="font-semibold text-sage">
                ✓ Unlocked complimentary express shipping across India
              </span>
            ) : (
              <>
                Add{' '}
                <span className="font-semibold text-ink">
                  <RollingNumber prefix="₹" value={remaining} />
                </span>{' '}
                more for free express shipping
              </>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full bg-terracotta transition-all duration-300"
              style={{
                width: `${Math.min(100, (finalSubtotal / freeShippingThreshold) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-terracotta/55 bg-terracotta/10 p-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta text-linen shadow-xs">
                  <AnimatedBagIcon className="h-6 w-6 text-linen" count={0} />
                </div>
              </div>
              <p className="mt-4 font-serif text-xl font-semibold text-ink">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-ink-muted max-w-xs">
                Explore our hand-embroidered resort shirts, geometric overshirts,
                or <RollingNumber value={260} suffix=" GSM" /> plain essentials.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onBrowseProducts?.()
                }}
                className="mt-5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-linen shadow-xs hover:bg-terracotta transition-colors cursor-pointer"
              >
                Explore Craft Pieces
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const unitPrice = discountUnlocked
                  ? Math.round(item.product.price * 0.85)
                  : item.product.price
                return (
                  <li
                    key={item.key}
                    className="flex gap-3.5 rounded-xl border border-ink/10 bg-linen-dark/35 p-3"
                  >
                    <img
                      src={item.image || item.product.images[0]}
                      alt={item.product.shortName}
                      className="h-20 w-16 shrink-0 rounded-lg object-cover object-top border border-ink/10"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-base font-semibold text-ink leading-tight">
                            {item.product.shortName}
                          </h3>
                          <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                            Size {item.size} · {item.colour}
                            {item.thread ? ` · ${item.thread}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          className="text-ink-muted hover:text-terracotta cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-ink/15 bg-linen">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="px-2 py-1 text-ink-muted hover:text-ink cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 font-mono text-xs font-medium">
                            <RollingNumber value={item.qty} />
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="px-2 py-1 text-ink-muted hover:text-ink cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-ink">
                          <RollingNumber prefix="₹" value={unitPrice * item.qty} />
                        </span>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-ink/10 bg-linen p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            {discountUnlocked && (
              <div className="mb-2 flex items-center justify-between font-mono text-xs text-sage font-semibold">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" /> Sticker Code THREAD15 (-<RollingNumber value={15} suffix="%" />)
                </span>
                <span>
                  -<RollingNumber prefix="₹" value={rawSubtotal - finalSubtotal} />
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Subtotal</span>
              <span className="font-mono text-lg font-semibold text-ink">
                <RollingNumber prefix="₹" value={finalSubtotal} />
              </span>
            </div>
            <p className="mt-1 font-mono text-[10px] text-ink-muted">
              Front-end prototype · Checkout &amp; payments intentionally omitted
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full rounded-full bg-ink py-3.5 text-sm font-semibold text-linen hover:bg-terracotta transition-colors cursor-pointer"
            >
              Continue Exploring Threadcraft
            </button>
          </div>
        )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
