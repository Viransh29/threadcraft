import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Trash2, X } from 'lucide-react'
import { GARMENT_COLOURS } from '../data/products'
import {
  AnimatedBagIcon,
  AnimatedNeedleIcon,
  AnimatedStitchCartIcon,
  AnimatedWishlistHeart,
} from './AnimatedCraftIcons'
import RollingNumber from './RollingNumber'

function WishlistItemRow({
  product,
  index,
  discountUnlocked,
  onSelectProduct,
  onRemove,
  onAddToCart,
}) {
  const [colourId, setColourId] = useState(product.colours[0])
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0])
  const [justAdded, setJustAdded] = useState(false)
  const thumbRef = useRef(null)

  const previewImg =
    product.colourGalleries?.[colourId]?.[0] || product.images[0]
  const colourObj = GARMENT_COLOURS.find((c) => c.id === colourId)
  const effectivePrice = discountUnlocked
    ? Math.round(product.price * 0.85)
    : product.price

  const handleMove = (e) => {
    e.stopPropagation()
    onAddToCart?.({
      product,
      size,
      colour: colourObj?.name || colourId,
      colourId,
      thread: product.category !== 'plain' ? 'Terracotta Silk' : null,
      qty: 1,
      image: previewImg,
      sourceEl: thumbRef.current || e.currentTarget,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <motion.li
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24, transition: { duration: 0.18, ease: 'easeIn' } }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 26,
        delay: Math.min(index * 0.04, 0.18),
      }}
      className="rounded-2xl border border-ink/10 bg-linen-dark/40 p-3 sm:p-3.5 shadow-2xs"
    >
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => onSelectProduct?.(product)}
          className="relative h-24 w-[76px] shrink-0 overflow-hidden rounded-xl border border-ink/10 bg-canvas cursor-pointer group"
          aria-label={`View ${product.shortName}`}
        >
          <img
            ref={thumbRef}
            src={previewImg}
            alt={product.shortName}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        <div className="flex flex-1 flex-col justify-between min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-sage font-semibold">
                {product.categoryLabel}
              </p>
              <button
                type="button"
                onClick={() => onSelectProduct?.(product)}
                className="text-left font-serif text-base font-semibold text-ink leading-tight hover:text-terracotta transition-colors cursor-pointer truncate block w-full"
              >
                {product.shortName}
              </button>
              <p className="mt-0.5 font-mono text-[10px] text-ink-muted truncate">
                {product.stitchCount}
              </p>
            </div>

            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => onRemove?.(product.id)}
              aria-label={`Remove ${product.shortName} from wishlist`}
              title="Remove from Wishlist"
              className="rounded-full p-1.5 text-ink-muted hover:bg-linen hover:text-terracotta transition-colors cursor-pointer shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </motion.button>
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-sm font-bold text-ink">
              <RollingNumber prefix="₹" value={effectivePrice} />
            </span>
            {(discountUnlocked || product.originalPrice) && (
              <span className="font-mono text-[11px] text-ink-muted line-through">
                <RollingNumber
                  prefix="₹"
                  value={discountUnlocked ? product.price : product.originalPrice}
                />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Inline Quick Colour & Size Selector + Add to Cart CTA */}
      <div className="mt-3 border-t border-ink/8 pt-2.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Quick Colour Dots */}
          <div className="flex items-center gap-2 sm:gap-1.5">
            {product.colours.map((cid) => {
              const col = GARMENT_COLOURS.find((c) => c.id === cid)
              if (!col) return null
              const active = colourId === cid
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => setColourId(cid)}
                  aria-label={`Select ${col.name}`}
                  className={`h-5 w-5 sm:h-4 sm:w-4 rounded-full border transition-transform cursor-pointer ${
                    active
                      ? 'scale-110 border-terracotta ring-2 ring-terracotta/25'
                      : 'border-ink/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: col.hex }}
                />
              )
            })}
          </div>

          {/* Compact Size Pills */}
          <div className="flex items-center gap-1">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-md border px-2 py-1 sm:px-1.5 sm:py-0.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                  size === s
                    ? 'border-ink bg-ink text-linen'
                    : 'border-ink/15 bg-linen text-ink-muted hover:border-terracotta hover:text-ink'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={handleMove}
          className={`flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold text-linen shadow-xs transition-colors cursor-pointer ${
            justAdded
              ? 'bg-sage'
              : 'bg-terracotta hover:bg-terracotta-dark'
          }`}
        >
          <AnimatedStitchCartIcon added={justAdded} className="h-3.5 w-3.5 shrink-0" />
          <span>{justAdded ? 'Delivered to Cart!' : 'Move to Cart'}</span>
        </motion.button>
      </div>
    </motion.li>
  )
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  products = [],
  cartCount = 0,
  discountUnlocked = false,
  onRemove,
  onSelectProduct,
  onAddToCart,
  onOpenCart,
  onBrowseProducts,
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

  const totalSavedValue = products.reduce(
    (sum, p) => sum + (discountUnlocked ? Math.round(p.price * 0.85) : p.price),
    0
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Atelier Wishlist"
        >
          <motion.div
            key="wishlist-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55 backdrop-blur-xs cursor-pointer"
          />

          <motion.aside
            key="wishlist-sidebar"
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
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ink/10 px-4 sm:px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-terracotta/30 bg-terracotta/10 text-terracotta shadow-2xs shrink-0">
                  <AnimatedWishlistHeart active={products.length > 0} className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink leading-none">
                    Saved Pieces
                  </h2>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <RollingNumber value={products.length} /> handpicked {products.length === 1 ? 'garment' : 'garments'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-ink-muted hover:bg-linen-dark hover:text-ink transition-colors cursor-pointer"
                aria-label="Close wishlist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Saved Items Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4">
              {products.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center px-3">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-terracotta/55 bg-terracotta/8">
                    <AnimatedWishlistHeart active={false} className="h-7 w-7 text-terracotta" />
                  </div>
                  <p className="mt-4 font-serif text-xl font-semibold text-ink">
                    Your wishlist is empty
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted max-w-xs leading-relaxed">
                    Tap the stitched heart on any hand-embroidered shirt or tee to keep your favourites close.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onBrowseProducts?.()
                    }}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-linen shadow-xs hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    Browse Craft Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {products.map((product, idx) => (
                      <WishlistItemRow
                        key={product.id}
                        product={product}
                        index={idx}
                        discountUnlocked={discountUnlocked}
                        onSelectProduct={onSelectProduct}
                        onRemove={onRemove}
                        onAddToCart={onAddToCart}
                      />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer Actions when Wishlist has saved items */}
            {products.length > 0 && (
              <div className="border-t border-ink/10 bg-linen p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-muted font-mono text-xs uppercase tracking-wider">
                    Saved Value
                  </span>
                  <span className="font-mono text-base font-bold text-ink">
                    <RollingNumber prefix="₹" value={totalSavedValue} />
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-xs font-semibold text-linen shadow-sm hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    <AnimatedBagIcon className="h-4.5 w-4.5 text-linen" count={cartCount} />
                    <span>
                      Open Atelier Cart (<RollingNumber value={cartCount} />)
                    </span>
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
