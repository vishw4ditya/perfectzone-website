import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Droplets,
  Menu,
  Phone,
  Search,
  X,
  Mail,
  MapPin,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const { settings } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const companyName = settings?.general?.companyName || 'PerfectZone';
  const logoUrl = settings?.general?.logoUrl;
  const phone = settings?.contact?.phone || '+91 98765 43210';
  const email = settings?.contact?.email || 'care@perfectzone.in';

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Bar */}
      <div className="bg-primary text-white text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 hover:text-primary-light transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{phone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-1.5 hover:text-primary-light transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{email}</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-primary-light">
            <MapPin className="w-3.5 h-3.5" />
            <span>Pure Drinking Water Solutions • Free In-Home Water Testing</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className="glass-panel border-b border-sky-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={companyName}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl water-gradient flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
                <Droplets className="w-6 h-6" />
              </div>
            )}
            <div>
              <span className="text-xl font-bold tracking-tight text-dark-text">
                Perfect<span className="text-primary">Zone</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-widest text-secondary-text -mt-1">
                RO Water Purifiers
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-dark-text hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-primary rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="p-2.5 rounded-full text-dark-text hover:bg-primary-light hover:text-primary transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg text-dark-text hover:bg-primary-light"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Drawer */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-sky-100 bg-white"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3"
              >
                <Search className="w-5 h-5 text-secondary-text shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search RO purifiers, UV systems, water softeners..."
                  className="w-full py-1.5 text-sm text-dark-text focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary-deep transition-colors"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-sky-100"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary-light text-primary font-semibold'
                          : 'text-dark-text hover:bg-slate-50'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-full water-gradient text-white text-sm font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {phone}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
