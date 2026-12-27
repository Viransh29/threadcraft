import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { GARMENT_COLOURS } from '../data/products'
import { GarmentImage } from './CraftSkeletons'
import {
  AnimatedBuyNowIcon,
  AnimatedStitchCartIcon,
  AnimatedWishlistHeart,
} from './AnimatedCraftIcons'
import RollingNumber, { AnimatedInlineNumber } from './RollingNumber'

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 22,
      delay: Math.min(i * 0.06, 0.25),
    },
  }),
}

export default function ProductCard({
  product,
  index = 0,
  livePrice,
  discountUnlocked = false,
  isWishlisted = false,
  onSelect,
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
}) {
  const [selectedColour, setSelectedColour] = useState(product.colours[0])
  const [justAdded, setJustAdded] = useState(false)
  const imageBoxRef = useRef(null)

  const displayImage =
    product.colourGalleries?.[selectedColour]?.[0] || product.images[0]
  const selectedColourObj = GARMENT_COLOURS.find((c) => c.id === selectedColour)

  const handleAddClick = (e) => {
    e.stopPropagation()
    onAddToCart?.({
      product,
      size: product.sizes[1] || product.sizes[0],
      colour: selectedColourObj?.name || selectedColour,
      colourId: selectedColour,
      thread: product.category !== 'plain' ? 'Terracotta Silk' : null,
      qty: 1,
      image: displayImage,
      sourceEl: imageBoxRef.current || e.currentTarget,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1250)
  }

  const handleBuyClick = (e) => {
    e.stopPropagation()
    onBuyNow?.({
      product,
      size: product.sizes[1] || product.sizes[0],
      colourId: selectedColour,
      qty: 1,
    })
  }

  const handleWishlistClick = (e) => {
    e.stopPropagation()
    onToggleWishlist?.(product.id)
  }

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={cardVariants}
      whileHover={{ y: -7 }}
      onClick={() => onSelect(product)}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-linen transition-all duration-300 hover:border-terracotta/80 hover:shadow-[0_24px_50px_-14px_rgba(29,38,59,0.22)] cursor-pointer"
    >
      {/* Subtle tailor's stitch outline frame on hover */}
      <div
        className="pointer-events-none absolute inset-2 z-20 rounded-[20px] border border-dashed border-terracotta/0 transition-colors duration-300 group-hover:border-terracotta/45"
        aria-hidden="true"
      />

      {/* Product Visual Stage */}
      <div
        ref={imageBoxRef}
        className="relative aspect-[4/5] overflow-hidden bg-canvas"
      >
        <GarmentImage
          src={displayImage}
          alt={product.name}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <span className="absolute left-3.5 top-3.5 z-10 rounded-full border border-ink/12 bg-linen/94 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm">
          <AnimatedInlineNumber text={product.badge} animateOnView />
        </span>
      </div>

      {/* Product Details + Quick Action Controls */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-sage font-semibold">
              {product.categoryLabel}
            </p>
            <div className="flex items-center gap-2 sm:gap-1.5 z-30">
              {product.colours.map((colId) => {
                const c = GARMENT_COLOURS.find((g) => g.id === colId)
                if (!c) return null
                const active = selectedColour === colId
                return (
                  <button
                    key={colId}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedColour(colId)
                    }}
                    aria-label={`Preview ${product.shortName} in ${c.name}`}
                    className={`h-5 w-5 sm:h-4 sm:w-4 rounded-full border transition-transform cursor-pointer ${
                      active
                        ? 'scale-115 border-terracotta ring-2 ring-terracotta/30'
                        : 'border-ink/25 hover:scale-110'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                )
              })}
            </div>
          </div>

          <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-ink group-hover:text-terracotta transition-colors">
            {product.shortName}
          </h3>
          <p className="mt-0.5 text-xs text-ink-muted">
            <AnimatedInlineNumber text={product.stitchCount} animateOnView />
          </p>
        </div>

        {/* Footer: Price + Animated Wishlist Heart + Add to Cart & Buy Now */}
        <div className="relative z-30 mt-3.5 border-t border-ink/10 pt-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-sm font-semibold text-ink">
                <RollingNumber prefix="₹" value={livePrice} animateOnView />
              </span>
              {(discountUnlocked || product.originalPrice) && (
                <span className="font-mono text-xs text-ink-muted line-through">
                  <RollingNumber
                    prefix="₹"
                    value={discountUnlocked ? product.price : product.originalPrice}
                    animateOnView
                  />
                </span>
              )}
            </div>

            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={handleWishlistClick}
              title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              className={`group/wish relative inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-terracotta/50 bg-terracotta/10 text-terracotta'
                  : 'border-ink/15 bg-linen text-ink-muted hover:border-terracotta hover:text-terracotta'
              }`}
            >
              <AnimatedWishlistHeart active={isWishlisted} className="h-4 w-4" />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-9 right-0 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 font-mono text-[10px] font-medium text-linen opacity-0 shadow-md transition-opacity duration-200 group-hover/wish:opacity-100"
              >
                {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </span>
            </motion.button>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleAddClick}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2.5 text-xs sm:text-[11px] font-semibold text-linen shadow-sm transition-colors cursor-pointer whitespace-nowrap ${
                justAdded
                  ? 'bg-sage'
                  : 'bg-terracotta hover:bg-terracotta-dark'
              }`}
            >
              <AnimatedStitchCartIcon added={justAdded} className="h-3.5 w-3.5 shrink-0" />
              <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
            </motion.button>

            <motion.button
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleBuyClick}
              className="group/buy relative overflow-hidden inline-flex items-center justify-center gap-1.5 rounded-full bg-sage px-2.5 py-2.5 text-xs sm:text-[11px] font-semibold text-linen shadow-sm transition-all duration-300 hover:bg-ink hover:shadow-[0_10px_22px_-6px_rgba(22,24,31,0.38)] hover:ring-1 hover:ring-brass/60 cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/buy:translate-x-full"
              />
              <AnimatedBuyNowIcon className="relative z-10 h-3.5 w-3.5 shrink-0 text-linen transition-transform duration-300 group-hover/buy:translate-x-0.5 group-hover/buy:-rotate-12 group-hover/buy:scale-110" />
              <span className="relative z-10">Buy Now</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

