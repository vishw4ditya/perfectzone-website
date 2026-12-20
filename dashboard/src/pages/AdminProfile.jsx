import { ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminProfile() {
  const { adminProfile, user } = useAuth();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-dark-text">Admin Profile</h1>
        <p className="text-xs text-secondary-text">
          Authorized administrator account details verified by Firestore
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-light text-primary flex items-center justify-center">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-dark-text">
              {adminProfile?.name || 'Administrator'}
            </h2>
            <p className="text-sm text-secondary-text">
              {adminProfile?.email || user?.email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
          <div>
            <span className="text-xs font-semibold text-secondary-text">
              Role
            </span>
            <p className="font-semibold text-dark-text mt-0.5 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>{adminProfile?.role || 'super_admin'}</span>
            </p>
          </div>
          <div>
            <span className="text-xs font-semibold text-secondary-text">
              Account Status
            </span>
            <p className="font-semibold text-emerald-600 mt-0.5">
              {adminProfile?.isActive !== false ? 'Active' : 'Inactive'}
            </p>
          </div>
          <div className="sm:col-span-2">
            <span className="text-xs font-semibold text-secondary-text">
              Firebase UID
            </span>
            <p className="font-mono text-xs text-dark-text mt-0.5 bg-slate-50 p-2 rounded-lg">
              {user?.uid}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
