export const FALLBACK_PRODUCT_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none">
      <rect width="400" height="400" rx="24" fill="#E8F8FD"/>
      <path d="M200 85C200 85 130 165 130 220C130 258.66 161.34 290 200 290C238.66 290 270 258.66 270 220C270 165 200 85 200 85Z" fill="#08A9E0" fill-opacity="0.18" stroke="#08A9E0" stroke-width="6"/>
      <text x="200" y="340" text-anchor="middle" fill="#087FAE" font-family="sans-serif" font-size="18" font-weight="600">PerfectZone RO</text>
    </svg>`
  );

export const formatCurrency = (amount) => {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (timestamp) => {
  if (!timestamp) return '';
  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
