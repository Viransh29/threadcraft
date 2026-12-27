import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import {
  CATEGORIES,
  PRODUCTS,
} from '../data/products'
import { GarmentImage } from './CraftSkeletons'
import {
  AnimatedHangerIcon,
  AnimatedNeedleIcon,
  AnimatedSpoolIcon,
  AnimatedThreadPulseIcon,
} from './AnimatedCraftIcons'
import ProductCard from './ProductCard'
import RollingNumber from './RollingNumber'
import StickerDiscountButton from './StickerDiscountButton'

const SIGNATURE_IDS = [
  'aravalli-botanical-shirt',
  'loom-monogram-overshirt',
  'udaipur-flax-plain-shirt',
]

const CRAFT_PROCESS_CARDS = [
  {
    step: '01',
    title: 'Chalk Sketch & Beechwood Hoop',
    detail:
      'Every motif begins as a freehand tailor’s chalk drawing over 180 GSM European flax or 260 GSM organic Supima cotton, stretched drum-tight in wood.',
    metricLabel: 'Hours per hand shirt',
    metricVal: 9.5,
    decimals: 1,
    metricSuffix: ' hrs',
    image: '/images/craft-atelier.jpg',
  },
  {
    step: '02',
    title: 'Hand Chain, Kantha & Tajima Loom',
    detail:
      'Artisans work chain, French knots, and Kantha lines by hand, while our precision machine range stitches 14,200+ high-density tatami motifs.',
    metricLabel: 'Hand stitches on flagship',
    metricVal: 4820,
    decimals: 0,
    metricSuffix: '+',
    image: '/images/product-macro-stitch.jpg',
  },
  {
    step: '03',
    title: 'Japanese Soft Tricot Seal',
    detail:
      'Every embroidered reverse is fused with breathable micro-tricot backing so there are zero stray threads and zero scratch against bare skin.',
    metricLabel: 'Pure natural fibres',
    metricVal: 100,
    decimals: 0,
    metricSuffix: '%',
    image: '/images/machine-embroidery-range.jpg',
  },
]

const ATELIER_STANDARDS = [
  {
    id: 'flax',
    label: 'European Flax & Supima',
    headline: 'Pre-washed fabrics that never pucker around the stitch.',
    description:
      'Thin tees warp after one wash when embroidered. We mill 180 GSM Belgian-blend linen and 260 GSM bio-washed Supima cotton so motifs stay crisp for years.',
    statVal: 260,
    statSuffix: ' GSM',
    statLabel: 'Heavyweight Jersey Density',
    image: '/images/plain-range.jpg',
    targetProduct: PRODUCTS.find((p) => p.id === 'udaipur-flax-plain-shirt') || PRODUCTS[0],
  },
  {
    id: 'handwork',
    label: 'Ahmedabad Karigar Handwork',
    headline: 'Every curved leaf carries the warmth of a human hand.',
    description:
      'Each hand-embroidered shirt takes 6 to 14 hours on a 10-inch wooden hoop using 6-strand mercerised mulberry and Anchor cotton threads.',
    statVal: 4820,
    statSuffix: '+',
    statLabel: 'Individual Hand Stitches',
    image: '/images/product-macro-stitch.jpg',
    targetProduct: PRODUCTS[0],
  },
  {
    id: 'backing',
    label: 'Zero-Scratch Interior',
    headline: 'As soft against bare skin as the outside looks sharp.',
    description:
      'Every embroidered chest pocket and placket is sealed internally with featherlight Japanese fusible tricot, eliminating irritation even in Indian summers.',
    statVal: 0,
    statSuffix: ' Scratch',
    statLabel: 'Interior Tricot Backing',
    image: '/images/craft-atelier.jpg',
    targetProduct: PRODUCTS.find((p) => p.id === 'loom-monogram-overshirt') || PRODUCTS[0],
  },
]

const rangeCardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      delay: i * 0.14,
    },
  }),
}

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 22,
      delay: Math.min(i * 0.08, 0.28),
    },
  }),
}

