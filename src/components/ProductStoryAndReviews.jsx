import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Star, ThumbsUp } from 'lucide-react'
import {
  AnimatedNeedleIcon,
  AnimatedSpoolIcon,
  AnimatedThreadPulseIcon,
} from './AnimatedCraftIcons'
import RollingNumber, { AnimatedInlineNumber } from './RollingNumber'

/**
 * Below-the-Fold Scroll Content for Every Product:
 * 1. Product-specific Ahmedabad Atelier Craft & Construction Steps.
 * 2. Product-specific Verified Wearer Reviews with star breakdown & helpful votes.
 */
export default function ProductStoryAndReviews({ product }) {
  const [helpfulMap, setHelpfulMap] = useState({})

  useEffect(() => {
    setHelpfulMap({})
  }, [product?.id])

  const craft = product.craftDetails
  const reviews = product.reviews || []

  const toggleHelpful = (reviewId) => {
    setHelpfulMap((prev) => ({
      ...prev,
      [reviewId]: !prev[reviewId],
    }))
  }

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* 1. CRAFT & LOOM LEDGER (PRODUCT-SPECIFIC STORYBOARD) */}
      {craft && (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 170, damping: 24 }}
          className="mt-12 border-t border-ink/10 pt-10"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta font-semibold">
                <AnimatedSpoolIcon className="h-4 w-4 text-terracotta" />
                Ahmedabad Atelier Provenance
              </span>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                How This {product.shortName} Is Made
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-[10.5px]">
              <span className="rounded-full border border-ink/12 bg-linen-dark/60 px-3 py-1 text-ink">
                Origin: <strong>{craft.origin}</strong>
              </span>
              <span className="rounded-full border border-ink/12 bg-linen-dark/60 px-3 py-1 text-sage font-semibold">
                <AnimatedInlineNumber text={craft.weight} animateOnView />
              </span>
            </div>
          </div>

          {/* 3 Staggered Craft Step Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {craft.storySteps.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 22,
                  delay: idx * 0.08,
                }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-ink/10 bg-linen p-5 shadow-xs hover:border-terracotta/55 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-terracotta">
                    {st.step}
                  </span>
                  {idx === 0 ? (
                    <AnimatedNeedleIcon className="h-4 w-4 text-indigo-thread" />
                  ) : idx === 1 ? (
                    <AnimatedSpoolIcon className="h-4 w-4 text-terracotta" />
                  ) : (
                    <AnimatedThreadPulseIcon className="h-4 w-4" />
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {st.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* 2. PRODUCT-SPECIFIC VERIFIED REVIEWS */}
      {reviews.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ type: 'spring', stiffness: 170, damping: 24 }}
          className="border-t border-ink/10 pt-10"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta font-semibold">
                <AnimatedThreadPulseIcon className="h-4 w-4" />
                Verified Wearer Feedback
              </span>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                Reviews for {product.shortName}
              </h2>
            </div>

            <span className="self-start sm:self-auto rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] font-semibold text-linen shadow-xs">
              All (<RollingNumber value={reviews.length} animateOnView />)
            </span>
          </div>

          {/* Clean Star Rating Summary Bar */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-ink/10 bg-linen-dark/45 p-5">
            <div className="flex items-center gap-4">
              <p className="font-mono text-4xl font-bold text-ink leading-none">
                <RollingNumber
                  value={product.rating || 4.9}
                  decimals={1}
                  animateOnView
                />
              </p>
              <div>
                <div className="flex items-center gap-0.5 text-brass">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-brass text-brass" />
                  ))}
                </div>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  Based on <RollingNumber value={product.reviewCount || reviews.length} animateOnView /> verified orders
                </p>
              </div>
            </div>

            <div className="w-full sm:w-64 space-y-1.5">
              {[
                { stars: 5, pct: 88 },
                { stars: 4, pct: 12 },
                { stars: 3, pct: 0 },
              ].map((bar) => (
                <div key={bar.stars} className="flex items-center gap-2 font-mono text-[10px] text-ink-muted">
                  <span className="w-6"><RollingNumber value={bar.stars} suffix="★" animateOnView /></span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-terracotta"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Review Cards */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {reviews.map((rev, idx) => {
              const isHelpful = Boolean(helpfulMap[rev.id])
              return (
                <motion.article
                  key={rev.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 22,
                    delay: idx * 0.06,
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-linen p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-brass text-brass"
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[10px] text-ink-muted">
                        {rev.date}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-lg font-semibold text-ink leading-snug">
                      {rev.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                      {rev.comment}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-ink/10 pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1 text-xs font-semibold text-ink">
                          {rev.author}
                          <CheckCircle2 className="h-3 w-3 text-sage" />
                        </p>
                        <p className="font-mono text-[9.5px] text-ink-muted">
                          {rev.city} · Size {rev.size} · {rev.colour}
                        </p>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        type="button"
                        onClick={() => toggleHelpful(rev.id)}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
                          isHelpful
                            ? 'border-terracotta bg-terracotta/10 text-terracotta font-semibold'
                            : 'border-ink/12 bg-linen-dark/50 text-ink-muted hover:border-terracotta hover:text-ink'
                        }`}
                      >
                        <ThumbsUp className="h-3 w-3" />
                        <RollingNumber value={rev.helpful + (isHelpful ? 1 : 0)} />
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.section>
      )}
    </div>
  )
}
