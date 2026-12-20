import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Droplets,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { getProductBySlug } from '../services/productService';
import { formatCurrency } from '../utils/formatters';
import { SafeImage } from '../components/WaterAnimation';

export default function ProductDetails() {
  const { slug } = useParams();
  const { products, categories, settings, openEnquiryModal } = useSite();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    let active = true;
    const fromContext = products.find((p) => p.slug === slug);
    if (fromContext) {
      setProduct(fromContext);
      setActiveImage(fromContext.imageUrl || '');
      setLoading(false);
      return;
    }

    setLoading(true);
    getProductBySlug(slug)
      .then((res) => {
        if (!active) return;
        setProduct(res);
        setActiveImage(res?.imageUrl || '');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, products]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="h-96 rounded-3xl bg-slate-100 animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <Droplets className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-dark-text mb-2">
          Product Not Found
        </h1>
        <p className="text-sm text-secondary-text mb-6">
          This water purifier may have been removed or is currently unavailable.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full water-gradient text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
      </div>
    );
  }

  const categoryName =
    categories.find((c) => c.id === product.categoryId)?.name || 'RO Purifier';
  const gallery = [
    product.imageUrl,
    ...(Array.isArray(product.galleryImages) ? product.galleryImages : []),
  ].filter(Boolean);

  const hasDiscount =
    typeof product.discountPrice === 'number' &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;

  const specEntries = product.specifications
    ? Object.entries(product.specifications)
    : [];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text hover:text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Products</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-primary-light/40 border border-sky-100 p-6 flex items-center justify-center h-96 overflow-hidden">
              <SafeImage
                src={activeImage || product.imageUrl}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-2">
                {gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-2xl border-2 p-1.5 bg-white shrink-0 transition-all ${
                      activeImage === img
                        ? 'border-primary shadow-sm'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:col-span-6">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-light text-primary text-xs font-bold uppercase tracking-wider mb-3">
              {categoryName}
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-dark-text mb-3">
              {product.name}
            </h1>

            <p className="text-secondary-text leading-relaxed mb-6">
              {product.shortDescription}
            </p>

            {typeof product.price === 'number' && product.price > 0 && (
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-extrabold text-primary">
                  {formatCurrency(
                    hasDiscount ? product.discountPrice : product.price
                  )}
                </span>
                {hasDiscount && (
                  <span className="text-lg line-through text-secondary-text">
                    {formatCurrency(product.price)}
                  </span>
                )}
              </div>
            )}

            {product.warranty && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold mb-6">
                <ShieldCheck className="w-4 h-4" />
                <span>Warranty: {product.warranty}</span>
              </div>
            )}

            {Array.isArray(product.features) && product.features.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-bold uppercase tracking-wider text-dark-text mb-3">
                  Key Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-dark-text"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    enquiryType: 'Product Enquiry',
                    productId: product.id,
                    productName: product.name,
                  })
                }
                className="px-8 py-3.5 rounded-full water-gradient text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-all"
              >
                Enquire Now
              </button>

              <a
                href={`tel:${(settings?.contact?.phone || '+919876543210').replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-primary/25 text-primary text-sm font-semibold hover:border-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Specialist</span>
              </a>
            </div>

            {product.description && (
              <div className="pt-6 border-t border-slate-100">
                <h2 className="text-base font-bold text-dark-text mb-2">
                  Product Description
                </h2>
                <p className="text-sm text-secondary-text leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {specEntries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-100">
                <h2 className="text-base font-bold text-dark-text mb-3">
                  Technical Specifications
                </h2>
                <div className="rounded-2xl border border-slate-200 overflow-hidden">
                  {specEntries.map(([k, v], i) => (
                    <div
                      key={k}
                      className={`grid grid-cols-2 px-4 py-3 text-sm ${
                        i % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                      }`}
                    >
                      <span className="font-semibold text-dark-text">{k}</span>
                      <span className="text-secondary-text">{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
