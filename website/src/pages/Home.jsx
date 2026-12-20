import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Factory,
  Filter,
  GlassWater,
  Home as HomeIcon,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Users,
  Wrench,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import TestimonialCard from '../components/TestimonialCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { SafeImage, WaterWaveTop } from '../components/WaterAnimation';
import { useSite } from '../context/SiteContext';
import { submitEnquiry } from '../services/contentService';
import { formatDate } from '../utils/formatters';

const FILTRATION_STEPS = [
  { step: '01', title: 'Sediment Filtration', desc: 'Removes dust, rust, and suspended particles.' },
  { step: '02', title: 'Carbon Filtration', desc: 'Eliminates chlorine, odor, and organic impurities.' },
  { step: '03', title: 'RO Membrane', desc: 'Filters dissolved salts, heavy metals, and TDS.' },
  { step: '04', title: 'UV Purification', desc: 'Deactivates 99.99% of bacteria and viruses.' },
  { step: '05', title: 'Mineral Enhancement', desc: 'Restores essential calcium & magnesium balance.' },
];

const WHY_CHOOSE = [
  {
    icon: Sparkles,
    title: 'Advanced Filtration Technology',
    desc: 'Multi-stage RO + UV + UF + TDS Control engineered for Indian water conditions.',
  },
  {
    icon: Droplets,
    title: 'Better Water Quality',
    desc: 'Balanced pH and natural mineral retention for crisp, healthy drinking water.',
  },
  {
    icon: HomeIcon,
    title: 'Professional Installation',
    desc: 'Same-day certified technician setup with zero mess and full TDS calibration.',
  },
  {
    icon: ShieldCheck,
    title: 'Affordable Maintenance',
    desc: 'Transparent AMC plans and genuine spare cartridges with timely reminders.',
  },
  {
    icon: Wrench,
    title: 'Expert Technicians',
    desc: 'Trained water quality specialists equipped for rapid doorstep service.',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction',
    desc: 'Trusted by thousands of families with responsive post-sales care.',
  },
];

const HOME_SOLUTIONS = [
  {
    icon: HomeIcon,
    title: 'Home Water Purification',
    desc: 'Compact wall-mounted and under-sink RO + UV purifiers tailored for apartments and villas.',
  },
  {
    icon: GlassWater,
    title: 'Drinking Water Systems',
    desc: 'Alkaline and copper-enriched purification systems for mineral-balanced daily hydration.',
  },
  {
    icon: Factory,
    title: 'Industrial Water Solutions',
    desc: 'High-capacity commercial & industrial RO plants from 50 LPH to 5000+ LPH.',
  },
];

