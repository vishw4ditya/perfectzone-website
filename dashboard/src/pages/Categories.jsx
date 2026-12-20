import { useEffect, useState } from 'react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import ImageUrlInput from '../components/ImageUrlInput';
import Modal from '../components/Modal';
import {
  createCategory,
  deleteCategory,
  subscribeToCategories,
  updateCategory,
} from '../services/productService';
import { FALLBACK_IMAGE } from '../utils/validators';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', imageUrl: '', isActive: true });
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    return subscribeToCategories(setCategories);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', imageUrl: '', isActive: true });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name || '',
      imageUrl: cat.imageUrl || '',
      isActive: cat.isActive ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateCategory(editing.id, form);
    } else {
      await createCategory(form);
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: 'name',
      label: 'Category',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.imageUrl || FALLBACK_IMAGE}
            alt={row.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="w-10 h-10 rounded-xl object-cover bg-slate-100 border border-slate-200"
          />
          <span className="font-semibold text-dark-text">{row.name}</span>
        </div>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.isActive
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {row.isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(row)}
            className="p-2 rounded-lg text-primary hover:bg-primary-light"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="p-2 rounded-lg text-red-500 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-text">Categories</h1>
          <p className="text-xs text-secondary-text">
            Organize RO purifiers into Domestic, Commercial, Industrial, and Accessories
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        emptyMessage="No categories created yet."
      />

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Category' : 'Add Category'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Domestic RO"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <ImageUrlInput
            label="Category Image URL"
            value={form.imageUrl}
            onChange={(val) => setForm({ ...form, imageUrl: val })}
          />

          <label className="inline-flex items-center gap-2 text-sm font-medium text-dark-text cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 accent-primary"
            />
            <span>Active</span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Category"
        onClose={() => setDeleteTarget(null)}
      >
        <p className="text-sm text-secondary-text mb-6">
          Delete category <strong>{deleteTarget?.name}</strong>?
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeleteTarget(null)}
            className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={async () => {
              await deleteCategory(deleteTarget.id);
              setDeleteTarget(null);
            }}
            className="px-5 py-2 rounded-xl bg-red-500 text-white text-sm font-semibold"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
