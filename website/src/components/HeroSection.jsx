import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Droplets, ShieldCheck, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { FloatingBubbles, SafeImage, WaterWaveBottom } from './WaterAnimation';

export default function HeroSection() {
  const { settings, openEnquiryModal } = useSite();
  const shouldReduceMotion = useReducedMotion();
  const hp = settings?.homepage || {};

  return (
    <section className="relative overflow-hidden water-soft-gradient pt-12 pb-6 lg:pt-16">
      <FloatingBubbles count={10} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200 text-primary text-xs font-semibold shadow-sm mb-6">
              <Droplets className="w-4 h-4" />
              <span>Purest Water for Every Home</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark-text leading-[1.15] tracking-tight mb-5">
              {hp.heroHeading || 'Professionally Treated Water, All Over Your Home.'}
            </h1>

            <p className="text-base sm:text-lg text-secondary-text leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {hp.heroDescription ||
                'Experience multi-stage RO + UV + Mineral technology that removes 99.9% of impurities while preserving essential natural minerals for your family.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <Link
                to="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full water-gradient text-white font-semibold text-sm shadow-glow hover:opacity-95 active:scale-95 transition-all"
              >
                <span>{hp.primaryCtaText || 'Explore Products'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({ enquiryType: 'Free Water Test' })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-primary/25 text-primary font-semibold text-sm hover:border-primary hover:bg-primary-light/50 active:scale-95 transition-all"
              >
                <span>{hp.secondaryCtaText || 'Book Free Water Test'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-medium text-secondary-text">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                ISI &amp; ISO Certified
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Free Installation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                1-Year Comprehensive Warranty
              </span>
            </div>
          </motion.div>

          {/* Right Product Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex justify-center"
          >
            {/* Soft radial glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary/15 blur-3xl -z-0 top-1/2 -translate-y-1/2" />

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-md"
            >
              <div className="rounded-3xl bg-white/80 p-4 sm:p-6 shadow-soft border border-sky-100 backdrop-blur-sm">
                <SafeImage
                  src={hp.heroImageUrl}
                  alt="PerfectZone RO Water Purifier"
                  className="w-full h-72 sm:h-96 object-cover rounded-2xl"
                />
              </div>

              {/* Floating Info Badge 1 */}
              <div className="hidden sm:flex items-center gap-3 absolute -left-6 top-10 bg-white px-4 py-3 rounded-2xl shadow-card border border-sky-100">
                <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-dark-text">99.9% Pure</p>
                  <p className="text-[11px] text-secondary-text">RO + UV + UF</p>
                </div>
              </div>

              {/* Floating Info Badge 2 */}
              <div className="hidden sm:flex items-center gap-3 absolute -right-4 bottom-10 bg-white px-4 py-3 rounded-2xl shadow-card border border-sky-100">
                <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-dark-text">Mineral Boost</p>
                  <p className="text-[11px] text-secondary-text">Balanced pH 7.4</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <WaterWaveBottom fill="#ffffff" className="mt-8" />
    </section>
  );
}
