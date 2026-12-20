import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Database,
  Package,
  Users,
  Wrench,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import {
  subscribeToCategories,
  subscribeToProducts,
} from '../services/productService';
import { subscribeToEnquiries } from '../services/enquiryService';
import {
  seedDemoData,
  subscribeToBlogs,
  subscribeToServices,
} from '../services/cmsService';
import { formatCurrency, formatDate } from '../utils/validators';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [services, setServices] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState('');

  useEffect(() => {
    const u1 = subscribeToProducts(setProducts);
    const u2 = subscribeToCategories(setCategories);
    const u3 = subscribeToEnquiries(setEnquiries);
    const u4 = subscribeToServices(setServices);
    const u5 = subscribeToBlogs(setBlogs);
    return () => {
      u1();
      u2();
      u3();
      u4();
      u5();
    };
  }, []);

  const activeProducts = products.filter((p) => p.isActive).length;
  const pendingEnquiries = enquiries.filter(
    (e) => e.status === 'New' || e.status === 'In Progress'
  ).length;
  const publishedBlogs = blogs.filter((b) => b.isPublished).length;

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMsg('');
    try {
      await seedDemoData();
      setSeedMsg('Demo categories, RO purifiers, services, testimonial, and blog seeded!');
    } catch (err) {
      setSeedMsg(err.message || 'Seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-text">
            Dashboard Overview
          </h1>
          <p className="text-xs sm:text-sm text-secondary-text">
            Real-time metrics synced with your PerfectZone public website
          </p>
        </div>

        {products.length === 0 && (
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-xs font-semibold transition-colors disabled:opacity-60"
          >
            <Database className="w-4 h-4" />
            <span>{seeding ? 'Seeding...' : 'Seed Demo Data'}</span>
          </button>
        )}
      </div>

      {seedMsg && (
        <div className="p-3.5 rounded-xl bg-primary-light border border-sky-200 text-primary-deep text-xs font-medium">
          {seedMsg}
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Products"
          value={products.length}
          subtitle={`${activeProducts} active on website`}
          icon={Package}
        />
        <StatCard
          title="Active Products"
          value={activeProducts}
          subtitle={`${categories.length} categories`}
          icon={CheckCircle2}
          accent="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Total Enquiries"
          value={enquiries.length}
          subtitle={`${pendingEnquiries} pending follow-up`}
          icon={Users}
          accent="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Pending Enquiries"
          value={pendingEnquiries}
          subtitle="New or In Progress"
          icon={Users}
          accent="bg-rose-50 text-rose-600"
        />
        <StatCard
          title="Total Services"
          value={services.length}
          subtitle="Manageable service offerings"
          icon={Wrench}
        />
        <StatCard
          title="Published Blogs"
          value={publishedBlogs}
          subtitle={`${blogs.length} total articles`}
          icon={BookOpen}
        />
      </div>

      {/* Recent Enquiries & Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-dark-text">
              Recent Enquiries
            </h2>
            <Link
              to="/enquiries"
              className="text-xs font-semibold text-primary hover:underline"
            >
              View All
            </Link>
          </div>
          {enquiries.length === 0 ? (
            <p className="text-sm text-secondary-text py-6 text-center">
              No enquiries yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {enquiries.slice(0, 5).map((enq) => (
                <div key={enq.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-dark-text truncate">
                      {enq.name}
                    </p>
                    <p className="text-xs text-secondary-text truncate">
                      {enq.enquiryType} • {enq.phone}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-light text-primary">
                      {enq.status}
                    </span>
                    <p className="text-[11px] text-secondary-text mt-0.5">
                      {formatDate(enq.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-dark-text">
              Recently Added Products
            </h2>
            <Link
              to="/products"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Manage Products
            </Link>
          </div>
          {products.length === 0 ? (
            <p className="text-sm text-secondary-text py-6 text-center">
              No products added yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {products.slice(0, 5).map((prod) => (
                <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-dark-text truncate">
                        {prod.name}
                      </p>
                      <p className="text-xs text-secondary-text">
                        {formatCurrency(prod.discountPrice || prod.price)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                      prod.isActive
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {prod.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
