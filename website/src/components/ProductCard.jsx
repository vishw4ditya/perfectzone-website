import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { formatCurrency } from '../utils/formatters';
import { SafeImage } from './WaterAnimation';

export default function ProductCard({ product, categoryName = '', highlighted = false }) {
  const { openEnquiryModal } = useSite();

  const hasDiscount =
    typeof product.discountPrice === 'number' &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 ${
        highlighted
          ? 'water-gradient text-white shadow-glow'
          : 'bg-white border border-sky-100 shadow-card hover:shadow-soft text-dark-text'
      }`}
    >
      <div>
        <Link
          to={`/products/${product.slug}`}
          className={`block relative p-5 ${
            highlighted ? 'bg-white/10' : 'bg-primary-light/40'
          }`}
        >
          {product.isFeatured && (
            <span
              className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                highlighted
                  ? 'bg-white text-primary'
                  : 'bg-primary text-white'
              }`}
            >
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          )}
          <div className="h-48 w-full flex items-center justify-center overflow-hidden rounded-2xl bg-white">
            <SafeImage
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-contain p-2 transition-transform duration-300 hover:scale-105"
            />
          </div>
        </Link>

        <div className="p-5">
          {categoryName && (
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider ${
                highlighted ? 'text-primary-light' : 'text-primary'
              }`}
            >
              {categoryName}
            </span>
          )}

          <Link to={`/products/${product.slug}`}>
            <h3
              className={`text-base font-bold mt-1 line-clamp-1 ${
                highlighted ? 'text-white' : 'text-dark-text hover:text-primary'
              }`}
            >
              {product.name}
            </h3>
          </Link>

          <p
            className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${
              highlighted ? 'text-sky-100' : 'text-secondary-text'
            }`}
          >
            {product.shortDescription}
          </p>

          {typeof product.price === 'number' && product.price > 0 && (
            <div className="mt-4 flex items-baseline gap-2">
              <span
                className={`text-lg font-extrabold ${
                  highlighted ? 'text-white' : 'text-dark-text'
                }`}
              >
                {formatCurrency(hasDiscount ? product.discountPrice : product.price)}
              </span>
              {hasDiscount && (
                <span
                  className={`text-xs line-through ${
                    highlighted ? 'text-sky-200' : 'text-secondary-text'
                  }`}
                >
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-1 flex items-center gap-2">
        <Link
          to={`/products/${product.slug}`}
          className={`flex-1 inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-full text-xs font-semibold transition-colors ${
            highlighted
              ? 'bg-white text-primary hover:bg-primary-light'
              : 'bg-primary-light text-primary hover:bg-primary hover:text-white'
          }`}
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <button
          type="button"
          onClick={() =>
            openEnquiryModal({
              enquiryType: 'Product Enquiry',
              productId: product.id,
              productName: product.name,
            })
          }
          className={`py-2.5 px-3.5 rounded-full text-xs font-semibold transition-colors ${
            highlighted
              ? 'bg-primary-deep text-white hover:bg-slate-900'
              : 'water-gradient text-white hover:opacity-90'
          }`}
        >
          Enquire
        </button>
      </div>
    </motion.div>
  );
}
