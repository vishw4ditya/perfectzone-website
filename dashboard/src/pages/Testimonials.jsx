import { useEffect, useState } from 'react';
import { Edit, Plus, Star, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import ImageUrlInput from '../components/ImageUrlInput';
import Modal from '../components/Modal';
import {
  createTestimonial,
  deleteTestimonial,
  subscribeToTestimonials,
  updateTestimonial,
} from '../services/cmsService';

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    location: '',
    imageUrl: '',
    rating: 5,
    review: '',
    isPublished: true,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    return subscribeToTestimonials(setItems);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      location: '',
      imageUrl: '',
      rating: 5,
      review: '',
      isPublished: true,
    });
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setEditing(t);
    setForm({
      name: t.name || '',
      location: t.location || '',
      imageUrl: t.imageUrl || '',
      rating: t.rating || 5,
      review: t.review || '',
      isPublished: t.isPublished ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = { ...form, rating: Number(form.rating) || 5 };
    if (editing) {
      await updateTestimonial(editing.id, payload);
    } else {
      await createTestimonial(payload);
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: 'name',
      label: 'Customer',
      render: (row) => (
        <div>
          <p className="font-semibold text-dark-text">{row.name}</p>
          <p className="text-xs text-secondary-text">{row.location}</p>
        </div>
      ),
    },
    {
      key: 'rating',
      label: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-0.5 text-amber-400">
          {Array.from({ length: Number(row.rating) || 5 }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-current" />
          ))}
        </div>
      ),
    },
    {
      key: 'isPublished',
      label: 'Status',
      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.isPublished
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {row.isPublished ? 'Published' : 'Draft'}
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
          <h1 className="text-2xl font-bold text-dark-text">Testimonials</h1>
          <p className="text-xs text-secondary-text">
            Manage customer reviews displayed on the public website
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={items}
        emptyMessage="No testimonials added yet."
      />

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Testimonial' : 'Add Testimonial'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-dark-text mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-dark-text mb-1">
                City / Role
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <ImageUrlInput
            label="Customer Avatar URL"
            value={form.imageUrl}
            onChange={(val) => setForm({ ...form, imageUrl: val })}
          />

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Star Rating (1-5)
            </label>
            <select
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Review *
            </label>
            <textarea
              rows={3}
              required
              value={form.review}
              onChange={(e) => setForm({ ...form, review: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-dark-text cursor-pointer">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm({ ...form, isPublished: e.target.checked })
              }
              className="w-4 h-4 accent-primary"
            />
            <span>Publish on Website</span>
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
              className="px-6 py-2 rounded-xl bg-primary text-white text-sm font-semibold"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        onClose={() => setDeleteTarget(null)}
      >
        <p className="text-sm text-secondary-text mb-6">
          Delete testimonial by <strong>{deleteTarget?.name}</strong>?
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
              await deleteTestimonial(deleteTarget.id);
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
