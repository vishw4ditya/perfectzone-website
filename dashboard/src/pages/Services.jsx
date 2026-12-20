import { useEffect, useState } from 'react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import ImageUrlInput from '../components/ImageUrlInput';
import Modal from '../components/Modal';
import {
  createService,
  deleteService,
  subscribeToServices,
  updateService,
} from '../services/cmsService';

export default function Services() {
  const [services, setServices] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    isActive: true,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    return subscribeToServices(setServices);
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', description: '', imageUrl: '', isActive: true });
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditing(svc);
    setForm({
      title: svc.title || '',
      description: svc.description || '',
      imageUrl: svc.imageUrl || '',
      isActive: svc.isActive ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateService(editing.id, form);
    } else {
      await createService(form);
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: 'title',
      label: 'Service',
      render: (row) => (
        <div>
          <p className="font-semibold text-dark-text">{row.title}</p>
          <p className="text-xs text-secondary-text line-clamp-1 max-w-md">
            {row.description}
          </p>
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
          {row.isActive ? 'Enabled' : 'Disabled'}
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
          <h1 className="text-2xl font-bold text-dark-text">Services</h1>
          <p className="text-xs text-secondary-text">
            Manage RO installation, repair, filter replacement, and AMC services
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-deep text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={services}
        emptyMessage="No services added yet."
      />

      <Modal
        open={modalOpen}
        title={editing ? 'Edit Service' : 'Add Service'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Service Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Water Purifier Installation"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-dark-text mb-1">
              Description *
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <ImageUrlInput
            label="Service Image URL"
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
            <span>Enable on Public Website</span>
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
              Save Service
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Service"
        onClose={() => setDeleteTarget(null)}
      >
        <p className="text-sm text-secondary-text mb-6">
          Delete service <strong>{deleteTarget?.title}</strong>?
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
              await deleteService(deleteTarget.id);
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
