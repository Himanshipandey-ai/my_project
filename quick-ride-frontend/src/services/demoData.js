// Made-up sample data, used until the real backend is connected.

const customer = { _id: 'u1', name: 'Demo Customer', email: 'customer@quickride.test', phone: '9000000001', role: 'customer', createdAt: '2026-11-15' };
const admin = { _id: 'u3', name: 'Demo Admin', email: 'admin@quickride.test', phone: '9000000003', role: 'admin', createdAt: '2026-10-01' };

export const vehicles = [
  { _id: 'v1', vehicleNumber: 'KA01AB1234', model: 'Maruti Ertiga', capacity: 6, status: 'assigned' },
  { _id: 'v2', vehicleNumber: 'KA05CD5678', model: 'Toyota Innova', capacity: 7, status: 'available' },
];

const driver = { _id: 'u2', name: 'Demo Driver', email: 'driver@quickride.test', phone: '9000000002', role: 'driver', createdAt: '2026-11-01', availability: 'on-duty', vehicle: vehicles[0] };

export const users = [customer, driver, admin];

export const plans = [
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

export const subscriptions = [
  {
    _id: 's1',
    customer: customer,
    driver: driver,
    vehicle: vehicles[0],
    plan: 'Yearly',
    amount: 29999,
    pickupLocation: 'Indiranagar Metro Station',
    dropLocation: 'Manyata Tech Park Gate 2',
    pickupTime: '08:30',
    dropTime: '18:00',
    startDate: '2026-12-01',
    endDate: '2027-12-01',
    status: 'active',
    paymentStatus: 'paid',
  },
];

export const payments = [
  {
    _id: 'p1',
    customer: customer,
    transactionRef: 'TXN-1001',
    plan: 'Yearly',
    amount: 29999,
    method: 'UPI (Simulated)',
    status: 'success',
    createdAt: '2026-11-30',
  },
];
