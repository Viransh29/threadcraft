import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

function RollingDigit({ digit, startAtZero = false }) {
  const num = Number(digit)
  return (
    <span className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-bottom tabular-nums">
      <motion.span
        initial={startAtZero ? { y: '0%' } : false}
        animate={{ y: `${-num * 10}%` }}
        transition={{
          type: 'spring',
          stiffness: 170,
          damping: 22,
          mass: 0.8,
        }}
        className="flex flex-col items-center leading-[1.15em]"
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1.15em] leading-[1.15em]">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

/**
 * Skiper22-inspired rolling number counter.
 * Rolls each digit column cleanly when scrolled into view (`animateOnView`)
 * and `ready` is true (e.g. after preloader settles on Hero), or when `value` changes.
 */
export default function RollingNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  locale = 'en-IN',
  animateOnView = false,
  ready = true,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  const [displayValue, setDisplayValue] = useState(animateOnView ? 0 : value)

  useEffect(() => {
    if (animateOnView) {
      if (inView && ready) {
        const t = setTimeout(() => setDisplayValue(value), 80)
        return () => clearTimeout(t)
      }
    } else {
      setDisplayValue(value)
    }
  }, [value, inView, ready, animateOnView])

  const formatted = Number(displayValue).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline tabular-nums ${className}`}
    >
      {prefix && <span className="whitespace-pre">{prefix}</span>}
      {formatted.split('').map((char, idx) => {
        const posFromRight = formatted.length - 1 - idx
        return /\d/.test(char) ? (
          <RollingDigit
            key={`d-pos-${posFromRight}`}
            digit={char}
            startAtZero={animateOnView}
          />
        ) : (
          <span key={`c-pos-${posFromRight}`} className="inline-block">
            {char}
          </span>
        )
      })}
      {suffix && <span className="whitespace-pre">{suffix}</span>}
    </span>
  )
}

/**
 * Automatically animates embedded numeric values inside strings like
 * "4,820 hand stitches", "14,200 Stitches", "9.5 hours", or "180 GSM Linen-Cotton".
 */
export function AnimatedInlineNumber({
  text,
  animateOnView = true,
  ready = true,
  className = '',
}) {
  if (typeof text !== 'string') return <span className={className}>{text}</span>
  const match = text.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!match) return <span className={className}>{text}</span>

  const [, pre, numStr, post] = match
  const rawNum = Number(numStr.replace(/,/g, ''))
  if (Number.isNaN(rawNum)) return <span className={className}>{text}</span>

  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0

  return (
    <RollingNumber
      value={rawNum}
      prefix={pre}
      suffix={post}
      decimals={decimals}
      animateOnView={animateOnView}
      ready={ready}
      className={className}
    />
  )
}
