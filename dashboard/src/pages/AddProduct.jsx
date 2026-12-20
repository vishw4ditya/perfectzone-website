import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProductForm from '../components/ProductForm';
import { createProduct, subscribeToCategories } from '../services/productService';

export default function AddProduct() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    return subscribeToCategories(setCategories);
  }, []);

  const handleCreate = async (payload) => {
    await createProduct(payload);
    navigate('/products');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          to="/products"
          className="p-2 rounded-xl bg-white border border-slate-200 text-dark-text hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-dark-text">Add New Product</h1>
          <p className="text-xs text-secondary-text">
            Published active products appear immediately on the PerfectZone website
          </p>
        </div>
      </div>

      <ProductForm
        categories={categories}
        onSubmit={handleCreate}
        submitLabel="Save Product"
      />
    </div>
  );
}
