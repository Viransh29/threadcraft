import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Custom animated craft SVG icons matching Threadcraft's vibrant, energetic identity.
 */

export function AnimatedSpoolIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} animate-spool-spin`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="12" cy="12" r="4.5" stroke="#F4B41A" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2" fill="#FF5A36" />
    </svg>
  )
}

export function AnimatedNeedleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} animate-needle-float`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19 3L5 17" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="17.5" cy="4.5" r="1" fill="#FFFDF9" />
      <path
        d="M18 4C21 7 21 12 16 14C11 16 9 19 4 21"
        stroke="#FF5A36"
        strokeWidth="1.6"
        strokeDasharray="3 2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AnimatedHangerIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} animate-hanger-sway`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 6C12 4.343 13.343 3 15 3C16.657 3 18 4.343 18 6C18 7.306 17.165 8.417 16 8.83"
        stroke="#F4B41A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 6V9L2.8 15.2C1.9 15.8 2.3 17.2 3.4 17.2H20.6C21.7 17.2 22.1 15.8 21.2 15.2L12 9Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AnimatedBagIcon({ className = 'w-6 h-6', count = 0 }) {
  const hasItems = count > 0
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Animated Atelier Cart Chassis & Woven Basket */}
      <motion.g
        animate={
          hasItems
            ? { y: [0, -0.9, 0], rotate: [0, -2.5, 0] }
            : { y: [0, -0.4, 0] }
        }
        transition={{
          duration: hasItems ? 1.8 : 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '14px 16px' }}
      >
        {/* Folded embroidered garment parcel peeking when cart has items */}
        {hasItems && (
          <motion.path
            d="M11 9.2L14 5.4L17 9.2Z"
            fill="#DFA837"
            stroke="#FFFDF9"
            strokeWidth="0.9"
            strokeLinejoin="round"
            initial={{ scale: 0.7, y: 2 }}
            animate={{ scale: [1, 1.08, 1], y: [0, -0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '14px 8.5px' }}
          />
        )}

        {/* Basket inner linen fill */}
        <path
          d="M7.8 9.5H23.6L21.3 17.6H9.4L7.8 9.5Z"
          fill="currentColor"
          fillOpacity="0.14"
        />

        {/* Running hand-stitch weave across basket */}
        <motion.path
          d="M9.6 13.6H21.6"
          stroke="#DFA837"
          strokeWidth="1.5"
          strokeDasharray="2.2 2.2"
          strokeLinecap="round"
          animate={{ strokeDashoffset: [0, -8.8] }}
          transition={{
            duration: hasItems ? 1.0 : 2.2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Cart push-handle & sculpted basket frame */}
        <path
          d="M2.6 5.6H6.1L9.4 17.6H21.3L23.8 9.5H7.8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle warm grip cap on push handle */}
        <circle cx="2.9" cy="5.6" r="1.2" fill="#DFA837" />
      </motion.g>

      {/* Left rotating thread-spool wheel */}
      <motion.g
        style={{ transformOrigin: '10.8px 22.2px' }}
        animate={hasItems ? { rotate: 360 } : { rotate: [0, 35, 0] }}
        transition={
          hasItems
            ? { duration: 2.2, repeat: Infinity, ease: 'linear' }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <circle
          cx="10.8"
          cy="22.2"
          r="2.2"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M10.8 20.6V23.8M9.2 22.2H12.4"
          stroke="#DFA837"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Right rotating thread-spool wheel */}
      <motion.g
        style={{ transformOrigin: '20px 22.2px' }}
        animate={hasItems ? { rotate: 360 } : { rotate: [0, 35, 0] }}
        transition={
          hasItems
            ? { duration: 2.2, repeat: Infinity, ease: 'linear' }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <circle
          cx="20"
          cy="22.2"
          r="2.2"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M20 20.6V23.8M18.4 22.2H21.6"
          stroke="#DFA837"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  )
}

export function AnimatedStitchCartIcon({ added = false, className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bag handle */}
      <path
        d="M9.5 10V7.8C9.5 5.4 11.4 3.5 13.8 3.5C16.2 3.5 18.1 5.4 18.1 7.8V10"
        stroke="#DFA837"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Woven bag silhouette */}
      <path
        d="M5.5 10H22.1L23 22.2C23.1 23.6 22 24.8 20.6 24.8H7C5.6 24.8 4.5 23.6 4.6 22.2L5.5 10Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {added ? (
        /* Animated stitched checkmark drawn on Add to Cart */
        <motion.path
          d="M9.5 17.5L12.6 20.4L18.5 14"
          stroke="#DFA837"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : (
        /* Animated threading needle stitching into the bag */
        <g>
          <motion.path
            d="M18.5 12.2L10.5 20.2"
            stroke="#FFFDF9"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={{ y: [0, -1.8, 0], x: [0, 0.8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M17.5 13C19.5 15.2 19 18.5 15.5 19.8C13 20.7 11.2 21.8 9.2 22"
            stroke="#DFA837"
            strokeWidth="1.5"
            strokeDasharray="2.6 2"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -10] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
        </g>
      )}
    </svg>
  )
}