export default function HomePage({
  preloaderSettled = true,
  wishlistIds = [],
  onToggleWishlist,
  onSelectProduct,
  onBrowseProducts,
  onAddToCart,
  onBuyNow,
  discountUnlocked,
  onUnlockDiscount,
}) {
  const [activeStandard, setActiveStandard] = useState(ATELIER_STANDARDS[0])

  const getPrice = (basePrice) =>
    discountUnlocked ? Math.round(basePrice * 0.85) : basePrice

  const signatureProducts = PRODUCTS.filter((p) =>
    SIGNATURE_IDS.includes(p.id)
  )

  const handleRangeClick = (categoryId) => {
    onBrowseProducts(categoryId)
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      {/* 1. EDITORIAL RESORT-ATELIER HERO */}
      <section className="relative min-h-[560px] sm:min-h-[calc(100vh-5.5rem)] w-full overflow-hidden bg-ink flex items-end">
        <motion.img
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          src="/images/hero-courtyard-models.jpg"
          alt="Threadcraft models in sunlit Ahmedabad courtyard wearing hand-embroidered linen shirts"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-ink/94 via-ink/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/30 to-ink/20 pointer-events-none" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left Editorial Pitch (clean, no pill badge above H1) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-linen sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04] drop-shadow-[0_2px_12px_rgba(17,19,26,0.75)]">
                Human Hands.
                <span className="block mt-1 italic font-normal text-[#FFF0C2] drop-shadow-[0_3px_14px_rgba(17,19,26,0.9)]">
                  Honest Thread.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-linen/88">
                Hand-embroidered resort shirts, Kantha popovers, machine-loom
                overshirts, and 260 GSM plain essentials, crafted so you feel the
                needlework before you read the tag.
              </p>

              {/* Primary CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onBrowseProducts('all')}
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-linen shadow-lg hover:bg-brass hover:text-ink transition-colors cursor-pointer"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => scrollTo('how-it-works')}
                  className="inline-flex items-center gap-2 rounded-full border border-linen/35 bg-ink/55 px-5 sm:px-6 py-3.5 text-xs sm:text-sm font-semibold text-linen backdrop-blur-md hover:border-brass hover:text-brass transition-colors cursor-pointer"
                >
                  How Embroidery Is Done
                  <AnimatedNeedleIcon className="w-4 h-4 text-brass" />
                </motion.button>
              </div>

              {/* Rolling Craft Metrics Strip */}
              <div className="mt-8 grid max-w-md grid-cols-3 gap-3 sm:gap-5 border-t border-linen/15 pt-5 text-linen">
                <div>
                  <p className="font-mono text-lg sm:text-2xl font-semibold text-[#FFF0C2]">
                    <RollingNumber value={4820} suffix="+" animateOnView ready={preloaderSettled} />
                  </p>
                  <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-linen/70">
                    Hand Stitches
                  </p>
                </div>
                <div>
                  <p className="font-mono text-lg sm:text-2xl font-semibold text-linen">
                    <RollingNumber value={260} suffix=" GSM" animateOnView ready={preloaderSettled} />
                  </p>
                  <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-linen/70">
                    Supima Canvas
                  </p>
                </div>
                <div>
                  <p className="font-mono text-lg sm:text-2xl font-semibold text-linen">
                    <RollingNumber value={9.5} decimals={1} suffix=" hrs" animateOnView ready={preloaderSettled} />
                  </p>
                  <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-linen/70">
                    Per Hand Piece
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Sticker Peel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-start lg:items-end"
            >
              <StickerDiscountButton
                isPeeled={discountUnlocked}
                onPeel={onUnlockDiscount}
                ready={preloaderSettled}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. RUNNING STITCH CRAFT MARQUEE */}
      <div className="border-y border-ink/10 bg-gradient-to-r from-indigo-thread via-[#26334D] to-indigo-thread py-4 text-linen">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 px-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-linen/95">
          <span className="flex items-center gap-2 text-brass">
            <AnimatedNeedleIcon className="w-4 h-4 text-brass" /> Kantha &amp; Chain Handwork
          </span>
          <span className="hidden sm:inline text-linen/30">·</span>
          <span className="flex items-center gap-2">
            <AnimatedSpoolIcon className="w-4 h-4 text-terracotta" /> European Flax &amp; 260 GSM Supima
          </span>
          <span className="hidden sm:inline text-linen/30">·</span>
          <span className="flex items-center gap-2">
            <AnimatedHangerIcon className="w-4 h-4 text-sage-soft" /> Small-Batch Tailoring
          </span>
          <span className="hidden md:inline text-linen/30">·</span>
          <span className="hidden md:inline">Zero-Scratch Tricot Backing</span>
        </div>
      </div>

      {/* 3. BROWSE THE THREE CRAFT RANGES */}
      <section
        id="ranges"
        className="scroll-mt-24 sm:scroll-mt-28 border-b border-ink/10 bg-linen-dark/32 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
                <AnimatedSpoolIcon className="w-4 h-4 text-terracotta" />
                Three Distinct Expressions
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Browse by Craft Range
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-muted">
              Explore hand-embroidered menswear, precision machine-loom motifs,
              and 260 GSM plain canvas tailored in small Ahmedabad batches.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CATEGORIES.map((cat, idx) => {
              const badgeStyle =
                idx === 0
                  ? 'bg-terracotta text-linen'
                  : idx === 1
                  ? 'bg-ink text-linen border border-linen/15'
                  : 'bg-sage text-linen'

              return (
                <motion.button
                  key={cat.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  variants={rangeCardVariants}
                  whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                  type="button"
                  onClick={() => handleRangeClick(cat.id)}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-linen text-left transition-shadow duration-300 hover:border-terracotta hover:shadow-xl cursor-pointer"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-canvas">
                    <GarmentImage
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-4 top-4 rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider shadow-sm ${badgeStyle}`}
                    >
                      <RollingNumber value={idx + 1} prefix="0" animateOnView /> · {cat.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-sage font-semibold">
                        {cat.stitchSpec}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-xs font-semibold text-ink">
                      <span>{cat.subtitle}</span>
                      <span className="inline-flex items-center gap-1 text-terracotta group-hover:translate-x-1 transition-transform">
                        View Piece <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. CURATED SIGNATURE LOOKBOOK (REPLACES HEAVY CATALOG GRID ON LANDING PAGE) */}
      <section
        id="signature-edit"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
              <AnimatedNeedleIcon className="w-4 h-4 text-terracotta" />
              Signature Spotlight
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Featured Atelier Pieces
            </h2>
            {discountUnlocked && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-sage font-semibold">
                <Check className="h-3.5 w-3.5" /> THREAD15 unlocked: showing 15% off rolled prices!
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onBrowseProducts('all')}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-ink/20 bg-linen px-5 py-2.5 text-xs font-semibold text-ink hover:border-terracotta hover:text-terracotta transition-colors cursor-pointer"
          >
            Open Full Products Page (<RollingNumber value={PRODUCTS.length} animateOnView /> Pieces)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {signatureProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              livePrice={getPrice(product.price)}
              discountUnlocked={discountUnlocked}
              isWishlisted={wishlistIds.includes(product.id)}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </section>

      {/* 5. HOW THE EMBROIDERY IS DONE · SCROLL-REVEAL CRAFT STORYBOARD */}
      <section
        id="how-it-works"
        className="scroll-mt-24 sm:scroll-mt-28 border-t border-ink/10 bg-linen-dark/35 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
                <AnimatedThreadPulseIcon className="w-4 h-4" />
                Ahmedabad Atelier Process
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                How Every Garment Is Embroidered
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-muted">
              From hand-drawn tailor’s chalk lines on raw linen to soft tricot
              interior sealing: craft you can inspect thread by thread.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CRAFT_PROCESS_CARDS.map((card, idx) => (
              <motion.div
                key={card.step}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                className="flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-linen shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
                  <GarmentImage
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-ink/12 bg-linen/94 px-3 py-1 font-mono text-[10px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                    STAGE <RollingNumber value={idx + 1} prefix="0" animateOnView />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {card.detail}
                    </p>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between border-t border-ink/10 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {card.metricLabel}
                    </span>
                    <span className="font-mono text-xl font-bold text-terracotta">
                      <RollingNumber
                        value={card.metricVal}
                        decimals={card.decimals}
                        suffix={card.metricSuffix}
                        animateOnView
                      />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE THREADCRAFT STANDARD · INTERACTIVE FABRIC & STITCH ARCHITECTURE */}
      <section id="threadcraft-standard" className="scroll-mt-24 sm:scroll-mt-28 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ type: 'spring', stiffness: 160, damping: 22 }}
          className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-thread via-[#232F4A] to-ink text-linen shadow-2xl"
        >
          <div className="grid grid-cols-1 items-center gap-8 p-5 sm:p-10 lg:grid-cols-12 lg:p-12">
            {/* Left Interactive Architecture Tabs */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-brass/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
                <Layers className="h-3.5 w-3.5" />
                Material &amp; Stitch Architecture
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Why Threadcraft Feels Different on Skin
              </h2>

              <div className="mt-6 flex flex-wrap gap-2">
                {ATELIER_STANDARDS.map((item) => {
                  const active = activeStandard.id === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveStandard(item)}
                      className={`rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-terracotta text-linen shadow-md'
                          : 'border border-linen/20 text-linen/80 hover:border-brass hover:text-linen'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 border-t border-linen/15 pt-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-brass">
                  {activeStandard.headline}
                </h3>
                <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-linen/80">
                  {activeStandard.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6">
                  <div className="rounded-2xl border border-linen/15 bg-linen/5 px-5 py-3">
                    <p className="font-mono text-xl sm:text-2xl font-bold text-linen">
                      <RollingNumber
                        value={activeStandard.statVal}
                        suffix={activeStandard.statSuffix}
                        animateOnView
                      />
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-linen/65">
                      {activeStandard.statLabel}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => onSelectProduct(activeStandard.targetProduct)}
                    className="inline-flex items-center gap-2 rounded-full bg-linen px-6 py-3 text-xs sm:text-sm font-semibold text-ink hover:bg-brass transition-colors cursor-pointer"
                  >
                    Inspect on Product Page
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Right Cross-Fading Macro & Textile Frame */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-linen/15 bg-ink/50 shadow-xl">
                <motion.img
                  key={activeStandard.image}
                  initial={{ opacity: 0.35, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  src={activeStandard.image}
                  alt={activeStandard.label}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-linen/94 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Tested in Ahmedabad Atelier
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
