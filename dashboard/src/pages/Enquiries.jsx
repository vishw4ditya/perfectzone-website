import { useEffect, useMemo, useState } from 'react';
import { Eye, Search, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import {
  deleteEnquiry,
  ENQUIRY_STATUSES,
  subscribeToEnquiries,
  updateEnquiryStatus,
} from '../services/enquiryService';
import { formatDate } from '../utils/validators';

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    return subscribeToEnquiries(setEnquiries);
  }, []);

  const filtered = useMemo(() => {
    return enquiries.filter((e) => {
      const matchStatus = statusFilter === 'all' || e.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        e.name?.toLowerCase().includes(q) ||
        e.phone?.toLowerCase().includes(q) ||
        e.location?.toLowerCase().includes(q) ||
        e.enquiryType?.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [enquiries, statusFilter, search]);

  const columns = [
    {
      key: 'name',
      label: 'Customer',
      render: (row) => (
        <div>
          <p className="font-semibold text-dark-text">{row.name}</p>
          <p className="text-xs text-secondary-text">{row.phone}</p>
        </div>
      ),
    },
    {
      key: 'enquiryType',
      label: 'Type',
      render: (row) => (
        <div>
          <p className="text-xs font-semibold text-primary">{row.enquiryType}</p>
          {row.productName && (
            <p className="text-[11px] text-secondary-text">{row.productName}</p>
          )}
        </div>
      ),
    },
    {
      key: 'location',
      label: 'Location',
      render: (row) => (
        <span className="text-xs text-secondary-text">
          {row.location || '—'}
        </span>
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
      key: 'status',
      label: 'Status',
      render: (row) => (
        <select
          value={row.status}
          onChange={(e) => updateEnquiryStatus(row.id, e.target.value)}
          className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-primary"
        >
          {ENQUIRY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelected(row)}
            className="p-2 rounded-lg text-primary hover:bg-primary-light"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="p-2 rounded-lg text-red-500 hover:bg-red-50"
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
      <div>
        <h1 className="text-2xl font-bold text-dark-text">
          Customer Enquiries
        </h1>
        <p className="text-xs text-secondary-text">
          Track Free Water Tests, Product Enquiries, and Contact Form leads
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, location, or type..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-primary"
        >
          <option value="all">All Statuses</option>
          {ENQUIRY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        emptyMessage="No enquiries received yet."
      />

      <Modal
        open={Boolean(selected)}
        title="Enquiry Details"
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-semibold text-secondary-text">
                Customer Name:
              </span>
              <p className="font-bold text-dark-text">{selected.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-xs font-semibold text-secondary-text">
                  Phone:
                </span>
                <p className="font-medium">{selected.phone}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-secondary-text">
                  Email:
                </span>
                <p className="font-medium">{selected.email || '—'}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-xs font-semibold text-secondary-text">
                  Location:
                </span>
                <p className="font-medium">{selected.location || '—'}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-secondary-text">
                  Type:
                </span>
                <p className="font-medium text-primary">
                  {selected.enquiryType}
                </p>
              </div>
            </div>
            {selected.productName && (
              <div>
                <span className="text-xs font-semibold text-secondary-text">
                  Product:
                </span>
                <p className="font-medium">{selected.productName}</p>
              </div>
            )}
            <div>
              <span className="text-xs font-semibold text-secondary-text">
                Message:
              </span>
              <p className="mt-1 p-3 rounded-xl bg-slate-50 text-dark-text">
                {selected.message || 'No message provided.'}
              </p>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Enquiry"
        onClose={() => setDeleteTarget(null)}
      >
        <p className="text-sm text-secondary-text mb-6">
          Delete enquiry from <strong>{deleteTarget?.name}</strong>?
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
              await deleteEnquiry(deleteTarget.id);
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
