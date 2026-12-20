import { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import ImageUrlInput from '../components/ImageUrlInput';
import { saveSettingsDoc, subscribeToSettings } from '../services/cmsService';

export default function WebsiteSettings() {
  const [general, setGeneral] = useState({
    companyName: 'PerfectZone',
    logoUrl: '',
    faviconUrl: '',
    footerDescription: '',
  });

  const [homepage, setHomepage] = useState({
    heroHeading: 'Professionally Treated Water, All Over Your Home.',
    heroDescription: '',
    heroImageUrl: '',
    primaryCtaText: 'Explore Products',
    secondaryCtaText: 'Book Free Water Test',
    stats: {
      happyFamilies: 25000,
      productsInstalled: 42000,
      yearsExperience: 12,
      serviceLocations: 85,
    },
  });

  const [contact, setContact] = useState({
    phone: '+91 98765 43210',
    whatsappNumber: '919876543210',
    email: 'care@perfectzone.in',
    address: '',
    mapEmbedUrl: '',
    socialLinks: {
      facebook: '',
      instagram: '',
      twitter: '',
      linkedin: '',
    },
  });

  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    return subscribeToSettings((data) => {
      if (data.general) setGeneral((p) => ({ ...p, ...data.general }));
      if (data.homepage) {
        setHomepage((p) => ({
          ...p,
          ...data.homepage,
          stats: { ...p.stats, ...(data.homepage.stats || {}) },
        }));
      }
      if (data.contact) {
        setContact((p) => ({
          ...p,
          ...data.contact,
          socialLinks: {
            ...p.socialLinks,
            ...(data.contact.socialLinks || {}),
          },
        }));
      }
    });
  }, []);

  const handleSaveAll = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await Promise.all([
        saveSettingsDoc('general', general),
        saveSettingsDoc('homepage', {
          ...homepage,
          stats: {
            happyFamilies: Number(homepage.stats.happyFamilies) || 0,
            productsInstalled: Number(homepage.stats.productsInstalled) || 0,
            yearsExperience: Number(homepage.stats.yearsExperience) || 0,
            serviceLocations: Number(homepage.stats.serviceLocations) || 0,
          },
        }),
        saveSettingsDoc('contact', contact),
      ]);
      setSavedMsg('Website settings saved and synced live!');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSaveAll} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-text">
            Website Settings
          </h1>
          <p className="text-xs text-secondary-text">
            Update branding, hero content, statistics, and contact details without editing code
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save All Settings'}</span>
        </button>
      </div>

      {savedMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* General */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-bold text-dark-text">
          Brand &amp; General Settings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={general.companyName}
              onChange={(e) =>
                setGeneral({ ...general, companyName: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Favicon URL
            </label>
            <input
              type="url"
              value={general.faviconUrl}
              onChange={(e) =>
                setGeneral({ ...general, faviconUrl: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <ImageUrlInput
          label="Logo Image URL (Leave blank for default PerfectZone icon)"
          value={general.logoUrl}
          onChange={(val) => setGeneral({ ...general, logoUrl: val })}
        />

        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Footer About Description
          </label>
          <textarea
            rows={2}
            value={general.footerDescription}
            onChange={(e) =>
              setGeneral({ ...general, footerDescription: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Homepage Hero & Stats */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-bold text-dark-text">
          Homepage Hero &amp; Company Statistics
        </h2>
        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Hero Heading
          </label>
          <input
            type="text"
            value={homepage.heroHeading}
            onChange={(e) =>
              setHomepage({ ...homepage, heroHeading: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Hero Description
          </label>
          <textarea
            rows={2}
            value={homepage.heroDescription}
            onChange={(e) =>
              setHomepage({ ...homepage, heroDescription: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <ImageUrlInput
          label="Hero Product Image URL"
          value={homepage.heroImageUrl}
          onChange={(val) => setHomepage({ ...homepage, heroImageUrl: val })}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Primary CTA Text
            </label>
            <input
              type="text"
              value={homepage.primaryCtaText}
              onChange={(e) =>
                setHomepage({ ...homepage, primaryCtaText: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Secondary CTA Text
            </label>
            <input
              type="text"
              value={homepage.secondaryCtaText}
              onChange={(e) =>
                setHomepage({ ...homepage, secondaryCtaText: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {[
            { key: 'happyFamilies', label: 'Happy Families' },
            { key: 'productsInstalled', label: 'Products Installed' },
            { key: 'yearsExperience', label: 'Years Experience' },
            { key: 'serviceLocations', label: 'Service Locations' },
          ].map((st) => (
            <div key={st.key}>
              <label className="block text-xs font-semibold text-dark-text mb-1">
                {st.label}
              </label>
              <input
                type="number"
                min="0"
                value={homepage.stats[st.key]}
                onChange={(e) =>
                  setHomepage({
                    ...homepage,
                    stats: { ...homepage.stats, [st.key]: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Social */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-bold text-dark-text">
          Contact &amp; Social Media
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Contact Phone
            </label>
            <input
              type="text"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              WhatsApp Number (with country code)
            </label>
            <input
              type="text"
              value={contact.whatsappNumber}
              onChange={(e) =>
                setContact({ ...contact, whatsappNumber: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Business Address
          </label>
          <input
            type="text"
            value={contact.address}
            onChange={(e) => setContact({ ...contact, address: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-dark-text mb-1">
            Google Maps Embed URL
          </label>
          <input
            type="url"
            value={contact.mapEmbedUrl}
            onChange={(e) =>
              setContact({ ...contact, mapEmbedUrl: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {['facebook', 'instagram', 'twitter', 'linkedin'].map((net) => (
            <div key={net}>
              <label className="block text-xs font-semibold text-dark-text mb-1 capitalize">
                {net} URL
              </label>
              <input
                type="url"
                value={contact.socialLinks[net] || ''}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    socialLinks: {
                      ...contact.socialLinks,
                      [net]: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-primary"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
