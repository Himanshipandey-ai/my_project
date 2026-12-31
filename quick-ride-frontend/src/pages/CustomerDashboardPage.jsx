import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import { ROUTES } from '../config';
import { cancelSubscription, getMyPayments, getMySubscriptions, getUser, updateProfile, updateSubscription } from '../services/api';
import { formatDate, formatMoney } from '../utils/format';

export default function CustomerDashboardPage() {
  const [profile, setProfile] = useState(getUser());
  const [subscriptions, setSubscriptions] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // The forms in the two popups. null means the popup is closed.
  const [profileForm, setProfileForm] = useState(null);
  const [subscriptionForm, setSubscriptionForm] = useState(null);

  async function loadData() {
    try {
      setSubscriptions(await getMySubscriptions());
      setPayments(await getMyPayments());
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  // These run on every key press. The input's "name" says which field to change.
  function handleProfileChange(event) {
    setProfileForm({ ...profileForm, [event.target.name]: event.target.value });
  }

  function handleSubscriptionChange(event) {
    setSubscriptionForm({ ...subscriptionForm, [event.target.name]: event.target.value });
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    try {
      setProfile(await updateProfile(profileForm));
      setProfileForm(null);
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleSubscriptionSubmit(event) {
    event.preventDefault();
    try {
      await updateSubscription(subscriptionForm);
      setSubscriptionForm(null);
      loadData();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleCancel(subscription) {
    if (!confirm(`Cancel your ${subscription.plan} subscription?`)) return;
    try {
      await cancelSubscription(subscription._id);
      loadData();
    } catch (err) {
      alert(err.message);
    }
  }

  const active = subscriptions.find((item) => item.status === 'active');

  return (
    <>
      <title>Customer Dashboard – QuickRide</title>
      <Navbar hideDashboardButton>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><NavLink to={ROUTES.subscription}>New Subscription</NavLink></li>
        <li><NavLink to={ROUTES.customerDashboard}>Dashboard</NavLink></li>
      </Navbar>

      <main className="dashboard-shell">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1>Welcome, {profile.name}</h1>
              <p>Manage your active commute subscription, profile, driver details, and payment history.</p>
            </div>
            <Link to={ROUTES.subscription} className="btn btn-primary">+ Book New Subscription</Link>
          </div>

          {error && <div className="alert alert-error show" role="alert">{error}</div>}

          {/* Profile & Active Subscription */}
          <div className="grid-2 grid-customer">
            <section className="panel panel-flush">
              <div className="panel-header">
                <h2>My Profile</h2>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setProfileForm(profile)}>Edit</button>
              </div>
              <div className="summary-list">
                <div className="summary-row"><span>Name</span><strong>{profile.name}</strong></div>
                <div className="summary-row"><span>Email</span><strong>{profile.email}</strong></div>
                <div className="summary-row"><span>Phone</span><strong>{profile.phone}</strong></div>
              </div>
            </section>

            <section className="panel panel-flush">
              <div className="panel-header">
                <h2>Active Subscription</h2>
                {active && <span className="badge badge-active">active</span>}
              </div>

              {loading && <p className="loading-text">Loading active subscription...</p>}

              {!loading && !active && (
                <div className="empty-state">
                  <h3>No active subscription</h3>
                  <p>Book a subscription to start your daily rides.</p>
                  <Link to={ROUTES.subscription} className="btn btn-primary">Book a Subscription</Link>
                </div>
              )}

              {active && (
                <div className="info-grid">
                  <div className="info-item">
                    <span>Plan</span>
                    <strong>{active.plan} ({formatMoney(active.amount)})</strong>
                  </div>
                  <div className="info-item">
                    <span>Dates</span>
                    <strong>{formatDate(active.startDate)} – {formatDate(active.endDate)}</strong>
                  </div>
                  <div className="info-item">
                    <span>Pickup</span>
                    <strong>{active.pickupLocation}</strong>
                  </div>
                  <div className="info-item">
                    <span>Drop</span>
                    <strong>{active.dropLocation}</strong>
                  </div>
                  <div className="info-item">
                    <span>Timings</span>
                    <strong>{active.pickupTime} / {active.dropTime}</strong>
                  </div>
                  <div className="info-item">
                    <span>Driver</span>
                    <strong>
                      {active.driver
                        ? `${active.driver.name} (${active.driver.phone})`
                        : 'To be assigned'}
                    </strong>
                  </div>
                  <div className="info-item">
                    <span>Vehicle</span>
                    <strong>
                      {active.vehicle
                        ? `${active.vehicle.vehicleNumber} (${active.vehicle.model})`
                        : 'To be assigned'}
                    </strong>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Subscription History */}
          <section className="panel">
            <div className="panel-header">
              <h2>Subscription History</h2>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Route</th>
                    <th>Timings</th>
                    <th>Dates</th>
                    <th>Driver / Vehicle</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.length === 0 && (
                    <tr><td colSpan="9" className="loading-text">{loading ? 'Loading subscriptions...' : 'You have no subscriptions yet.'}</td></tr>
                  )}
                  {subscriptions.map((item) => (
                    <tr key={item._id}>
                      <td><strong>{item.plan}</strong></td>
                      <td>{item.pickupLocation}<small>to {item.dropLocation}</small></td>
                      <td>{item.pickupTime} / {item.dropTime}</td>
                      <td>{formatDate(item.startDate)} – {formatDate(item.endDate)}</td>
                      <td>
                        {item.driver ? item.driver.name : 'Not assigned'}
                        {item.vehicle && <small>{item.vehicle.vehicleNumber} ({item.vehicle.model})</small>}
                      </td>
                      <td>{formatMoney(item.amount)}</td>
                      <td><span className={`badge badge-${item.paymentStatus}`}>{item.paymentStatus}</span></td>
                      <td><span className={`badge badge-${item.status}`}>{item.status}</span></td>
                      <td>
                        {(item.status === 'active' || item.status === 'pending') && (
                          <div className="table-actions">
                            {item.paymentStatus !== 'paid' && (
                              <Link to={`${ROUTES.payment}?subscriptionId=${item._id}`} className="btn btn-primary btn-sm">Pay Now</Link>
                            )}
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => setSubscriptionForm(item)}>Edit</button>
                            <button type="button" className="btn btn-danger btn-sm" onClick={() => handleCancel(item)}>Cancel</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Payment History */}
          <section className="panel">
            <div className="panel-header">
              <h2>Payment History</h2>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Transaction Ref</th>
                    <th>Plan</th>
                    <th>Method</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.length === 0 && (
                    <tr><td colSpan="6" className="loading-text">{loading ? 'Loading payments...' : 'You have no payments yet.'}</td></tr>
                  )}
                  {payments.map((item) => (
                    <tr key={item._id}>
                      <td><strong>{item.transactionRef}</strong></td>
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
          </section>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {profileForm && (
        <Modal title="Edit Profile" onClose={() => setProfileForm(null)}>
          <form onSubmit={handleProfileSubmit}>
            <div className="form-group">
              <label htmlFor="profName">Full Name</label>
              <input type="text" id="profName" name="name" className="form-control" required minLength={2} value={profileForm.name} onChange={handleProfileChange} />
            </div>
            <div className="form-group">
              <label htmlFor="profPhone">Phone Number</label>
              <input type="tel" id="profPhone" name="phone" className="form-control" required value={profileForm.phone} onChange={handleProfileChange} />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setProfileForm(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Subscription Modal */}
      {subscriptionForm && (
        <Modal title="Update Subscription" onClose={() => setSubscriptionForm(null)}>
          <form onSubmit={handleSubscriptionSubmit}>
            <div className="form-group">
              <label htmlFor="editPickup">Pickup Location</label>
              <input type="text" id="editPickup" name="pickupLocation" className="form-control" required value={subscriptionForm.pickupLocation} onChange={handleSubscriptionChange} />
            </div>
            <div className="form-group">
              <label htmlFor="editDrop">Drop Location</label>
              <input type="text" id="editDrop" name="dropLocation" className="form-control" required value={subscriptionForm.dropLocation} onChange={handleSubscriptionChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="editPickupTime">Pickup Time</label>
                <input type="time" id="editPickupTime" name="pickupTime" className="form-control" required value={subscriptionForm.pickupTime} onChange={handleSubscriptionChange} />
              </div>
              <div className="form-group">
                <label htmlFor="editDropTime">Drop Time</label>
                <input type="time" id="editDropTime" name="dropTime" className="form-control" required value={subscriptionForm.dropTime} onChange={handleSubscriptionChange} />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setSubscriptionForm(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Update Subscription</button>
            </div>
          </form>
        </Modal>
      )}

      <Footer />
    </>
  );
}
