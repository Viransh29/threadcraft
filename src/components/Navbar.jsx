import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AnimatedBagIcon,
  AnimatedMenuIcon,
  AnimatedWishlistHeart,
  BrandEmblemSvg,
} from './AnimatedCraftIcons'
import RollingNumber from './RollingNumber'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', page: 'home', section: null },
  { id: 'ranges', label: 'Ranges', page: 'home', section: 'ranges' },
  { id: 'craft', label: 'Craft', page: 'home', section: 'how-it-works' },
  { id: 'about', label: 'About', page: 'home', section: 'threadcraft-standard' },
  { id: 'products', label: 'Products', page: 'products', section: null },
]

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  cartPulseTick = 0,
  wishlistCount = 0,
  wishlistPulseTick = 0,
  onOpenCart,
  onOpenWishlist,
  preloaderSettled,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHomeNav, setActiveHomeNav] = useState('home')

  // Sync active Home section cleanly on scroll so Home/Ranges/Craft/About stay accurate
  useEffect(() => {
    if (currentPage !== 'home') return

    let rafId = null
    const detectSection = () => {
      rafId = null
      if (window.scrollY < 240) {
        setActiveHomeNav('home')
        return
      }
      const triggerY = window.innerHeight * 0.42
      const checkpoints = [
        { id: 'about', el: document.getElementById('threadcraft-standard') },
        { id: 'craft', el: document.getElementById('how-it-works') },
        { id: 'ranges', el: document.getElementById('ranges') },
      ]
      for (const cp of checkpoints) {
        if (cp.el && cp.el.getBoundingClientRect().top <= triggerY) {
          setActiveHomeNav(cp.id)
          return
        }
      }
      setActiveHomeNav('home')
    }

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(detectSection)
    }

    detectSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [currentPage])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const activeNavId =
    currentPage === 'products' || currentPage === 'product'
      ? 'products'
      : activeHomeNav

  const handleNav = (item) => {
    if (item.page === 'home') {
      setActiveHomeNav(item.id)
    }
    setMobileOpen(false)
    onNavigate(item.page, item.section)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-linen/96 backdrop-blur-md">
      {/* Top Craft Ticker: Centered on desktop, seamless horizontal loop on smaller screens */}
      <div className="bg-indigo-thread text-linen py-1.5 overflow-hidden text-[10px] sm:text-[11px] font-mono tracking-[0.14em] uppercase">
        <div className="hidden md:block px-4 text-center">
          Hand-Embroidered in Ahmedabad · Small-Batch Indian Menswear · Free Shipping Above ₹2,499
        </div>
        <div className="flex w-max animate-ticker-loop md:hidden whitespace-nowrap">
          <span className="px-6">
            Hand-Embroidered in Ahmedabad · Small-Batch Indian Menswear · Free Shipping Above ₹2,499
          </span>
          <span className="px-6" aria-hidden="true">
            Hand-Embroidered in Ahmedabad · Small-Batch Indian Menswear · Free Shipping Above ₹2,499
          </span>
        </div>
      </div>

      {/* Symmetrical 3-Column Layout guarantees #hero-brand-inner sits dead-center on EVERY viewport */}
      <div className="mx-auto grid h-16 sm:h-[72px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-6 lg:px-8">
        {/* Left Column: Mobile Menu Toggle + Desktop Navigation */}
        <div className="flex items-center justify-self-start">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-ink/12 p-2 text-ink hover:bg-linen-dark transition-colors lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <AnimatedMenuIcon isOpen={mobileOpen} className="h-5 w-5" />
          </button>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[11px] font-mono uppercase tracking-[0.14em]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item)}
                  className={`group relative py-2 whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-terracotta font-semibold'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>

                  {/* Smooth grey hairline underline sliding left-to-right on hover */}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-ink/35 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  )}

                  {/* Smooth terracotta silk underline gliding between active links */}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-stitch"
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] rounded-full bg-terracotta"
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Center Column: Brand Emblem + Wordmark locked strictly at horizontal center */}
        <button
          type="button"
          onClick={() => handleNav(NAV_ITEMS[0])}
          className="col-start-2 justify-self-center flex items-center justify-center cursor-pointer"
          aria-label="Threadcraft Home"
        >
          <div
            id="hero-brand-inner"
            className={`inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap ${
              preloaderSettled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <BrandEmblemSvg progress={100} />
            <span className="font-serif text-xl sm:text-[26px] font-bold tracking-[0.05em] lowercase text-ink leading-none">
              threadcraft
            </span>
          </div>
        </button>

        {/* Right Column: Crafted Wishlist Medallion + Split-Medallion Atelier Cart Button */}
        <div className="col-start-3 justify-self-end flex items-center gap-1 sm:gap-2">
          <motion.button
            animate={
              wishlistPulseTick > 0
                ? { scale: [1, 1.18, 0.94, 1.05, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -1.5, scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            type="button"
            onClick={onOpenWishlist}
            className={`group relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border bg-white/95 shadow-[0_8px_20px_-8px_rgba(24,26,31,0.16)] transition-all duration-300 cursor-pointer shrink-0 ${
              wishlistCount > 0
                ? 'border-terracotta/45 text-terracotta hover:border-terracotta'
                : 'border-ink/15 text-ink hover:border-terracotta/55 hover:text-terracotta'
            }`}
            aria-label={`Open Wishlist (${wishlistCount} saved)`}
            title={`Wishlist (${wishlistCount})`}
          >
            {wishlistPulseTick > 0 && (
              <motion.span
                key={wishlistPulseTick}
                aria-hidden="true"
                initial={{ scale: 0.85, opacity: 0.95 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.52, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-terracotta"
              />
            )}
            <AnimatedWishlistHeart
              active={wishlistCount > 0}
              className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
            />
            {wishlistCount > 0 && (
              <motion.span
                key={wishlistCount}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="absolute -top-1 -right-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-terracotta px-1 font-mono text-[9px] font-bold text-linen ring-1.5 ring-white shadow-xs"
              >
                <RollingNumber value={wishlistCount} />
              </motion.span>
            )}
          </motion.button>

          <motion.button
            id="navbar-atelier-bag"
            animate={
              cartPulseTick > 0
                ? { scale: [1, 1.14, 0.95, 1.04, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -1.5, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onOpenCart}
            className="group relative inline-flex items-center gap-1 sm:gap-2 rounded-full border border-ink/15 bg-white/95 p-0.5 pr-1.5 sm:p-1.5 sm:pr-3 text-xs font-mono font-semibold uppercase tracking-wider text-ink shadow-[0_8px_20px_-8px_rgba(24,26,31,0.18)] hover:border-terracotta/55 hover:shadow-[0_12px_24px_-8px_rgba(217,83,47,0.3)] transition-all duration-300 cursor-pointer"
            aria-label="Open Atelier Cart"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2px] rounded-full border border-dashed border-ink/10 group-hover:border-terracotta/35 transition-colors duration-300"
            />
            {cartPulseTick > 0 && (
              <motion.span
                key={cartPulseTick}
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0.95 }}
                animate={{ scale: 1.65, opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-terracotta"
              />
            )}
            <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-terracotta text-linen shadow-xs overflow-hidden transition-colors duration-300 group-hover:bg-ink shrink-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <AnimatedBagIcon
                className="relative z-10 h-4.5 w-4.5 sm:h-5 sm:w-5 text-linen transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-3"
                count={cartCount}
              />
            </span>
            <span className="hidden md:inline text-[11px] font-mono font-semibold tracking-[0.14em] text-ink group-hover:text-terracotta transition-colors">
              Cart
            </span>
            <motion.span
              key={cartCount}
              initial={cartCount > 0 ? { scale: 1.28 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className={`relative inline-flex h-5.5 min-w-[22px] items-center justify-center rounded-full px-1.5 font-mono text-[11px] font-bold transition-colors duration-300 ${
                cartCount > 0
                  ? 'bg-ink text-linen group-hover:bg-terracotta'
                  : 'bg-linen-dark text-ink group-hover:bg-ink group-hover:text-linen'
              }`}
            >
              <RollingNumber value={cartCount} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-terracotta ring-1 ring-white" />
                </span>
              )}
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-linen/98 lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-3.5 font-mono text-xs uppercase tracking-wider">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item)}
                    className={`relative flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-linen-dark/80 text-terracotta font-semibold'
                        : 'text-ink-muted hover:bg-linen-dark/45 hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {isActive ? (
                        <motion.span
                          layoutId="mobile-nav-stitch"
                          transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                          className="h-4 w-[3px] rounded-full bg-gradient-to-b from-terracotta to-brass"
                        />
                      ) : (
                        <span className="h-4 w-[3px] rounded-full bg-transparent" />
                      )}
                      <span>{item.label}</span>
                    </span>

                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    )}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
