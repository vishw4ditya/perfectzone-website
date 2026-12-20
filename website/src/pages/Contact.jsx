import { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { submitEnquiry } from '../services/contentService';

export default function Contact() {
  const { settings } = useSite();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    enquiryType: 'General Enquiry',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, error: '', success: false });

  const phone = settings?.contact?.phone || '+91 98765 43210';
  const email = settings?.contact?.email || 'care@perfectzone.in';
  const address = settings?.contact?.address || '';
  const whatsapp = settings?.contact?.whatsappNumber || '919876543210';
  const mapUrl = settings?.contact?.mapEmbedUrl || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: false });
    try {
      await submitEnquiry(form);
      setStatus({ loading: false, error: '', success: true });
      setForm({
        name: '',
        phone: '',
        email: '',
        location: '',
        enquiryType: 'General Enquiry',
        message: '',
      });
    } catch (err) {
      setStatus({
        loading: false,
        error: err.message || 'Failed to submit enquiry.',
        success: false,
      });
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="water-soft-gradient py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Contact PerfectZone
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark-text mt-2 mb-4">
            We&apos;re Here to Help
          </h1>
          <p className="text-secondary-text max-w-2xl mx-auto text-sm sm:text-base">
            Reach out for product recommendations, free in-home water tests, or
            RO service support.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-sky-100">
            <h2 className="text-2xl font-bold text-dark-text mb-6">
              Send Us an Enquiry
            </h2>

            {status.success ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <div>
                  <p className="font-bold">Thank you for contacting PerfectZone!</p>
                  <p className="text-sm">Our team will get back to you shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status.error && (
                  <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-medium">
                    {status.error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    placeholder="City / Location"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <select
                  value={form.enquiryType}
                  onChange={(e) =>
                    setForm({ ...form, enquiryType: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary bg-white"
                >
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Free Water Test">Free Water Test</option>
                  <option value="Product Enquiry">New RO Purifier Purchase</option>
                  <option value="Service & AMC">Service / Repair / AMC</option>
                  <option value="Commercial RO">Commercial / Industrial RO</option>
                </select>

                <textarea
                  rows={4}
                  required
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary resize-none"
                />

                <button
                  type="submit"
                  disabled={status.loading}
                  className="px-8 py-3.5 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 disabled:opacity-60 transition-all"
                >
                  {status.loading ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-primary-light/50 rounded-3xl p-8 border border-sky-100 space-y-5">
              <h3 className="text-xl font-bold text-dark-text">
                Reach Us Directly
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
                  'Hello PerfectZone, I need information about your RO Water Purifiers.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {mapUrl && (
              <div className="rounded-3xl overflow-hidden border border-sky-100 shadow-card h-64">
                <iframe
                  title="PerfectZone Location"
                  src={mapUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
