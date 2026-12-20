import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Droplets, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useSite } from '../context/SiteContext';

export default function Products() {
  const { products, categories, loading } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.name])),
    [categories]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        selectedCategory === 'all' || p.categoryId === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, search]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next);
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="water-soft-gradient py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Our Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark-text mt-2 mb-4">
            RO Water Purifiers &amp; Systems
          </h1>
          <p className="text-secondary-text max-w-2xl mx-auto text-sm sm:text-base">
            Explore domestic, commercial, and industrial purification systems
            synced live with our catalog.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'water-gradient text-white shadow-glow'
                  : 'bg-primary-light/60 text-dark-text hover:bg-primary-light'
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === cat.id
                    ? 'water-gradient text-white shadow-glow'
                    : 'bg-primary-light/60 text-dark-text hover:bg-primary-light'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search purifiers..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 rounded-3xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-primary-light/40 border border-sky-100">
            <Droplets className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-bold text-dark-text mb-1">
              No Products Found
            </h3>
            <p className="text-sm text-secondary-text">
              Try clearing your filters or add active products from the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={categoryMap[product.categoryId] || ''}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
