import { useEffect, useState } from 'react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import ImageUrlInput from '../components/ImageUrlInput';
import Modal from '../components/Modal';
import {
  createBlog,
  deleteBlog,
  subscribeToBlogs,
  updateBlog,
} from '../services/cmsService';
import { formatDate, slugify } from '../utils/validators';

export default function BlogManagement() {
  const [blogs, setBlogs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    slug: '',
    imageUrl: '',
    shortDescription: '',
    content: '',
    isPublished: true,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    return subscribeToBlogs(setBlogs);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setError('');
    setForm({
      title: '',
      slug: '',
      imageUrl: '',
      shortDescription: '',
      content: '',
      isPublished: true,
    });
    setModalOpen(true);
  };

  const openEdit = (b) => {
    setEditing(b);
    setError('');
    setForm({
      title: b.title || '',
      slug: b.slug || '',
      imageUrl: b.imageUrl || '',
      shortDescription: b.shortDescription || '',
      content: b.content || '',
      isPublished: b.isPublished ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, slug: slugify(form.slug || form.title) };
      if (editing) {
        await updateBlog(editing.id, payload);
      } else {
        await createBlog(payload);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to save blog post.');
    }
  };

  const columns = [
    {
      key: 'title',
      label: 'Article',
      render: (row) => (
        <div>
          <p className="font-semibold text-dark-text">{row.title}</p>
          <p className="text-xs text-secondary-text">/{row.slug}</p>
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => (
        <span className="text-xs text-secondary-text">
          {formatDate(row.createdAt)}
        </span>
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
          <h1 className="text-2xl font-bold text-dark-text">
            Blog Management
          </h1>
          <p className="text-xs text-secondary-text">
            Create and publish water quality guides in the Water Resource Center
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={blogs}
        emptyMessage="No blog articles created yet."
      />

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Article' : 'Create Article'}
        onClose={() => setModalOpen(false)}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-dark-text mb-1">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                    slug: editing ? form.slug : slugify(e.target.value),
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-dark-text mb-1">
                Slug *
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) =>
                  setForm({ ...form, slug: slugify(e.target.value) })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <ImageUrlInput
            label="Cover Image URL"
            value={form.imageUrl}
            onChange={(val) => setForm({ ...form, imageUrl: val })}
          />

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Short Description *
            </label>
            <input
              type="text"
              required
              value={form.shortDescription}
              onChange={(e) =>
                setForm({ ...form, shortDescription: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Article Content *
            </label>
            <textarea
              rows={6}
              required
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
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
            <span>Publish Article</span>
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
              Save Article
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Article"
        onClose={() => setDeleteTarget(null)}
      >
        <p className="text-sm text-secondary-text mb-6">
          Delete article <strong>{deleteTarget?.title}</strong>?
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
              await deleteBlog(deleteTarget.id);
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