export function AnimatedThreadPulseIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke="#0F9D68" strokeWidth="1.7" strokeDasharray="4 3" className="animate-spool-spin" />
      <path d="M12 6L13.5 10.5L18 12L13.5 13.5L12 18L10.5 13.5L6 12L10.5 10.5L12 6Z" fill="#FF5A36" className="animate-pulse" />
    </svg>
  )
}

const HEART_SPARKS = [
  { angle: -90, dist: 16, color: '#D9532F', size: 2.3 },
  { angle: -42, dist: 18, color: '#DFA837', size: 2.0 },
  { angle: 8, dist: 16, color: '#2D6A4F', size: 1.9 },
  { angle: 55, dist: 17, color: '#DFA837', size: 2.1 },
  { angle: 125, dist: 17, color: '#D9532F', size: 2.0 },
  { angle: 172, dist: 16, color: '#2D6A4F', size: 1.9 },
  { angle: -138, dist: 18, color: '#DFA837', size: 2.1 },
  { angle: -112, dist: 14, color: '#D9532F', size: 1.7 },
]

/**
 * Embroidered Wishlist Heart: hand-stitched dashed halo when idle,
 * then blooms with terracotta silk fill, gold satin glint, dashed hoop ripple,
 * and French-knot particle burst when saved.
 */
export function AnimatedWishlistHeart({ active = false, className = 'w-4 h-4' }) {
  const prevActive = useRef(active)
  const [burstId, setBurstId] = useState(0)

  useEffect(() => {
    if (!prevActive.current && active) {
      setBurstId((n) => n + 1)
    }
    prevActive.current = active
  }, [active])

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {/* French-knot particle & hoop ripple burst on activation */}
      <AnimatePresence>
        {burstId > 0 && active && (
          <motion.svg
            key={burstId}
            viewBox="-24 -24 48 48"
            className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] overflow-visible"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.68, ease: 'easeOut' }}
          >
            {/* Expanding dashed embroidery hoop ring */}
            <motion.circle
              cx="0"
              cy="0"
              r="8"
              fill="none"
              stroke="#DFA837"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              initial={{ r: 6, opacity: 0.95 }}
              animate={{ r: 20, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            {HEART_SPARKS.map((sp, i) => {
              const rad = (sp.angle * Math.PI) / 180
              const tx = Math.cos(rad) * sp.dist
              const ty = Math.sin(rad) * sp.dist
              return (
                <motion.circle
                  key={i}
                  cx="0"
                  cy="0"
                  r={sp.size}
                  fill={sp.color}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{ x: tx, y: ty, scale: [0.6, 1.25, 0], opacity: [1, 1, 0] }}
                  transition={{
                    duration: 0.56,
                    delay: (i % 2) * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              )
            })}
          </motion.svg>
        )}
      </AnimatePresence>

      {/* Core animated heart SVG */}
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        className="relative z-10 h-full w-full overflow-visible"
        animate={
          active
            ? { scale: [1, 0.72, 1.32, 0.92, 1.06, 1], rotate: [0, -8, 6, 0] }
            : { scale: [1, 0.86, 1], rotate: 0 }
        }
        transition={{ duration: active ? 0.52 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle dashed hand-stitched outer ring while saving or active */}
        <path
          d="M12 20.6C12 20.6 3.5 14.9 3.5 8.9C3.5 6.05 5.75 3.9 8.45 3.9C10.1 3.9 11.4 4.75 12 5.95C12.6 4.75 13.9 3.9 15.55 3.9C18.25 3.9 20.5 6.05 20.5 8.9C20.5 14.9 12 20.6 12 20.6Z"
          stroke={active ? '#D9532F' : 'currentColor'}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={active ? '#D9532F' : 'transparent'}
          className="transition-colors duration-200"
        />

        {/* Delicate gold embroidered stitch highlight inside filled heart */}
        {active && (
          <motion.path
            d="M7.1 7.6C7.55 6.75 8.3 6.35 9.1 6.4"
            stroke="#DFA837"
            strokeWidth="1.7"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.32, delay: 0.14 }}
          />
        )}
      </motion.svg>
    </span>
  )
}

