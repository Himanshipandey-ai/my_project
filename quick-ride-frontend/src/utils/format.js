// 2999 -> ₹2,999
export function formatMoney(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// "2026-12-30" -> 30 Dec 2026
export function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}
