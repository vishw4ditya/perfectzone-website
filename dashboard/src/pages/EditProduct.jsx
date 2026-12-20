import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProductForm from '../components/ProductForm';
import {
  getProductById,
  subscribeToCategories,
  updateProduct,
} from '../services/productService';

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToCategories(setCategories);
    getProductById(id)
      .then(setProduct)
      .finally(() => setLoading(false));
    return () => unsub();
  }, [id]);

  const handleUpdate = async (payload) => {
    await updateProduct(id, payload);
    navigate('/products');
  };

  if (loading) {
    return <div className="h-64 rounded-2xl bg-white animate-pulse" />;
  }

  if (!product) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center">
        <p className="text-sm text-secondary-text mb-4">Product not found.</p>
        <Link to="/products" className="text-primary font-semibold text-sm">
          Back to Products
        </Link>
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold text-dark-text">Edit Product</h1>
          <p className="text-xs text-secondary-text">{product.name}</p>
        </div>
      </div>

      <ProductForm
        initialData={product}
        categories={categories}
        onSubmit={handleUpdate}
        submitLabel="Update Product"
      />
    </div>
  );
}