/**
 * Shared Threadcraft Brand Emblem:
 * Upright non-circular woven menswear collar-shield crest with gold whip-stitch trim,
 * pointed steel sewing needle forming the tailored "T" crossbar, twin emerald botanical
 * Kantha leaves, and a flowing terracotta silk monogram thread curving from the needle eye.
 * Supports `progress` (0..100), optional `svgRef` for 120fps RAF stroke driving, and
 * `variant` ('light' | 'dark') for header/footer legibility.
 */
export function BrandEmblemSvg({
  progress = 100,
  className = 'h-7 w-7 sm:h-[30px] sm:w-[30px]',
  variant = 'light',
  svgRef = null,
}) {
  const isComplete = progress >= 100
  const crestLen = 108
  const needleLen = 20
  const stemLen = 15
  const silkLen = 36

  const primaryStroke = variant === 'dark' ? '#FFFDF9' : '#1D263B'
  const fillBg = variant === 'dark' ? '#24304A' : '#FFFDF9'
  const goldAccent = '#DFA837'
  const terracottaThread = '#D9532F'
  const sageLeaf = variant === 'dark' ? '#40916C' : '#2D6A4F'

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Woven menswear garment-label shield backing */}
      <path
        d="M6.2 4.5H29.8C30.7 4.5 31.4 5.2 31.4 6.1V22.1L18 32.5L4.6 22.1V6.1C4.6 5.2 5.3 4.5 6.2 4.5Z"
        fill={fillBg}
        fillOpacity={variant === 'dark' ? '0.94' : '0.97'}
      />

      {/* Subtle chalk guide frame */}
      <path
        d="M6.2 4.5H29.8C30.7 4.5 31.4 5.2 31.4 6.1V22.1L18 32.5L4.6 22.1V6.1C4.6 5.2 5.3 4.5 6.2 4.5Z"
        stroke={primaryStroke}
        strokeOpacity="0.16"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Progressive outer woven crest border */}
      <path
        data-stitch-path="crest"
        d="M6.2 4.5H29.8C30.7 4.5 31.4 5.2 31.4 6.1V22.1L18 32.5L4.6 22.1V6.1C4.6 5.2 5.3 4.5 6.2 4.5Z"
        stroke={primaryStroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={isComplete ? undefined : crestLen}
        strokeDashoffset={isComplete ? undefined : crestLen}
      />

      {/* Fine gold whip-stitch interior seam */}
      <path
        data-stitch-fade="hem"
        d="M8.2 7.8H27.8V20.5L18 28.2L8.2 20.5V7.8Z"
        stroke={goldAccent}
        strokeWidth="1.15"
        strokeDasharray="1.8 2.2"
        strokeLinejoin="round"
        style={{ opacity: isComplete ? 0.92 : 0 }}
      />

      {/* Vertical embroidered "T" trunk */}
      <path
        data-stitch-path="stem"
        d="M18 12.6V24.6"
        stroke={primaryStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray={isComplete ? undefined : stemLen}
        strokeDashoffset={isComplete ? undefined : stemLen}
      />

      {/* Pointed sewing needle forming the "T" crossbar */}
      <path
        data-stitch-path="needle"
        d="M9.6 12.6H26"
        stroke={primaryStroke}
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeDasharray={isComplete ? undefined : needleLen}
        strokeDashoffset={isComplete ? undefined : needleLen}
      />
      <path
        data-stitch-fade="tip"
        d="M25.2 11.3L28.2 12.6L25.2 13.9Z"
        fill={primaryStroke}
        style={{ opacity: isComplete ? 1 : 0 }}
      />

      {/* Gold needle eye at left end */}
      <circle
        data-stitch-fade="eye"
        cx="10.4"
        cy="12.6"
        r="1.45"
        fill={fillBg}
        stroke={goldAccent}
        strokeWidth="1.2"
        style={{ opacity: isComplete ? 1 : 0 }}
      />

      {/* Twin embroidered sage botanical leaves framing the stem */}
      <g data-stitch-fade="leaves" style={{ opacity: isComplete ? 1 : 0 }}>
        <path
          d="M18 21.4C14.7 20.3 13.4 18 14 15.8C16.2 16.6 17.5 18.7 18 21.4Z"
          fill={sageLeaf}
          fillOpacity="0.2"
          stroke={sageLeaf}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M18 21.4C21.3 20.3 22.6 18 22 15.8C19.8 16.6 18.5 18.7 18 21.4Z"
          fill={sageLeaf}
          fillOpacity="0.2"
          stroke={sageLeaf}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Flowing terracotta silk thread curving gracefully out of needle eye */}
      <path
        data-stitch-path="silk"
        d="M10.4 14.1C8.3 19.6 12.1 26.2 18.1 26.1C22.4 26 25.1 23.4 24.4 20.4"
        stroke={terracottaThread}
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeDasharray={isComplete ? undefined : silkLen}
        strokeDashoffset={isComplete ? undefined : silkLen}
      />
    </svg>
  )
}