export default function Home() {
  const {
    settings,
    products,
    categories,
    services,
    testimonials,
    blogs,
    loading,
    openEnquiryModal,
  } = useSite();

  const [testForm, setTestForm] = useState({ name: '', phone: '', location: '' });
  const [testStatus, setTestStatus] = useState({ loading: false, error: '', success: false });

  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState({
    loading: false,
    error: '',
    success: false,
  });

  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const phone = settings?.contact?.phone || '+91 98765 43210';
  const email = settings?.contact?.email || 'care@perfectzone.in';
  const address = settings?.contact?.address || '';
  const whatsapp = settings?.contact?.whatsappNumber || '919876543210';
  const stats = settings?.homepage?.stats || {};

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  const featuredProducts = (() => {
    const featured = products.filter((p) => p.isFeatured);
    return (featured.length > 0 ? featured : products).slice(0, 4);
  })();

  const handleWaterTestSubmit = async (e) => {
    e.preventDefault();
    setTestStatus({ loading: true, error: '', success: false });
    try {
      await submitEnquiry({
        name: testForm.name,
        phone: testForm.phone,
        location: testForm.location,
        enquiryType: 'Free Water Test',
        message: 'Requested a Free In-Home Water TDS & Quality Test.',
      });
      setTestStatus({ loading: false, error: '', success: true });
      setTestForm({ name: '', phone: '', location: '' });
    } catch (err) {
      setTestStatus({
        loading: false,
        error: err.message || 'Failed to schedule water test.',
        success: false,
      });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus({ loading: true, error: '', success: false });
    try {
      await submitEnquiry({
        ...contactForm,
        enquiryType: 'Contact Form',
      });
      setContactStatus({ loading: false, error: '', success: true });
      setContactForm({ name: '', phone: '', email: '', message: '' });
    } catch (err) {
      setContactStatus({
        loading: false,
        error: err.message || 'Failed to send message.',
        success: false,
      });
    }
  };

  const activeTestimonial =
    testimonials.length > 0
      ? testimonials[testimonialIdx % testimonials.length]
      : null;

  return (
    <div>
      {/* B. Hero Section */}
      <HeroSection />

      {/* C. Water Purification Introduction */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Safe &amp; Pure Drinking Water
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-4 leading-tight">
                Have a Water Purification Issue? We Can Help!
              </h2>
              <p className="text-secondary-text leading-relaxed mb-6">
                High TDS, hard borewell water, chlorine odor, or microbial
                contamination can silently affect your family&apos;s health.
                PerfectZone diagnoses your exact water profile and delivers
                precision RO + UV + Mineral purification built to last.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/contact"
                  className="px-7 py-3 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-all"
                >
                  Contact Us
                </Link>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="w-11 h-11 rounded-full bg-primary-light text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="block text-[11px] text-secondary-text font-medium">
                      24/7 Helpline
                    </span>
                    <span className="text-base font-bold text-dark-text">
                      {phone}
                    </span>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-sky-100 space-y-6 relative">
                {[
                  {
                    title: 'Emergency RO Repair',
                    desc: 'Rapid doorstep technician visit for leaks, low flow, or TDS spikes.',
                  },
                  {
                    title: 'Filter & Membrane Change',
                    desc: 'Genuine sediment, carbon, and RO membrane cartridge replacements.',
                  },
                  {
                    title: 'Free TDS & Water Estimate',
                    desc: 'Complimentary water quality check and honest purifier recommendation.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center shrink-0">
                      <Droplets className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-dark-text">
                        {item.title}
                      </h3>
                      <p className="text-sm text-secondary-text mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. Water Purification Solution Section */}
      <section className="py-16 lg:py-20 bg-primary-light/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-soft bg-white p-4">
                <SafeImage
                  src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=80"
                  alt="Pure Crystal Clear Drinking Water"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />
                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-card flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl water-gradient text-white flex items-center justify-center font-bold text-sm">
                    pH
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark-text">
                      Balanced Alkaline Water
                    </p>
                    <p className="text-[11px] text-secondary-text">
                      Retains Essential Minerals
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Smart RO + UV + Mineral
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-4">
                Best Water Purification Solution.
              </h2>
              <p className="text-secondary-text leading-relaxed mb-6">
                Our next-generation purification architecture adapts to municipal,
                tanker, and borewell water up to 2000+ ppm TDS, delivering safe,
                sweet-tasting water at the touch of a tap.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  '7-Stage RO + UV + UF + Active Copper Mineralizer',
                  'Smart TDS Controller & Auto-Flush Membrane Care',
                  'Food-Grade Detachable Storage Tank with UV LED',
                  'Zero Water Wastage Recovery Technology Options',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm text-dark-text font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-all"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* E. Our Services */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-3">
              Our Water Purification Services
            </h2>
            <p className="text-secondary-text text-sm sm:text-base">
              Complete lifecycle care for your RO purifier — from precision
              installation to annual maintenance contracts.
            </p>
          </div>

          {services.length === 0 ? (
            <div className="text-center py-12 rounded-3xl bg-primary-light/40 border border-sky-100">
              <Wrench className="w-10 h-10 text-primary mx-auto mb-3" />
              <p className="text-sm text-secondary-text">
                Services added from the Admin Dashboard will appear here automatically.
              </p>
              <Link
                to="/services"
                className="inline-block mt-4 text-sm font-semibold text-primary hover:underline"
              >
                View Service Center &rarr;
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-3xl border border-sky-100 shadow-card hover:shadow-soft overflow-hidden flex flex-col justify-between transition-all group"
                >
                  <div>
                    {service.imageUrl ? (
                      <div className="h-44 overflow-hidden bg-primary-light/40">
                        <SafeImage
                          src={service.imageUrl}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="h-24 bg-primary-light/50 flex items-center px-6">
                        <div className="w-12 h-12 rounded-2xl water-gradient text-white flex items-center justify-center">
                          <Wrench className="w-6 h-6" />
                        </div>
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-dark-text mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-secondary-text leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          enquiryType: `Service: ${service.title}`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-deep"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* F. Why Choose PerfectZone? */}
      <section className="py-16 lg:py-20 bg-primary-light/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-3">
              Why Choose PerfectZone?
            </h2>
            <p className="text-secondary-text text-sm sm:text-base">
              Engineered for reliability, pure taste, and effortless maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl p-6 shadow-card border border-sky-100"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-dark-text mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Water Filtration Process */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              5-Stage Purification
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-3">
              Our Water Filtration Process
            </h2>
            <p className="text-secondary-text text-sm sm:text-base">
              Every drop passes through five precision-engineered purification stages.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-water-cyan via-primary to-primary-deep z-0" />
            {FILTRATION_STEPS.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="relative z-10 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full water-gradient text-white flex flex-col items-center justify-center shadow-glow border-4 border-white mb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider opacity-85">
                    Stage
                  </span>
                  <span className="text-lg font-extrabold">{st.step}</span>
                </div>
                <h3 className="text-sm font-bold text-dark-text mb-1.5">
                  {st.title}
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed max-w-[200px]">
                  {st.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* M. Company Statistics + H. Free Water Test CTA */}
      <section className="relative pt-14 pb-20 water-gradient text-white">
        <WaterWaveTop fill="#ffffff" className="absolute top-0 left-0 right-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-light">
              Our Impact
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              We Transform Ordinary Tap Water Into Clean
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {[
              { label: 'Happy Families', value: stats.happyFamilies ?? 25000, icon: Users },
              { label: 'Products Installed', value: stats.productsInstalled ?? 42000, icon: Filter },
              { label: 'Years of Experience', value: stats.yearsExperience ?? 12, icon: Award },
              { label: 'Service Locations', value: stats.serviceLocations ?? 85, icon: MapPin },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-center"
              >
                <div className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold">
                  <AnimatedCounter target={stat.value} />
                </div>
                <p className="text-xs sm:text-sm text-sky-100 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* H. Free Water Test Card */}
          <div className="bg-white text-dark-text rounded-3xl p-6 sm:p-10 shadow-2xl max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Complimentary Checkup
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mt-1 mb-2">
                  Schedule a Free In-Home Water Test
                </h3>
                <p className="text-sm text-secondary-text mb-6">
                  Know your tap water&apos;s exact TDS, hardness, and pH level
                  with a free doorstep water quality test by our specialist.
                </p>

                {testStatus.success ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>
                      Thank you! Your Free Water Test is scheduled. Our technician will call you shortly.
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleWaterTestSubmit} className="space-y-3">
                    {testStatus.error && (
                      <p className="text-xs text-red-600 font-medium">
                        {testStatus.error}
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={testForm.name}
                        onChange={(e) =>
                          setTestForm({ ...testForm, name: e.target.value })
                        }
                        className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={testForm.phone}
                        onChange={(e) =>
                          setTestForm({ ...testForm, phone: e.target.value })
                        }
                        className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Location / City"
                        value={testForm.location}
                        onChange={(e) =>
                          setTestForm({ ...testForm, location: e.target.value })
                        }
                        className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={testStatus.loading}
                      className="px-8 py-3 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 disabled:opacity-60 transition-all"
                    >
                      {testStatus.loading ? 'Booking...' : 'Book Now'}
                    </button>
                  </form>
                )}
              </div>

              <div className="lg:col-span-5 hidden lg:block">
                <SafeImage
                  src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=700&q=80"
                  alt="Water Quality Testing"
                  className="w-full h-56 object-cover rounded-2xl shadow-card"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. Featured Products (Dynamic from Firestore) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Best Sellers &amp; Featured
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-3">
              Featured RO Water Purifiers
            </h2>
            <p className="text-secondary-text text-sm sm:text-base">
              Live catalog synced directly from our product database.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-80 rounded-3xl bg-slate-100 animate-pulse"
                />
              ))}
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-12 rounded-3xl bg-primary-light/40 border border-sky-100">
              <Droplets className="w-10 h-10 text-primary mx-auto mb-3" />
              <p className="text-sm text-secondary-text">
                No active products found yet. Add products in the Admin Dashboard to display them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={categoryMap[product.categoryId] || ''}
                  highlighted={idx === 1}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-all"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* J. Home Water Solutions */}
      <section className="py-16 lg:py-20 bg-primary-light/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Tailored Systems
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2">
              Home Water Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOME_SOLUTIONS.map((sol) => (
              <div
                key={sol.title}
                className="bg-white rounded-3xl p-8 text-center shadow-card border border-sky-100 hover:shadow-soft transition-shadow"
              >
                <div className="w-20 h-20 rounded-full water-gradient text-white flex items-center justify-center mx-auto mb-5 shadow-glow">
                  <sol.icon className="w-9 h-9" />
                </div>
                <h3 className="text-lg font-bold text-dark-text mb-2">
                  {sol.title}
                </h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {sol.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K. Water Resource / Blog Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                News &amp; Guides
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-1">
                Water Resource Center
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {blogs.length === 0 ? (
            <div className="text-center py-10 rounded-3xl bg-slate-50 border border-slate-100 text-sm text-secondary-text">
              Published articles from the Admin Dashboard will appear here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.slice(0, 3).map((blog) => (
                <article
                  key={blog.id}
                  className="bg-white rounded-3xl border border-sky-100 shadow-card overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-48 overflow-hidden bg-primary-light/40">
                      <SafeImage
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary-light text-primary text-[11px] font-semibold mb-3">
                        {formatDate(blog.createdAt) || 'Water Guide'}
                      </span>
                      <h3 className="text-base font-bold text-dark-text mb-2 line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-secondary-text line-clamp-2">
                        {blog.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      to={`/blog?post=${blog.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* L. Customer Testimonials */}
      <section className="py-16 lg:py-20 bg-footer-bg text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-water-cyan">
                Customer Stories
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
                Trusted by Thousands of Families
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Hear directly from homeowners and businesses who switched to
                PerfectZone for healthier, mineral-balanced drinking water.
              </p>

              {testimonials.length > 1 && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) =>
                        prev === 0 ? testimonials.length - 1 : prev - 1
                      )
                    }
                    className="w-11 h-11 rounded-full border border-slate-700 hover:border-primary hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev + 1) % testimonials.length)
                    }
                    className="w-11 h-11 rounded-full border border-slate-700 hover:border-primary hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {activeTestimonial ? (
                <TestimonialCard testimonial={activeTestimonial} />
              ) : (
                <div className="rounded-3xl bg-white/5 border border-white/10 p-8 text-center text-slate-300 text-sm">
                  Published customer testimonials will appear here.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* N. Contact Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mt-2 mb-3">
                Have a Water Purification Issue? We Can Help!
              </h2>
              <p className="text-secondary-text text-sm sm:text-base mb-6">
                Send us a message for new installations, AMC plans, or bulk
                commercial enquiries.
              </p>

              {contactStatus.success ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
                  Message sent successfully! Our team will reach out shortly.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactStatus.error && (
                    <p className="text-xs text-red-600 font-medium">
                      {contactStatus.error}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number *"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, phone: e.target.value })
                      }
                      className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we help you?"
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                  <button
                    type="submit"
                    disabled={contactStatus.loading}
                    className="px-8 py-3.5 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 disabled:opacity-60 transition-all"
                  >
                    {contactStatus.loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-primary-light/50 rounded-3xl p-8 border border-sky-100 space-y-5">
                <h3 className="text-xl font-bold text-dark-text">
                  Direct Contact Details
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-secondary-text">{address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="font-semibold text-dark-text hover:text-primary"
                    >
                      {phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary shrink-0" />
                    <a
                      href={`mailto:${email}`}
                      className="font-semibold text-dark-text hover:text-primary"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                    'Hi PerfectZone, I would like to enquire about RO Water Purifiers.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
