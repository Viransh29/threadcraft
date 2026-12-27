import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUp,
  Check,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import {
  AnimatedNeedleIcon,
  AnimatedThreadPulseIcon,
  BrandEmblemSvg,
} from './AnimatedCraftIcons'
import RollingNumber from './RollingNumber'

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-indigo-thread text-linen">
      {/* Top Running-Stitch Embroidered Border */}
      <div
        className="h-[3px] w-full"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to right, #D9532F 0, #D9532F 14px, transparent 14px, transparent 22px, #DFA837 22px, #DFA837 36px, transparent 36px, transparent 44px)',
        }}
      />

      {/* SNUGI-Inspired Emotional Craft Promise Strip */}
      <div className="border-b border-linen/10 bg-[#161E31]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22 }}
            className="flex items-center gap-4"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass/40 bg-linen/5">
              <AnimatedThreadPulseIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-serif text-xl sm:text-2xl italic text-brass">
                &ldquo;A little thread can hold a lot of heart.&rdquo;
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-linen/70">
                Hand-finished in small batches · Imperfectly human, made to keep
              </p>
            </div>
          </motion.div>

          {/* Animated Atelier Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22 }}
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            <div>
              <p className="font-mono text-xl font-bold text-linen">
                <RollingNumber value={4820} suffix="+" animateOnView />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-linen/60">
                Hand Stitches
              </p>
            </div>
            <div className="h-7 w-px bg-linen/15" />
            <div>
              <p className="font-mono text-xl font-bold text-brass">
                <RollingNumber value={260} suffix=" GSM" animateOnView />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-linen/60">
                Organic Supima
              </p>
            </div>
            <div className="h-7 w-px bg-linen/15" />
            <div>
              <p className="font-mono text-xl font-bold text-sage-soft">
                <RollingNumber value={14} suffix="-Day" animateOnView />
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-linen/60">
                Easy Exchange
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Ahmedabad Studio Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22 }}
            className="md:col-span-4"
          >
            <div className="flex items-center gap-2.5">
              <BrandEmblemSvg progress={100} variant="dark" className="h-8 w-8" />
              <p className="font-serif text-3xl tracking-[0.08em] lowercase">
                threadcraft
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-linen/75">
              Menswear shaped by human touch, where a slightly curved chain
              stitch or hand-knotted blossom turns everyday cotton and flax
              into something personal.
            </p>

            <div className="mt-5 space-y-2 text-xs text-linen/70 font-mono">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-brass shrink-0" />
                <span>Atelier 14, Calico Courtyard, Navrangpura, Ahmedabad 380009</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-brass shrink-0" />
                <span>hello@threadcraft.in</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-brass shrink-0" />
                <span>+91 12345 67890</span>
              </p>
            </div>
          </motion.div>

          {/* Collections Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.06 }}
            className="md:col-span-2"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-brass">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-linen/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'ranges')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  Hand Embroidery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'ranges')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  Machine Loom
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'ranges')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  Plain 260 GSM
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  All Shirts &amp; Tees
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Atelier & Care Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.12 }}
            className="md:col-span-2"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-brass">
              Our Craft
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-linen/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'how-it-works')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  Stitch Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'threadcraft-standard')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  About &amp; Fabrics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('product')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  Hoop Magnifier
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('product')}
                  className="hover:text-brass hover:translate-x-1 transition-all cursor-pointer inline-block"
                >
                  Wash &amp; Care
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter & Animated Back-to-Top */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.18 }}
            className="md:col-span-4"
          >
            <div className="rounded-2xl border border-linen/12 bg-linen/5 p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brass">
                <AnimatedNeedleIcon className="h-4 w-4 text-terracotta" />
                <span>Atelier Dispatch</span>
              </div>
              <p className="mt-2.5 text-sm text-linen/75">
                Get early notes on small-batch hand-embroidered drops and studio stories.
              </p>

              <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-linen/20 bg-ink/40 px-3.5 py-2.5 text-sm text-linen placeholder:text-linen/40 focus:border-brass focus:outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-linen hover:bg-brass hover:text-ink transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4 animate-knot-pop" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </motion.button>
              </form>

              {subscribed && (
                <p className="mt-2 font-mono text-xs text-brass">
                  ✓ Stitched onto the Threadcraft dispatch list.
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright & Animated Back-to-Top Needle Button */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-linen/10 pt-6 text-xs text-linen/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Threadcraft Menswear Atelier · Craft-First E-Commerce Front-End.
          </p>

          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-linen/20 bg-linen/5 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-linen hover:border-brass hover:text-brass transition-colors cursor-pointer"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        {/* Editorial Oversized Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 0.08, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-6 select-none overflow-hidden text-center pointer-events-none"
          aria-hidden="true"
        >
          <span className="block whitespace-nowrap font-serif text-[clamp(2.9rem,16vw,5.25rem)] sm:text-[clamp(5.2rem,13.5vw,8rem)] lg:text-[clamp(7.5rem,12vw,10.5rem)] font-semibold tracking-[0.04em] sm:tracking-[0.08em] lowercase leading-none text-linen">
            threadcraft
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
