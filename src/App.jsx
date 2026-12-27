import { useCallback, useEffect, useRef, useState } from 'react'
import { PRODUCTS } from './data/products'
import AtelierAmbientBackdrop from './components/AtelierAmbientBackdrop'
import EmbroideryPreloader from './components/EmbroideryPreloader'
import Navbar from './components/Navbar'
import HomePage from './components/HomePage'
import ProductsPage from './components/ProductsPage'
import ProductPage from './components/ProductPage'
import CartDrawer from './components/CartDrawer'
import WishlistDrawer from './components/WishlistDrawer'
import CartFlightOverlay from './components/CartFlightOverlay'
import ExpressBuyModal from './components/ExpressBuyModal'
import ScrollStitchThread from './components/ScrollStitchThread'
import Footer from './components/Footer'

const WISHLIST_STORAGE_KEY = 'threadcraft-wishlist-v1'

function parseRouteFromUrl() {
  const path = window.location.pathname
  const params = new URLSearchParams(window.location.search)

  if (path.startsWith('/products')) {
    return {
      page: 'products',
      category: params.get('category') || 'all',
      product: PRODUCTS[0],
    }
  }
  if (path.startsWith('/product')) {
    const slug = path.replace(/^\/product\/?/, '').trim()
    const match = PRODUCTS.find((p) => p.id === slug) || PRODUCTS[0]
    return { page: 'product', category: 'all', product: match }
  }
  return { page: 'home', category: 'all', product: PRODUCTS[0] }
}

function readStoredWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function App() {
  const initialRoute = parseRouteFromUrl()
  const [preloaderSettled, setPreloaderSettled] = useState(false)
  const [currentPage, setCurrentPage] = useState(initialRoute.page)
  const [productsCategory, setProductsCategory] = useState(initialRoute.category)
  const [selectedProduct, setSelectedProduct] = useState(initialRoute.product)
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [wishlistIds, setWishlistIds] = useState(readStoredWishlist)
  const [wishlistPulseTick, setWishlistPulseTick] = useState(0)
  const [discountUnlocked, setDiscountUnlocked] = useState(false)

  // Smooth fly-to-cart delivery state
  const [flights, setFlights] = useState([])
  const [cartPulseTick, setCartPulseTick] = useState(0)
  const [deliveryToast, setDeliveryToast] = useState(null)
  const [buyNowTarget, setBuyNowTarget] = useState(null)

  const committedFlightsRef = useRef(new Set())
  const toastTimerRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds))
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds])

  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromUrl()
      setCurrentPage(next.page)
      setProductsCategory(next.category)
      setSelectedProduct(next.product)
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleNavigate = (page, param = null) => {
    if (page === 'products') {
      const cat = param || 'all'
      const targetPath = cat !== 'all' ? `/products?category=${cat}` : '/products'
      if (`${window.location.pathname}${window.location.search}` !== targetPath) {
        window.history.pushState({}, '', targetPath)
      }
      setProductsCategory(cat)
      setCurrentPage('products')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (page === 'product') {
      const targetPath = `/product/${selectedProduct.id}`
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath)
      }
      setCurrentPage('product')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/')
    }
    setCurrentPage('home')
    if (param) {
      setTimeout(() => {
        document.getElementById(param)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSelectProduct = (product) => {
    setSelectedProduct(product)
    setCurrentPage('product')
    const targetPath = `/product/${product.id}`
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showToast = useCallback((entry) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setDeliveryToast({
      key: `${entry.product.id}-${Date.now()}`,
      name: entry.product.shortName,
      image: entry.image,
    })
    toastTimerRef.current = setTimeout(() => {
      setDeliveryToast(null)
    }, 3400)
  }, [])

  const commitCartEntry = useCallback(
    (entry) => {
      const {
        product,
        size = 'M',
        colour = 'Raw Ivory',
        colourId = null,
        thread = null,
        qty = 1,
        image = null,
        openDrawer = false,
      } = entry
      const resolvedImage =
        image ||
        product.colourGalleries?.[colourId]?.[0] ||
        product.images[0]
      const key = `${product.id}-${size}-${colour}-${thread || 'none'}`

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item
          )
        }
        return [
          ...prev,
          { key, product, size, colour, thread, qty, image: resolvedImage },
        ]
      })

      setCartPulseTick((n) => n + 1)
      if (openDrawer) {
        setCartOpen(true)
      } else {
        showToast({ product, image: resolvedImage })
      }
    },
    [showToast]
  )

  const handleFlightLand = useCallback(
    (flight) => {
      if (committedFlightsRef.current.has(flight.id)) return
      committedFlightsRef.current.add(flight.id)
      setFlights((prev) => prev.filter((f) => f.id !== flight.id))
      commitCartEntry(flight.entry)
    },
    [commitCartEntry]
  )

  const handleAddToCart = useCallback(
    ({
      product,
      size = product.sizes[1] || product.sizes[0],
      colour = 'Raw Ivory',
      colourId = null,
      thread = null,
      qty = 1,
      image = null,
      sourceEl = null,
      openDrawer = false,
    }) => {
      const resolvedImage =
        image ||
        product.colourGalleries?.[colourId]?.[0] ||
        product.images[0]
      const entry = {
        product,
        size,
        colour,
        colourId,
        thread,
        qty,
        image: resolvedImage,
        openDrawer,
      }

      const bagEl = document.getElementById('navbar-atelier-bag')
      if (!sourceEl || !bagEl) {
        commitCartEntry(entry)
        return
      }

      const srcRect = sourceEl.getBoundingClientRect()
      const dstRect = bagEl.getBoundingClientRect()
      if (dstRect.width === 0 || srcRect.width === 0) {
        commitCartEntry(entry)
        return
      }

      const startX = srcRect.left + srcRect.width / 2
      const startY = Math.min(
        Math.max(srcRect.top + srcRect.height * 0.45, 96),
        window.innerHeight - 96
      )
      const targetX = dstRect.left + dstRect.width / 2
      const targetY = dstRect.top + dstRect.height / 2

      const flight = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: product.shortName,
        image: resolvedImage,
        startX,
        startY,
        targetX,
        targetY,
        entry,
      }

      setFlights((prev) => [...prev, flight])
      setTimeout(() => handleFlightLand(flight), 920)
    },
    [commitCartEntry, handleFlightLand]
  )

  const handleToggleWishlist = useCallback((productId) => {
    const isRemoving = wishlistIds.includes(productId)
    if (!isRemoving) {
      setWishlistPulseTick((n) => n + 1)
    }
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }, [wishlistIds])

  const handleUpdateQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const handleRemoveItem = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key))
  }

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id))

  return (
    <div className="relative isolate min-h-screen flex flex-col bg-linen text-ink overflow-x-clip">
      <AtelierAmbientBackdrop />

      {!preloaderSettled && (
        <EmbroideryPreloader onComplete={() => setPreloaderSettled(true)} />
      )}

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={totalCount}
        cartPulseTick={cartPulseTick}
        wishlistCount={wishlistIds.length}
        wishlistPulseTick={wishlistPulseTick}
        onOpenCart={() => {
          setWishlistOpen(false)
          setCartOpen(true)
        }}
        onOpenWishlist={() => {
          setCartOpen(false)
          setWishlistOpen(true)
        }}
        preloaderSettled={preloaderSettled}
      />

      <ScrollStitchThread />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            preloaderSettled={preloaderSettled}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onBrowseProducts={(cat) => handleNavigate('products', cat)}
            onAddToCart={handleAddToCart}
            onBuyNow={setBuyNowTarget}
            discountUnlocked={discountUnlocked}
            onUnlockDiscount={() => setDiscountUnlocked(true)}
          />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            initialCategory={productsCategory}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={setBuyNowTarget}
            onBackHome={() => handleNavigate('home')}
            discountUnlocked={discountUnlocked}
          />
        )}
        {currentPage === 'product' && (
          <ProductPage
            product={selectedProduct}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onBackToProducts={() => handleNavigate('products')}
            onAddToCart={handleAddToCart}
            onBuyNow={setBuyNowTarget}
            discountUnlocked={discountUnlocked}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ExpressBuyModal
        target={buyNowTarget}
        discountUnlocked={discountUnlocked}
        onClose={() => setBuyNowTarget(null)}
        onMoveToCart={(payload) => {
          setBuyNowTarget(null)
          commitCartEntry({ ...payload, openDrawer: true })
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={wishlistedProducts}
        cartCount={totalCount}
        discountUnlocked={discountUnlocked}
        onRemove={handleToggleWishlist}
        onSelectProduct={(product) => {
          setWishlistOpen(false)
          handleSelectProduct(product)
        }}
        onAddToCart={handleAddToCart}
        onOpenCart={() => {
          setWishlistOpen(false)
          setTimeout(() => setCartOpen(true), 120)
        }}
        onBrowseProducts={() => handleNavigate('products', 'all')}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onBrowseProducts={() => handleNavigate('products', 'all')}
        discountUnlocked={discountUnlocked}
      />

      <CartFlightOverlay
        flights={flights}
        onFlightLand={handleFlightLand}
        deliveryToast={deliveryToast}
        onOpenCart={() => setCartOpen(true)}
        onDismissToast={() => setDeliveryToast(null)}
      />
    </div>
  )
}
