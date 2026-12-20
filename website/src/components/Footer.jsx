import { Link } from 'react-router-dom';
import {
  Droplets,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings, services } = useSite();
  const companyName = settings?.general?.companyName || 'PerfectZone';
  const footerDesc = settings?.general?.footerDescription;
  const phone = settings?.contact?.phone || '+91 98765 43210';
  const email = settings?.contact?.email || 'care@perfectzone.in';
  const address = settings?.contact?.address || '';
  const social = settings?.contact?.socialLinks || {};

  const serviceLinks =
    services.length > 0
      ? services.slice(0, 6).map((s) => s.title)
      : [
          'Water Purifier Installation',
          'Water Purifier Repair',
          'RO Maintenance',
          'Filter Replacement',
          'Water Quality Testing',
          'Annual Maintenance Contract',
        ];

  return (
    <footer className="bg-footer-bg text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl water-gradient flex items-center justify-center text-white">
                <Droplets className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white">
                {companyName}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              {footerDesc}
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: social.facebook, icon: Facebook, label: 'Facebook' },
                { href: social.instagram, icon: Instagram, label: 'Instagram' },
                { href: social.twitter, icon: Twitter, label: 'Twitter' },
                { href: social.linkedin, icon: Linkedin, label: 'LinkedIn' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href || '#'}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="w-9 h-9 rounded-full bg-slate-800/90 hover:bg-primary text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <item.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/products', label: 'RO Products' },
                { to: '/services', label: 'Our Services' },
                { to: '/blog', label: 'Water Resource Blog' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 hover:text-water-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm">
              {serviceLinks.map((title) => (
                <li key={title}>
                  <Link
                    to="/services"
                    className="text-slate-400 hover:text-water-cyan transition-colors"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Contact Info
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span className="text-slate-400">{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <p>Pure Water • Healthy Families • Trusted Service</p>
        </div>
      </div>
    </footer>
  );
}
