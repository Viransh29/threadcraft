import { useEffect, useRef, useState } from 'react'

/**
 * Reusable image loader that displays an animated tailored chalk-stitch
 * shirt silhouette while images load (and resets smoothly when changing colourways).
 */
export function GarmentImage({
  src,
  alt,
  className = '',
  variant = 'linen', // 'linen' | 'atelier'
}) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [src])

  return (
    <div className="relative h-full w-full overflow-hidden">
      {!loaded && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center ${
            variant === 'atelier' ? 'skeleton-atelier' : 'skeleton-linen'
          }`}
        >
          {/* Animated running-stitch garment contour */}
          <svg
            width="68"
            height="68"
            viewBox="0 0 64 64"
            fill="none"
            className={
              variant === 'atelier' ? 'text-brass/45' : 'text-terracotta/45'
            }
          >
            <path
              d="M20 12 L26 16 C29 18 35 18 38 16 L44 12 L54 20 L48 30 L44 27 V52 H20 V27 L16 30 L10 20 L20 12 Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              strokeLinejoin="round"
              className="animate-stitch-trace"
            />
          </svg>
          <span
            className={`mt-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] ${
              variant === 'atelier' ? 'text-brass/65' : 'text-ink-muted/75'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta animate-ping" />
            Weaving Frame
          </span>
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`${className} transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
        }`}
      />
    </div>
  )
}

/**
 * Full Product Card Skeleton matching ProductCard (rounded-3xl, colour dots,
 * wishlist circle, Add to Cart + Buy Now pill bar).
 */
export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-linen">
      <div className="relative aspect-[4/5] w-full skeleton-linen flex flex-col items-center justify-center">
        <span className="absolute left-3.5 top-3.5 h-5 w-24 rounded-full bg-linen/70 border border-ink/10" />
        <svg
          width="70"
          height="70"
          viewBox="0 0 64 64"
          fill="none"
          className="text-terracotta/40"
        >
          <path
            d="M20 12 L26 16 C29 18 35 18 38 16 L44 12 L54 20 L48 30 L44 27 V52 H20 V27 L16 30 L10 20 L20 12 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            strokeLinejoin="round"
            className="animate-stitch-trace"
          />
        </svg>
        <span className="mt-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-muted/70">
          <span className="h-1.5 w-1.5 rounded-full bg-terracotta animate-ping" />
          Stitching Preview
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="h-2.5 w-24 rounded-full skeleton-linen" />
          <div className="flex gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full skeleton-linen" />
            <span className="h-3.5 w-3.5 rounded-full skeleton-linen" />
            <span className="h-3.5 w-3.5 rounded-full skeleton-linen" />
          </div>
        </div>
        <div className="h-5 w-4/5 rounded-md skeleton-linen" />
        <div className="h-3 w-1/2 rounded-full skeleton-linen" />
        <div className="mt-3.5 border-t border-ink/10 pt-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="h-4 w-20 rounded-full skeleton-linen" />
            <div className="h-8 w-8 rounded-full skeleton-linen" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-9 rounded-full skeleton-linen" />
            <div className="h-9 rounded-full skeleton-linen" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Product Detail Stage Skeleton shown smoothly when switching between pieces.
 */
export function ProductDetailSkeleton() {
  return (
    <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-9 items-start">
      <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3">
        <div className="grid grid-cols-4 sm:flex sm:flex-col gap-2 sm:w-[74px] shrink-0">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl skeleton-linen" />
          ))}
        </div>
        <div className="flex-1 h-[360px] sm:h-[440px] lg:h-[480px] rounded-2xl skeleton-linen flex flex-col items-center justify-center">
          <svg
            width="68"
            height="68"
            viewBox="0 0 64 64"
            fill="none"
            className="text-terracotta/45"
          >
            <path
              d="M20 12 L26 16 C29 18 35 18 38 16 L44 12 L54 20 L48 30 L44 27 V52 H20 V27 L16 30 L10 20 L20 12 Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              strokeLinejoin="round"
              className="animate-stitch-trace"
            />
          </svg>
          <span className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted/75">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta animate-ping" />
            Threading Garment View
          </span>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4 py-2">
        <div className="h-3 w-40 rounded-full skeleton-linen" />
        <div className="h-9 w-5/6 rounded-xl skeleton-linen" />
        <div className="h-7 w-32 rounded-full skeleton-linen" />
        <div className="space-y-2 pt-2">
          <div className="h-3.5 w-full rounded-full skeleton-linen" />
          <div className="h-3.5 w-4/5 rounded-full skeleton-linen" />
        </div>
        <div className="grid grid-cols-5 gap-2 pt-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 rounded-xl skeleton-linen" />
          ))}
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="h-10 w-28 rounded-full skeleton-linen" />
          <div className="h-10 w-36 rounded-full skeleton-linen" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="h-12 rounded-full skeleton-linen" />
          <div className="h-12 rounded-full skeleton-linen" />
        </div>
      </div>
    </div>
  )
}
