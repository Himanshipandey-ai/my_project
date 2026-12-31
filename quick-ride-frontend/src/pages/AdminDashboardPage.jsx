import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import AdminDrivers from '../components/AdminDrivers';
import AdminSubscriptions from '../components/AdminSubscriptions';
import AdminVehicles from '../components/AdminVehicles';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { ROUTES } from '../config';
import { getAllPayments, getAllSubscriptions, getAllUsers, getDrivers, getVehicles } from '../services/api';
import { formatDate, formatMoney } from '../utils/format';

const tabs = ['Subscriptions', 'Drivers', 'Vehicles', 'Payments', 'Customers'];

export default function AdminDashboardPage() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [payments, setPayments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('Subscriptions');

  // Also given to the tabs, so they can reload the data after saving
  async function loadData() {
    try {
      setSubscriptions(await getAllSubscriptions());
      setDrivers(await getDrivers());
      setVehicles(await getVehicles());
      setPayments(await getAllPayments());
      setUsers(await getAllUsers());
      setError('');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const customers = users.filter((user) => user.role === 'customer');

  let revenue = 0;
  payments.forEach((payment) => {
    if (payment.status === 'success') revenue += payment.amount;
  });

  return (
    <>
      <title>Admin Dashboard – QuickRide</title>
      <Navbar hideDashboardButton>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><NavLink to={ROUTES.adminDashboard}>Admin Dashboard</NavLink></li>
      </Navbar>

      <main className="dashboard-shell">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1>Admin Operations Dashboard</h1>
              <p>Monitor users, manage drivers &amp; vehicles, assign routes, and inspect simulated payments.</p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={loadData}>Refresh Data</button>
          </div>

          {error && <div className="alert alert-error show" role="alert">{error}</div>}

          {/* KPI Cards */}
          <div className="grid-4 grid-stats">
            <div className="stat-card">
              <div className="stat-label">Registered Customers</div>
              <div className="stat-value">{customers.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Drivers</div>
              <div className="stat-value">{drivers.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Vehicles</div>
              <div className="stat-value">{vehicles.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Subscriptions</div>
              <div className="stat-value">{subscriptions.length}</div>
              <div className="stat-sub">Revenue: {formatMoney(revenue)}</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={tab === activeTab ? 'tab-btn active' : 'tab-btn'}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'Subscriptions' && (
            <AdminSubscriptions subscriptions={subscriptions} drivers={drivers} vehicles={vehicles} loading={loading} onSaved={loadData} />
          )}
          {activeTab === 'Drivers' && (
            <AdminDrivers drivers={drivers} vehicles={vehicles} loading={loading} onSaved={loadData} />
          )}
          {activeTab === 'Vehicles' && (
            <AdminVehicles vehicles={vehicles} loading={loading} onSaved={loadData} />
          )}

          {/* Payments Tab */}
          {activeTab === 'Payments' && (
            <div className="panel">
              <div className="panel-header">
                <h2>Simulated Payment Records</h2>
              </div>
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Transaction Ref</th>
                      <th>Customer</th>
                      <th>Plan</th>
                      <th>Method</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.length === 0 && (
                      <tr><td colSpan="7" className="loading-text">{loading ? 'Loading payments...' : 'No payments found.'}</td></tr>
                    )}
                    {payments.map((item) => (
                      <tr key={item._id}>
                        <td><strong>{item.transactionRef}</strong></td>
                        <td>{item.customer.name}<small>{item.customer.email}</small></td>
                        <td>{item.plan}</td>
                        <td>{item.method}</td>
                        <td>{formatMoney(item.amount)}</td>
                        <td>{formatDate(item.createdAt)}</td>
                        <td><span className={`badge badge-${item.status}`}>{item.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Customers Tab */}
          {activeTab === 'Customers' && (
            <div className="panel">
              <div className="panel-header">
                <h2>Registered Users</h2>
              </div>
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 && (
                      <tr><td colSpan="5" className="loading-text">{loading ? 'Loading users...' : 'No users found.'}</td></tr>
                    )}
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td><strong>{user.name}</strong></td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td><span className="badge badge-refunded">{user.role}</span></td>
                        <td>{formatDate(user.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
