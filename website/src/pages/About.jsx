import { motion } from 'framer-motion';
import { Award, CheckCircle2, Droplets, ShieldCheck, Users } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import AnimatedCounter from '../components/AnimatedCounter';
import { SafeImage } from '../components/WaterAnimation';

export default function About() {
  const { settings } = useSite();
  const stats = settings?.homepage?.stats || {};

  return (
    <div>
      {/* Header */}
      <section className="water-soft-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            About PerfectZone
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark-text mt-2 mb-4">
            Dedicated to Pure, Healthy Water
          </h1>
          <p className="text-secondary-text max-w-2xl mx-auto">
            {settings?.general?.footerDescription}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <SafeImage
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80"
              alt="PerfectZone Water Engineering"
              className="w-full h-80 sm:h-96 object-cover rounded-3xl shadow-soft"
            />
          </motion.div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl font-bold text-dark-text">
              Engineering Trust in Every Drop
            </h2>
            <p className="text-secondary-text leading-relaxed">
              PerfectZone started with a clear mission: make laboratory-grade RO
              + UV + Mineral water purification accessible, reliable, and
              affordable for every household and commercial facility.
            </p>
            <div className="space-y-3 pt-2">
              {[
                '100% food-grade components and certified RO membranes',
                'Custom filtration calibrated to local borewell or municipal TDS',
                'Dedicated after-sales service network with genuine spares',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3 text-sm font-medium text-dark-text">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 water-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Happy Families', val: stats.happyFamilies ?? 25000, icon: Users },
            { label: 'Purifiers Installed', val: stats.productsInstalled ?? 42000, icon: Droplets },
            { label: 'Years Experience', val: stats.yearsExperience ?? 12, icon: Award },
            { label: 'Service Locations', val: stats.serviceLocations ?? 85, icon: ShieldCheck },
          ].map((s) => (
            <div key={s.label} className="p-6 rounded-3xl bg-white/10 border border-white/20">
              <s.icon className="w-7 h-7 mx-auto mb-2" />
              <div className="text-3xl font-extrabold">
                <AnimatedCounter target={s.val} />
              </div>
              <p className="text-xs sm:text-sm text-sky-100 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
