export default function StatCard({ title, value, subtitle, icon: Icon, accent = 'bg-primary-light text-primary' }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
          {title}
        </p>
        <p className="text-2xl sm:text-3xl font-extrabold text-dark-text mt-1">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-secondary-text mt-1">{subtitle}</p>
        )}
      </div>
      {Icon && (
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${accent}`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}
