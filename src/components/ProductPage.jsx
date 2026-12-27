import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { GARMENT_COLOURS, PRODUCTS, THREAD_PALETTE } from '../data/products'
import RollingNumber, { AnimatedInlineNumber } from './RollingNumber'
import {
  AnimatedBuyNowIcon,
  AnimatedHangerIcon,
  AnimatedNeedleIcon,
  AnimatedSpoolIcon,
  AnimatedStitchCartIcon,
  AnimatedThreadPulseIcon,
  AnimatedWishlistHeart,
} from './AnimatedCraftIcons'
import { ProductDetailSkeleton } from './CraftSkeletons'
import MacroPinchModal from './MacroPinchModal'
import ProductCard from './ProductCard'
import ProductStoryAndReviews from './ProductStoryAndReviews'
import SizeGuideModal from './SizeGuideModal'

const DETAIL_TABS = [
  { id: 'embroidery', label: 'Embroidery' },
  { id: 'fabric', label: 'Fabric & GSM' },
  { id: 'fit', label: 'Fit & Sizing' },
  { id: 'care', label: 'Wash Care' },
]

export default function ProductPage({
  product,
  isWishlisted = false,
  wishlistIds = [],
  onToggleWishlist,
  onSelectProduct,
  onBackToProducts,
  onAddToCart,
  onBuyNow,
  discountUnlocked = false,
}) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0)
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0])
  const [selectedColour, setSelectedColour] = useState(product.colours[0])
  const [selectedThread, setSelectedThread] = useState(THREAD_PALETTE[0].id)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('embroidery')
  const [hoopEnabled, setHoopEnabled] = useState(true)
  const [isFinePointer, setIsFinePointer] = useState(true)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [macroModalOpen, setMacroModalOpen] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  // Embroidery Hoop Magnifier pixel coordinates + container size for true 2.6x zoom
  const [hoopPos, setHoopPos] = useState({
    px: 0,
    py: 0,
    width: 0,
    height: 0,
    active: false,
  })
  const imgContainerRef = useRef(null)
  const prevProductIdRef = useRef(product.id)
  const swipeRef = useRef({ x: 0, y: 0 })
  const justSwipedRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia?.('(hover: hover) and (pointer: fine)')
    if (!mq) return
    const sync = () => setIsFinePointer(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  useEffect(() => {
    const switched = prevProductIdRef.current !== product.id
    prevProductIdRef.current = product.id

    setSelectedImageIdx(0)
    setSelectedColour(product.colours[0])
    setSelectedSize(product.sizes[1] || product.sizes[0])
    setQty(1)
    setActiveTab('embroidery')
    setHoopPos({ px: 0, py: 0, width: 0, height: 0, active: false })
    setShowSizeGuide(false)
    setMacroModalOpen(false)

    if (switched) {
      setIsSwitching(true)
      const timer = setTimeout(() => setIsSwitching(false), 220)
      return () => clearTimeout(timer)
    }
  }, [product])

  // Consistent garment gallery per colourway (identical pattern across all angles & colours)
  const activeGallery =
    product.colourGalleries?.[selectedColour] || product.images
  const currentImage = activeGallery[selectedImageIdx] || activeGallery[0]
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3)
  const effectivePrice = discountUnlocked
    ? Math.round(product.price * 0.85)
    : product.price

  const selectedColourObj = GARMENT_COLOURS.find((c) => c.id === selectedColour)
  const selectedThreadObj =
    product.category !== 'plain'
      ? THREAD_PALETTE.find((t) => t.id === selectedThread)
      : null

  const updatePointerPos = (clientX, clientY) => {
    if (!imgContainerRef.current) return
    const rect = imgContainerRef.current.getBoundingClientRect()
    const px = Math.min(Math.max(clientX - rect.left, 0), rect.width)
    const py = Math.min(Math.max(clientY - rect.top, 0), rect.height)
    setHoopPos({
      px,
      py,
      width: rect.width,
      height: rect.height,
      active: true,
    })
  }

  const cycleImage = (delta) => {
    setSelectedImageIdx(
      (prev) => (prev + delta + activeGallery.length) % activeGallery.length
    )
  }

  const handleAdd = (e) => {
    onAddToCart({
      product,
      size: selectedSize,
      colour: selectedColourObj?.name || selectedColour,
      colourId: selectedColour,
      thread: selectedThreadObj?.name || null,
      qty,
      image: activeGallery[0],
      sourceEl: imgContainerRef.current || e?.currentTarget,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1600)
  }

  const handleOpenBuyNow = () => {
    onBuyNow?.({
      product,
      size: selectedSize,
      colourId: selectedColour,
      threadId: selectedThread,
      qty,
    })
  }

  const activeDetailText =
    activeTab === 'embroidery'
      ? product.embroideryDetails
      : activeTab === 'fabric'
      ? product.fabricDetails
      : activeTab === 'fit'
      ? product.fitDetails
      : product.washCare

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 pb-36 sm:px-6 sm:py-6 sm:pb-24 lg:px-8">
      {/* Compact Breadcrumb + Full Wrapped Piece Switcher (all piece names visible) */}
      <div className="border-b border-ink/10 pb-3.5">
        <button
          type="button"
          onClick={onBackToProducts}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-terracotta transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Products
        </button>

        <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-1.5">
          {PRODUCTS.map((p) => {
            const active = p.id === product.id
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProduct(p)}
                className={`inline-flex items-center gap-1.5 rounded-full border pl-1 pr-2 py-1 text-[10.5px] font-medium transition-all cursor-pointer min-w-0 ${
                  active
                    ? 'border-ink bg-ink text-linen font-semibold shadow-xs'
                    : 'border-ink/15 bg-linen text-ink-muted hover:border-terracotta hover:text-ink'
                }`}
              >
                <img
                  src={p.images[0]}
                  alt={p.shortName}
                  className="h-4.5 w-4.5 shrink-0 rounded-full object-cover object-top"
                />
                <span className="truncate">{p.shortName}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ABOVE-THE-FOLD COMPACT PRODUCT STAGE (FITS ALL AT ONCE WITHOUT SCROLLING) */}
      {isSwitching ? (
        <ProductDetailSkeleton />
      ) : (
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-9 items-start">
        {/* LEFT: VERTICAL THUMBNAILS + COMPACT IMAGE GALLERY */}
        <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3">
          {/* Vertical Thumbnails on desktop, 4-col row on mobile */}
          <div className="grid grid-cols-4 sm:flex sm:flex-col gap-2 sm:w-[74px] shrink-0">
            {activeGallery.map((img, idx) => (
              <motion.button
                key={`${product.id}-${selectedColour}-thumb-${idx}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => setSelectedImageIdx(idx)}
                className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                  selectedImageIdx === idx
                    ? 'border-terracotta shadow-sm scale-[1.03]'
                    : 'border-ink/10 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.shortName} angle ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                />
              </motion.button>
            ))}
          </div>

          {/* Main Compact Image Stage */}
          <div className="flex-1">
            <div
              ref={imgContainerRef}
              onMouseMove={(e) =>
                isFinePointer && hoopEnabled && updatePointerPos(e.clientX, e.clientY)
              }
              onMouseLeave={() => setHoopPos((prev) => ({ ...prev, active: false }))}
              onTouchStart={(e) => {
                if (e.touches.length === 1) {
                  swipeRef.current = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY,
                  }
                }
              }}
              onTouchEnd={(e) => {
                if (e.changedTouches.length !== 1 || activeGallery.length <= 1) return
                const dx = e.changedTouches[0].clientX - swipeRef.current.x
                const dy = e.changedTouches[0].clientY - swipeRef.current.y
                if (Math.abs(dx) > 40 && Math.abs(dy) < 55) {
                  justSwipedRef.current = true
                  cycleImage(dx < 0 ? 1 : -1)
                  setTimeout(() => {
                    justSwipedRef.current = false
                  }, 180)
                }
              }}
              onClick={() => {
                if (justSwipedRef.current) return
                // On mobile/touch devices, tapping the image opens the pinch-to-zoom lightbox directly.
                // On desktop, opens lightbox when Hoop Zoom is OFF.
                if (!isFinePointer || !hoopEnabled) {
                  setMacroModalOpen(true)
                }
              }}
              className={`relative h-[360px] sm:h-[440px] lg:h-[480px] w-full overflow-hidden rounded-2xl border border-ink/10 bg-canvas select-none shadow-sm ${
                isFinePointer && hoopEnabled ? 'md:cursor-none cursor-zoom-in' : 'cursor-zoom-in'
              }`}
            >
              <motion.img
                key={currentImage}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                src={currentImage}
                alt={product.name}
                className="h-full w-full object-cover object-top"
                draggable={false}
              />

              {/* Top Overlay Controls */}
              <div className="absolute left-3 right-3 top-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <span className="rounded-full border border-ink/12 bg-linen/94 px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm">
                  <AnimatedInlineNumber text={product.stitchCount} />
                </span>

                <span className="rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[9.5px] text-linen backdrop-blur-sm">
                  <RollingNumber value={selectedImageIdx + 1} /> / <RollingNumber value={activeGallery.length} />
                </span>
              </div>

              {/* Gallery Prev/Next Chevrons */}
              {activeGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      cycleImage(-1)
                    }}
                    aria-label="Previous image"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-linen/85 text-ink shadow hover:bg-terracotta hover:text-linen transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      cycleImage(1)
                    }}
                    aria-label="Next image"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-linen/85 text-ink shadow hover:bg-terracotta hover:text-linen transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              {/* Bottom Selected Colour & Thread Swatch Badge */}
              <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 rounded-full bg-linen/92 px-3 py-1 shadow backdrop-blur-sm pointer-events-none">
                <span
                  className="h-3 w-3 rounded-full border border-ink/25"
                  style={{ backgroundColor: selectedColourObj?.hex }}
                />
                <span className="font-mono text-[10px] font-semibold text-ink">
                  {selectedColourObj?.name}
                </span>
                {selectedThreadObj && (
                  <>
                    <span className="text-ink-muted">·</span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: selectedThreadObj.hex }}
                    />
                    <span className="font-mono text-[10px] text-terracotta font-semibold">
                      {selectedThreadObj.name}
                    </span>
                  </>
                )}
              </div>

              {/* Pixel-Accurate 2.6x Wooden Embroidery Hoop Magnifier Lens (Desktop hover only) */}
              {isFinePointer && hoopEnabled && hoopPos.active && hoopPos.width > 0 && (() => {
                const ZOOM = 2.6
                const lensSize = typeof window !== 'undefined' && window.innerWidth >= 640 ? 190 : 150
                const half = lensSize / 2
                return (
                  <div
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    style={{
                      left: `${hoopPos.px}px`,
                      top: `${hoopPos.py}px`,
                    }}
                  >
                    <div className="mx-auto -mb-1.5 h-3 w-5 rounded-t-sm border border-[#7A5B32] bg-[#DFA837] shadow-sm" />
                    <div
                      className="relative overflow-hidden rounded-full border-[6px] border-[#C5A375] shadow-2xl ring-2 ring-[#8C6B43]/60 bg-canvas"
                      style={{ width: `${lensSize}px`, height: `${lensSize}px` }}
                    >
                      <img
                        src={currentImage}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none absolute left-0 top-0 object-cover object-top"
                        style={{
                          width: `${hoopPos.width * ZOOM}px`,
                          height: `${hoopPos.height * ZOOM}px`,
                          maxWidth: 'none',
                          transform: `translate(${half - hoopPos.px * ZOOM}px, ${half - hoopPos.py * ZOOM}px)`,
                        }}
                      />
                      <div className="relative z-10 h-full w-full rounded-full border border-linen/45 flex items-end justify-center pb-2">
                        <span className="rounded-full bg-ink/80 px-2 py-0.5 font-mono text-[8.5px] text-linen shadow">
                          2.6× STITCH ZOOM
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </div>

            {/* Compact Gallery Toolbar Below Stage */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setHoopEnabled((v) => !v)}
                  className={`hidden md:inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] transition-all cursor-pointer ${
                    hoopEnabled
                      ? 'bg-terracotta text-linen shadow-sm'
                      : 'border border-ink/15 bg-linen text-ink-muted hover:text-ink'
                  }`}
                >
                  <Search className="h-3 w-3" />
                  Hoop Zoom: {hoopEnabled ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => setMacroModalOpen(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-linen px-3 py-1 font-mono text-[10px] text-ink hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span className="md:hidden">Swipe Angles · Tap to Pinch-Zoom</span>
                  <span className="hidden md:inline">Macro View</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: COMPACT CONFIGURATOR (FITS ABOVE THE FOLD) */}
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-terracotta font-semibold">
            <AnimatedNeedleIcon className="h-3.5 w-3.5 text-terracotta" />
            <span>{product.categoryLabel}</span>
            <span>·</span>
            <span><AnimatedInlineNumber text={product.artisanHours} /></span>
          </div>

          <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-tight text-ink">
            {product.name}
          </h1>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
            <span className="font-mono text-2xl font-bold text-ink">
              <RollingNumber prefix="₹" value={effectivePrice} />
            </span>
            {(discountUnlocked || product.originalPrice) && (
              <span className="font-mono text-sm text-ink-muted line-through">
                <RollingNumber
                  prefix="₹"
                  value={discountUnlocked ? product.price : product.originalPrice}
                />
              </span>
            )}
            <span className="rounded-full bg-sage/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-sage">
              {discountUnlocked ? 'THREAD15 (-15%)' : 'Incl. of all taxes'}
            </span>
          </div>

          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-muted line-clamp-3">
            {product.description}
          </p>

          {/* Compact Colour & Thread Grid */}
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-ink/10 pt-4 sm:grid-cols-2">
            {/* Garment Colour */}
            <div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono uppercase tracking-wider text-ink-muted">
                  Colour:
                </span>
                <span className="font-semibold text-ink">
                  {selectedColourObj?.name}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5">
                {product.colours.map((colId) => {
                  const col = GARMENT_COLOURS.find((c) => c.id === colId)
                  if (!col) return null
                  const active = selectedColour === col.id
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => {
                        setSelectedColour(col.id)
                        const nextGallery =
                          product.colourGalleries?.[col.id] || product.images
                        setSelectedImageIdx((idx) =>
                          Math.min(idx, Math.max(0, nextGallery.length - 1))
                        )
                      }}
                      aria-label={`Select colour ${col.name}`}
                      className={`h-8 w-8 rounded-full border-2 transition-transform cursor-pointer ${
                        active
                          ? 'scale-110 border-terracotta ring-2 ring-terracotta/25'
                          : 'border-ink/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  )
                })}
              </div>
            </div>

            {/* Thread Accent */}
            {product.category !== 'plain' && (
              <div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono uppercase tracking-wider text-ink-muted">
                    Thread:
                  </span>
                  <span className="font-semibold text-terracotta">
                    {selectedThreadObj?.name}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {THREAD_PALETTE.map((thread) => {
                    const active = selectedThread === thread.id
                    return (
                      <button
                        key={thread.id}
                        type="button"
                        onClick={() => setSelectedThread(thread.id)}
                        title={thread.name}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-all cursor-pointer ${
                          active
                            ? 'border-indigo-thread bg-indigo-thread text-linen font-semibold'
                            : 'border-ink/15 bg-linen text-ink-muted hover:border-terracotta'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-linen/40 shrink-0"
                          style={{ backgroundColor: thread.hex }}
                        />
                        <span>{thread.name.split(' ')[0]}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Size Selector */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-mono uppercase tracking-wider text-ink-muted">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/30 bg-terracotta/6 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-terracotta hover:bg-terracotta hover:text-linen transition-colors cursor-pointer"
              >
                <Ruler className="h-3 w-3" />
                Size Guide
              </button>
            </div>

            <div className="mt-2 grid grid-cols-5 gap-2">
              {product.sizes.map((size) => (
                <motion.button
                  key={size}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-xl border py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                    selectedSize === size
                      ? 'border-ink bg-ink text-linen shadow-sm'
                      : 'border-ink/15 bg-linen text-ink hover:border-terracotta'
                  }`}
                >
                  {size}
                </motion.button>
              ))}
            </div>
          </div>

          {/* PRIMARY CONTROLS: ROW 1 (QTY + WISHLIST) · ROW 2 (EQUAL ADD TO CART + BUY NOW) */}
          <div className="mt-5 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-full border border-ink/15 bg-linen-dark/60 px-1 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-linen cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-7 text-center font-mono text-xs font-bold text-ink">
                  <RollingNumber value={qty} />
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(9, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-linen cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={() => onToggleWishlist?.(product.id)}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                className={`group/wish relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-terracotta/60 bg-terracotta/10 text-terracotta'
                    : 'border-ink/15 bg-linen text-ink hover:border-terracotta hover:text-terracotta'
                }`}
              >
                <AnimatedWishlistHeart active={isWishlisted} className="h-4 w-4 shrink-0" />
                <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 font-mono text-[10px] font-medium text-linen opacity-0 shadow-md transition-opacity duration-200 group-hover/wish:opacity-100"
                >
                  {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </span>
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleAdd}
                className={`group flex h-12 w-full items-center justify-center gap-2 rounded-full px-4 text-xs sm:text-sm font-semibold text-linen shadow-md transition-colors cursor-pointer ${
                  justAdded
                    ? 'bg-sage'
                    : 'bg-terracotta hover:bg-terracotta-dark'
                }`}
              >
                <AnimatedStitchCartIcon added={justAdded} className="h-5 w-5 shrink-0" />
                <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
              </motion.button>

              <motion.button
                whileHover={{ y: -1.5, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleOpenBuyNow}
                className="group/buy relative overflow-hidden flex h-12 w-full items-center justify-center gap-2 rounded-full bg-sage px-4 text-xs sm:text-sm font-semibold text-linen shadow-md transition-all duration-300 hover:bg-ink hover:shadow-[0_12px_26px_-6px_rgba(22,24,31,0.4)] hover:ring-1 hover:ring-brass/60 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/buy:translate-x-full"
                />
                <AnimatedBuyNowIcon className="relative z-10 h-4.5 w-4.5 shrink-0 text-linen transition-transform duration-300 group-hover/buy:translate-x-0.5 group-hover/buy:-rotate-12 group-hover/buy:scale-110" />
                <span className="relative z-10">Buy Now</span>
              </motion.button>
            </div>
          </div>

          {/* Trust Micro-Badges */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink/10 pt-3 text-center text-[10px] text-ink-muted">
            <div className="flex items-center justify-center gap-1.5">
              <AnimatedSpoolIcon className="h-3.5 w-3.5 text-terracotta shrink-0" />
              <span className="truncate">{product.threadType}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-terracotta shrink-0" />
              <span>Free Express</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-sage shrink-0" />
              <span><RollingNumber value={14} suffix="-Day Exchange" animateOnView /></span>
            </div>
          </div>
        </motion.div>
      </div>
      )}

      {/* BELOW THE FOLD: CRAFT SPECIFICATIONS & CARE DOSSIER */}
      <motion.section
        id="craft-specifications"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ type: 'spring', stiffness: 170, damping: 24 }}
        className="mt-12 border-t border-ink/10 pt-10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta font-semibold">
              <AnimatedNeedleIcon className="h-4 w-4 text-terracotta" />
              Garment Dossier &amp; Wash Care
            </span>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink">
              Construction &amp; Material Specs
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
            {DETAIL_TABS.map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full border px-4 py-2 text-center font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'border-terracotta bg-terracotta text-linen font-semibold shadow-sm'
                      : 'border-ink/15 bg-linen text-ink-muted hover:border-terracotta/50 hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          key={`${product.id}-${activeTab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-3xl border border-ink/10 bg-linen-dark/40 p-5 sm:p-7"
        >
          <p className="max-w-4xl text-sm sm:text-base leading-relaxed text-ink">
            {activeDetailText}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-ink/10 pt-5 font-mono text-xs">
            <div className="rounded-2xl border border-ink/10 bg-linen p-3.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-muted">
                <AnimatedHangerIcon className="h-3.5 w-3.5 text-terracotta" />
                Silhouette
              </span>
              <span className="mt-1.5 block font-semibold text-ink">
                {product.garmentType}
              </span>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-linen p-3.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-muted">
                <AnimatedNeedleIcon className="h-3.5 w-3.5 text-terracotta" />
                Stitch Density
              </span>
              <span className="mt-1.5 block font-semibold text-terracotta">
                <AnimatedInlineNumber text={product.stitchCount} animateOnView />
              </span>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-linen p-3.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-muted">
                <AnimatedSpoolIcon className="h-3.5 w-3.5 text-terracotta" />
                Thread Fibre
              </span>
              <span className="mt-1.5 block font-semibold text-ink">
                <AnimatedInlineNumber text={product.threadType} animateOnView />
              </span>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-linen p-3.5">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-muted">
                <AnimatedThreadPulseIcon className="h-3.5 w-3.5" />
                Craft Effort
              </span>
              <span className="mt-1.5 block font-semibold text-sage">
                <AnimatedInlineNumber text={product.artisanHours} animateOnView />
              </span>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* PRODUCT-SPECIFIC CRAFT PROVENANCE & VERIFIED WEARER REVIEWS */}
      <ProductStoryAndReviews product={product} />

      {/* RELATED PRODUCTS */}
      <section className="mt-14 border-t border-ink/10 pt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-terracotta font-semibold">
              <AnimatedThreadPulseIcon className="h-4 w-4" />
              Complete the Wardrobe
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Related Craft Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackToProducts}
            className="text-xs font-semibold text-terracotta hover:underline cursor-pointer shrink-0"
          >
            All Products →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {relatedProducts.map((rel, idx) => (
            <ProductCard
              key={rel.id}
              product={rel}
              index={idx}
              livePrice={
                discountUnlocked ? Math.round(rel.price * 0.85) : rel.price
              }
              discountUnlocked={discountUnlocked}
              isWishlisted={wishlistIds.includes(rel.id)}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </section>

      {/* ALWAYS-ACCESSIBLE STICKY BOTTOM DOCK (MOBILE & DESKTOP): ADD TO CART + BUY NOW + WISHLIST */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/12 bg-linen/96 px-3.5 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-2.5 backdrop-blur-md shadow-[0_-10px_30px_rgba(17,19,26,0.1)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          {/* Selected Piece Summary */}
          <div className="flex items-center justify-between gap-2 sm:justify-start sm:gap-3 min-w-0">
            <img
              src={activeGallery[0]}
              alt={product.shortName}
              className="hidden sm:block h-10 w-10 rounded-lg object-cover object-top border border-ink/10 shrink-0"
            />
            <div className="min-w-0 flex-1 sm:flex-initial">
              <p className="truncate font-serif text-sm sm:text-base font-semibold text-ink leading-tight">
                {product.shortName} · {selectedSize} (<RollingNumber prefix="×" value={qty} />)
              </p>
              <p className="hidden sm:block font-mono text-xs font-bold text-terracotta">
                <RollingNumber prefix="₹" value={effectivePrice * qty} />
                <span className="hidden md:inline text-ink-muted font-normal ml-2">
                  · {selectedColourObj?.name}
                </span>
              </p>
            </div>
            <span className="sm:hidden font-mono text-sm font-bold text-terracotta shrink-0">
              <RollingNumber prefix="₹" value={effectivePrice * qty} />
            </span>
          </div>

          {/* Sticky Actions: Wishlist + Equal Add to Cart + Buy Now */}
          <div className="flex w-full sm:w-auto items-center gap-2 shrink-0">
            <motion.button
              whileTap={{ scale: 0.85 }}
              type="button"
              onClick={() => onToggleWishlist?.(product.id)}
              title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              className={`group/wish relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-terracotta/60 bg-terracotta/10 text-terracotta'
                  : 'border-ink/15 bg-linen text-ink-muted hover:border-terracotta hover:text-terracotta'
              }`}
            >
              <AnimatedWishlistHeart active={isWishlisted} className="h-4 w-4" />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 font-mono text-[10px] font-medium text-linen opacity-0 shadow-md transition-opacity duration-200 group-hover/wish:opacity-100"
              >
                {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex h-10 flex-1 sm:flex-none sm:min-w-[128px] items-center justify-center gap-1.5 rounded-full px-3.5 sm:px-5 text-xs font-semibold text-linen shadow cursor-pointer transition-colors whitespace-nowrap ${
                justAdded ? 'bg-sage' : 'bg-terracotta hover:bg-terracotta-dark'
              }`}
            >
              <AnimatedStitchCartIcon added={justAdded} className="h-4 w-4 shrink-0" />
              <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenBuyNow}
              className="group/buy relative overflow-hidden inline-flex h-10 flex-1 sm:flex-none sm:min-w-[128px] items-center justify-center gap-1.5 rounded-full bg-sage px-3.5 sm:px-5 text-xs font-semibold text-linen shadow transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_22px_-6px_rgba(22,24,31,0.38)] hover:ring-1 hover:ring-brass/60 cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/buy:translate-x-full"
              />
              <AnimatedBuyNowIcon className="relative z-10 h-3.5 w-3.5 shrink-0 text-linen transition-transform duration-300 group-hover/buy:translate-x-0.5 group-hover/buy:-rotate-12 group-hover/buy:scale-110" />
              <span className="relative z-10">Buy Now</span>
            </button>
          </div>
        </div>
      </div>

      {/* SCROLL-LOCKED MACRO & PINCH-TO-ZOOM LIGHTBOX */}
      <MacroPinchModal
        isOpen={macroModalOpen}
        image={currentImage}
        product={product}
        onClose={() => setMacroModalOpen(false)}
      />

      {/* SCROLL-LOCKED TAILORING SIZE GUIDE MODAL */}
      <SizeGuideModal
        isOpen={showSizeGuide}
        product={product}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
        onClose={() => setShowSizeGuide(false)}
      />
    </div>
  )
}
