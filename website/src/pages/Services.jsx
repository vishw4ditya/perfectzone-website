import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SafeImage } from '../components/WaterAnimation';

export default function Services() {
  const { services, openEnquiryModal } = useSite();

  return (
    <div className="bg-white min-h-screen">
      <section className="water-soft-gradient py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Expert Care
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark-text mt-2 mb-4">
            RO Water Purifier Services
          </h1>
          <p className="text-secondary-text max-w-2xl mx-auto text-sm sm:text-base">
            Fast, certified doorstep installation, repair, filter replacement,
            and annual maintenance contracts.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {services.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-primary-light/40 border border-sky-100">
            <Wrench className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-bold text-dark-text mb-1">
              Services Coming Soon
            </h3>
            <p className="text-sm text-secondary-text mb-6">
              You can still request any RO installation, repair, or AMC service below.
            </p>
            <button
              type="button"
              onClick={() => openEnquiryModal({ enquiryType: 'Service Request' })}
              className="px-7 py-3 rounded-full water-gradient text-white text-sm font-semibold shadow-glow"
            >
              Book a Service
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl border border-sky-100 shadow-card hover:shadow-soft overflow-hidden flex flex-col justify-between transition-all"
              >
                <div>
                  {service.imageUrl ? (
                    <div className="h-52 overflow-hidden bg-primary-light/40">
                      <SafeImage
                        src={service.imageUrl}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-28 bg-primary-light/50 flex items-center px-6">
                      <div className="w-12 h-12 rounded-2xl water-gradient text-white flex items-center justify-center">
                        <Wrench className="w-6 h-6" />
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-dark-text mb-2">
                      {service.title}
                    </h2>
                    <p className="text-sm text-secondary-text leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Genuine Parts &amp; Certified Technicians</span>
                    </div>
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
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-all"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
