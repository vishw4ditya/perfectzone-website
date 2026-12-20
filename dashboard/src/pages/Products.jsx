import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Plus, Search, Star, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import {
  deleteProduct,
  subscribeToCategories,
  subscribeToProducts,
  updateProduct,
} from '../services/productService';
import { FALLBACK_IMAGE, formatCurrency } from '../utils/validators';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    const u1 = subscribeToProducts(setProducts);
    const u2 = subscribeToCategories(setCategories);
    return () => {
      u1();
      u2();
    };
  }, []);

  const catMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.name])),
    [categories]
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = catFilter === 'all' || p.categoryId === catFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [products, catFilter, search]);

  const toggleActive = async (prod) => {
    await updateProduct(prod.id, {
      ...prod,
      isActive: !prod.isActive,
    });
  };

  const toggleFeatured = async (prod) => {
    await updateProduct(prod.id, {
      ...prod,
      isFeatured: !prod.isFeatured,
    });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteProduct(deleteTarget.id);
    setDeleteTarget(null);
  };

  const columns = [
    {
      key: 'name',
      label: 'Product',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.imageUrl || FALLBACK_IMAGE}
            alt={row.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-11 h-11 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
          />
          <div>
            <p className="font-semibold text-dark-text">{row.name}</p>
            <p className="text-xs text-secondary-text">
              {catMap[row.categoryId] || 'Uncategorized'} • Order #{row.displayOrder ?? 1}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      render: (row) => (
        <div>
          <span className="font-bold text-dark-text">
            {formatCurrency(row.discountPrice || row.price)}
          </span>
          {row.discountPrice > 0 && row.discountPrice < row.price && (
            <span className="block text-xs line-through text-secondary-text">
              {formatCurrency(row.price)}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <button
          type="button"
          onClick={() => toggleActive(row)}
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.isActive
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {row.isActive ? 'Active' : 'Inactive'}
        </button>
      ),
    },
    {
      key: 'featured',
      label: 'Featured',
      render: (row) => (
        <button
          type="button"
          onClick={() => toggleFeatured(row)}
          title="Toggle Featured"
          className={`p-1.5 rounded-lg ${
            row.isFeatured
              ? 'bg-amber-50 text-amber-500'
              : 'text-slate-300 hover:text-slate-500'
          }`}
        >
          <Star className={`w-4 h-4 ${row.isFeatured ? 'fill-current' : ''}`} />
        </button>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/products/edit/${row.id}`}
            className="p-2 rounded-lg text-primary hover:bg-primary-light transition-colors"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-text">Products</h1>
          <p className="text-xs text-secondary-text">
            Manage RO water purifiers, pricing, and website visibility
          </p>
        </div>

        <Link
          to="/products/add"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or slug..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-primary"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        emptyMessage="No products match your filter. Click 'Add Product' to create one."
      />

      <Modal
        open={Boolean(deleteTarget)}
        title="Confirm Product Deletion"
        onClose={() => setDeleteTarget(null)}
      >
        <p className="text-sm text-secondary-text mb-6">
          Are you sure you want to delete{' '}
          <strong className="text-dark-text">{deleteTarget?.name}</strong>? This
          will immediately remove it from the public website.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeleteTarget(null)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-dark-text"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold"
          >
            Delete Product
          </button>
        </div>
      </Modal>
    </div>
  );
}
