// All backend calls are in this file. Pages only use these functions.
//
// In each function, the "if (USE_DEMO_DATA)" part works on the sample data, and the
// request(...) line below it is the real backend call. When the backend is ready, set
// VITE_USE_DEMO_DATA=false in .env. After that, the "if" parts can be deleted.
import { API_URL, USE_DEMO_DATA } from '../config';
import { payments, plans, subscriptions, users, vehicles } from './demoData';

async function request(method, path, body) {
  const response = await fetch(API_URL + path, {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('quickride_token')}`,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

// Two small helpers for the sample data
function findById(list, id) {
  return list.find((item) => item._id === id);
}

function newId() {
  return String(Date.now());
}

// ---------- Login ----------

// The logged-in user is kept in localStorage
export function getUser() {
  return JSON.parse(localStorage.getItem('quickride_user'));
}

function saveUser(user) {
  localStorage.setItem('quickride_user', JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem('quickride_user');
  localStorage.removeItem('quickride_token');
}

export async function login(email, password) {
  if (USE_DEMO_DATA) {
    const user = users.find((item) => item.email === email);
    if (!user) throw new Error('Invalid email or password.');
    saveUser(user);
    return user;
  }
  const data = await request('POST', '/auth/login', { email, password });
  localStorage.setItem('quickride_token', data.token);
  saveUser(data.user);
  return data.user;
}

export async function register(form) {
  if (USE_DEMO_DATA) {
    const user = {
      _id: newId(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      role: form.role,
      createdAt: new Date(),
      availability: 'available',
    };
    users.push(user);
    saveUser(user);
    return user;
  }
  const data = await request('POST', '/auth/register', form);
  localStorage.setItem('quickride_token', data.token);
  saveUser(data.user);
  return data.user;
}

export async function updateProfile(form) {
  if (USE_DEMO_DATA) {
    const user = findById(users, form._id);
    if (user) Object.assign(user, form); // copies the new values into the sample user
    saveUser(form);
    return form;
  }
  const user = await request('PUT', '/users/profile', form);
  saveUser(user);
  return user;
}

// ---------- Plans and subscriptions ----------

export async function getPlans() {
  if (USE_DEMO_DATA) return plans;
  return request('GET', '/plans');
}

export async function getMySubscriptions() {
  if (USE_DEMO_DATA) return subscriptions.filter((item) => item.customer._id === getUser()._id);
  return request('GET', '/subscriptions/my');
}

export async function getSubscription(id) {
  if (USE_DEMO_DATA) {
    const subscription = findById(subscriptions, id);
    if (!subscription) throw new Error('Subscription not found.');
    return subscription;
  }
  return request('GET', `/subscriptions/${id}`);
}

export async function createSubscription(form) {
  if (USE_DEMO_DATA) {
    const plan = plans.find((item) => item.name === form.plan);
    const endDate = new Date(form.startDate);
    endDate.setDate(endDate.getDate() + plan.durationDays);
    const subscription = {
      ...form,
      _id: newId(),
      customer: findById(users, getUser()._id) || getUser(),
      amount: plan.price,
      endDate: endDate,
      status: 'pending',
      paymentStatus: 'pending',
    };
    subscriptions.unshift(subscription);
    return subscription;
  }
  return request('POST', '/subscriptions', form);
}

export async function updateSubscription(form) {
  if (USE_DEMO_DATA) return Object.assign(findById(subscriptions, form._id), form);
  return request('PUT', `/subscriptions/${form._id}`, form);
}

export async function cancelSubscription(id) {
  if (USE_DEMO_DATA) {
    const subscription = findById(subscriptions, id);
    subscription.status = 'cancelled';
    return subscription;
  }
  return request('PATCH', `/subscriptions/${id}/cancel`);
}

// ---------- Payments ----------

export async function getMyPayments() {
  if (USE_DEMO_DATA) return payments.filter((item) => item.customer._id === getUser()._id);
  return request('GET', '/payments/my');
}

// status is "success" or "failed"
export async function makePayment(subscriptionId, method, status) {
  if (USE_DEMO_DATA) {
    const subscription = findById(subscriptions, subscriptionId);
    if (status === 'success') {
      subscription.status = 'active';
      subscription.paymentStatus = 'paid';
    } else {
      subscription.paymentStatus = 'failed';
    }
    const payment = {
      _id: newId(),
      customer: subscription.customer,
      transactionRef: `TXN-${newId()}`,
      plan: subscription.plan,
      amount: subscription.amount,
      method: method,
      status: status,
      failureReason: 'Payment declined (simulated).',
      createdAt: new Date(),
    };
    payments.unshift(payment);
    return payment;
  }
  return request('POST', '/payments/simulate', { subscriptionId, method, status });
}

// ---------- Driver ----------

export async function getDriverProfile() {
  if (USE_DEMO_DATA) return findById(users, getUser()._id) || getUser();
  return request('GET', '/drivers/me');
}

export async function getDriverSubscriptions() {
  if (USE_DEMO_DATA) {
    return subscriptions.filter((item) => item.driver?._id === getUser()._id && item.status !== 'cancelled');
  }
  return request('GET', '/drivers/me/subscriptions');
}

// ---------- Admin ----------

export async function getAllSubscriptions() {
  if (USE_DEMO_DATA) return [...subscriptions];
  return request('GET', '/admin/subscriptions');
}

export async function getAllPayments() {
  if (USE_DEMO_DATA) return [...payments];
  return request('GET', '/admin/payments');
}

export async function getAllUsers() {
  if (USE_DEMO_DATA) return [...users];
  return request('GET', '/admin/users');
}

export async function getDrivers() {
  if (USE_DEMO_DATA) return users.filter((item) => item.role === 'driver');
  return request('GET', '/admin/drivers');
}

export async function getVehicles() {
  if (USE_DEMO_DATA) return [...vehicles];
  return request('GET', '/admin/vehicles');
}

export async function assignSubscription(form) {
  if (USE_DEMO_DATA) {
    const subscription = findById(subscriptions, form._id);
    subscription.driver = findById(users, form.driverId);
    subscription.vehicle = findById(vehicles, form.vehicleId);
    return subscription;
  }
  return request('PUT', `/admin/subscriptions/${form._id}/assign`, form);
}

// A driver that already has an _id is updated. Without an _id, a new driver is added.
export async function saveDriver(form) {
  if (USE_DEMO_DATA) {
    const driver = { ...form, vehicle: findById(vehicles, form.vehicleId) };
    if (form._id) {
      Object.assign(findById(users, form._id), driver);
    } else {
      users.push({ ...driver, _id: newId(), role: 'driver', createdAt: new Date() });
    }
    return;
  }
  if (form._id) return request('PUT', `/admin/drivers/${form._id}`, form);
  return request('POST', '/admin/drivers', form);
}

export async function deleteDriver(id) {
  if (USE_DEMO_DATA) {
    const index = users.findIndex((item) => item._id === id);
    users.splice(index, 1);
    return;
  }
  return request('DELETE', `/admin/drivers/${id}`);
}

// Works like saveDriver
export async function saveVehicle(form) {
  if (USE_DEMO_DATA) {
    if (form._id) {
      Object.assign(findById(vehicles, form._id), form);
    } else {
      vehicles.push({ ...form, _id: newId() });
    }
    return;
  }
  if (form._id) return request('PUT', `/admin/vehicles/${form._id}`, form);
  return request('POST', '/admin/vehicles', form);
}

export async function deleteVehicle(id) {
  if (USE_DEMO_DATA) {
    const index = vehicles.findIndex((item) => item._id === id);
    vehicles.splice(index, 1);
    return;
  }
  return request('DELETE', `/admin/vehicles/${id}`);
}
