import { useEffect, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { ProductCardSkeleton } from './CraftSkeletons'
import { AnimatedNeedleIcon } from './AnimatedCraftIcons'
import ProductCard from './ProductCard'
import RollingNumber from './RollingNumber'

export default function ProductsPage({
  initialCategory = 'all',
  wishlistIds = [],
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  onBackHome,
  discountUnlocked = false,
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [activeFit, setActiveFit] = useState('all')
  const [isFiltering, setIsFiltering] = useState(false)

  useEffect(() => {
    setActiveCategory(initialCategory || 'all')
  }, [initialCategory])

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory
    const matchFit = activeFit === 'all' || p.silhouette === activeFit
    return matchCat && matchFit
  })

  const triggerFilter = (cat, fit) => {
    setIsFiltering(true)
    setActiveCategory(cat)
    setActiveFit(fit)
    setTimeout(() => setIsFiltering(false), 280)
  }

  const getPrice = (basePrice) =>
    discountUnlocked ? Math.round(basePrice * 0.85) : basePrice

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Top Breadcrumb */}
      <div className="flex items-center border-b border-ink/10 pb-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-terracotta transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>
      </div>

      {/* Page Header & Category Filters */}
      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
            <AnimatedNeedleIcon className="w-4 h-4 text-terracotta" />
            Curated Menswear Collection
          </span>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-5xl">
            All Shirts &amp; Tees
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Switch colours right on any card, save favourites to your wishlist,
            deliver straight to your Atelier Bag, or click any garment for macro
            stitch detail.
          </p>
          {discountUnlocked && (
            <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-sage font-semibold">
              <Check className="h-3.5 w-3.5" /> THREAD15 active: <RollingNumber value={15} suffix="% off" animateOnView /> rolled prices applied
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Craft' },
              { id: 'hand-embroidery', label: 'Hand Embroidery' },
              { id: 'machine-embroidery', label: 'Machine Embroidery' },
              { id: 'plain', label: 'Plain Essentials' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => triggerFilter(tab.id, activeFit)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-terracotta text-linen shadow-md'
                    : 'border border-ink/15 bg-linen text-ink-muted hover:border-terracotta hover:text-terracotta'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Silhouette Chips */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Silhouette:
            </span>
            {[
              { id: 'all', label: 'All' },
              { id: 'shirt', label: 'Shirts' },
              { id: 'tee', label: 'T-Shirts' },
            ].map((fit) => (
              <button
                key={fit.id}
                type="button"
                onClick={() => triggerFilter(activeCategory, fit.id)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  activeFit === fit.id
                    ? 'bg-ink text-linen font-semibold'
                    : 'bg-linen-dark text-ink-muted hover:text-ink'
                }`}
              >
                {fit.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {isFiltering
          ? Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={`sk-${i}`} />
            ))
          : filteredProducts.map((product, idx) => (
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
    </div>
  )
}
