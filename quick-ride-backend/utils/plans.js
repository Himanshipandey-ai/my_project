// The plans and their prices. Change a price here and the whole site uses it.
const plans = [
  {
    name: 'Monthly',
    tagline: 'Flexible commuting, month by month.',
    price: 2999,
    durationDays: 30,
    features: ['Fixed pickup & drop', 'Assigned driver & vehicle', '1 month price lock'],
  },
  {
    name: 'Quarterly',
    tagline: 'A full term or quarter, sorted.',
    price: 8499,
    durationDays: 90,
    savings: 'Save ₹498 vs Monthly',
    popular: true,
    features: ['Fixed pickup & drop', 'Priority driver & vehicle assignment', '3 months price lock'],
  },
  {
    name: 'Yearly',
    tagline: 'The best value for daily commuters.',
    price: 29999,
    durationDays: 365,
    savings: 'Save ₹5,989 vs Monthly',
    features: ['Fixed pickup & drop', 'Priority assignment with backup', '12 months price lock'],
  },
];

export default plans;