/**
 * Custom Craft Buy Now Icon: Crisp tailored woven parcel tag / express bag seal
 * with gentle animated glint in pure white-linen ink contrast.
 */
export function AnimatedBuyNowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tailored woven tag silhouette */}
      <motion.path
        d="M4 12.6V5.5C4 4.67 4.67 4 5.5 4H12.6L20 11.4L12.4 19L4 12.6Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        animate={{ rotate: [0, -5, 4, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '6px 6px' }}
      />
      {/* Eyelet hole */}
      <circle cx="8.2" cy="8.2" r="1.4" fill="currentColor" />
      {/* Mini stitched arrow detail inside tag */}
      <motion.path
        d="M11 11.5L13.5 14L15.5 12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

/**
 * Mobile-Only Simple Smooth Menu Icon:
 * Three clean rounded bars (middle bar lightly accented in terracotta) smoothly
 * glide and cross into a clean minimalist X when toggled.
 */
export function AnimatedMenuIcon({ isOpen = false, className = 'w-5 h-5' }) {
  const easeCurve = [0.22, 1, 0.36, 1]

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top Bar */}
      <motion.g
        initial={false}
        animate={{ y: isOpen ? 0 : -5 }}
        transition={{ duration: 0.28, ease: easeCurve }}
      >
        <motion.line
          x1="4.5"
          y1="12"
          x2="19.5"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.28, ease: easeCurve }}
          style={{ transformOrigin: '12px 12px' }}
        />
      </motion.g>

      {/* Center Stitch Bar */}
      <motion.line
        x1="4.5"
        y1="12"
        x2="19.5"
        y2="12"
        stroke="#D9532F"
        strokeWidth="2"
        strokeLinecap="round"
        initial={false}
        animate={isOpen ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        style={{ transformOrigin: '12px 12px' }}
      />

      {/* Bottom Bar */}
      <motion.g
        initial={false}
        animate={{ y: isOpen ? 0 : 5 }}
        transition={{ duration: 0.28, ease: easeCurve }}
      >
        <motion.line
          x1="4.5"
          y1="12"
          x2="19.5"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ rotate: isOpen ? -45 : 0 }}
          transition={{ duration: 0.28, ease: easeCurve }}
          style={{ transformOrigin: '12px 12px' }}
        />
      </motion.g>
    </svg>
  )
}
