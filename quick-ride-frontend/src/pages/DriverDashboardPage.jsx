import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { ROUTES } from '../config';
import { getDriverProfile, getDriverSubscriptions } from '../services/api';
import { formatDate } from '../utils/format';

export default function DriverDashboardPage() {
  const [driver, setDriver] = useState(null);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        setDriver(await getDriverProfile());
        setSubscriptions(await getDriverSubscriptions());
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }
    loadData();
  }, []);

  return (
    <>
      <title>Driver Dashboard – QuickRide</title>
      <Navbar hideDashboardButton>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.driverDashboard}>Driver Dashboard</NavLink></li>
      </Navbar>

      <main className="dashboard-shell">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1>{driver ? `Welcome, ${driver.name}` : 'Driver Dashboard'}</h1>
              <p>View your profile, assigned vehicle, and daily customer pickup &amp; drop schedule.</p>
            </div>
            {driver && (
              <span className={`badge badge-${driver.availability}`}>{driver.availability.replace('-', ' ')}</span>
            )}
          </div>

          {error && <div className="alert alert-error show" role="alert">{error}</div>}

          <div className="grid-2 grid-driver">
            <section className="panel panel-flush">
              <div className="panel-header">
                <h2>Driver Profile</h2>
              </div>
              <div className="summary-list">
                {!driver && <p className="loading-text">Loading profile...</p>}
                {driver && (
                  <>
                    <div className="summary-row"><span>Name</span><strong>{driver.name}</strong></div>
                    <div className="summary-row"><span>Email</span><strong>{driver.email}</strong></div>
                    <div className="summary-row"><span>Phone</span><strong>{driver.phone}</strong></div>
                  </>
                )}
              </div>
            </section>

            <section className="panel panel-flush">
              <div className="panel-header">
                <h2>Assigned Vehicle</h2>
              </div>

              {!driver && <p className="loading-text">Loading vehicle details...</p>}

              {driver && !driver.vehicle && (
                <div className="empty-state">
                  <h3>No vehicle assigned</h3>
                  <p>An admin will assign a vehicle to you soon.</p>
                </div>
              )}

              {driver?.vehicle && (
                <div className="info-grid">
                  <div className="info-item"><span>Vehicle Number</span><strong>{driver.vehicle.vehicleNumber}</strong></div>
                  <div className="info-item"><span>Model</span><strong>{driver.vehicle.model}</strong></div>
                  <div className="info-item"><span>Seating Capacity</span><strong>{driver.vehicle.capacity} seats</strong></div>
                  <div className="info-item"><span>Status</span><strong className="capitalize">{driver.vehicle.status}</strong></div>
                </div>
              )}
            </section>
          </div>

          <section className="panel">
            <div className="panel-header">
              <h2>Assigned Subscriptions &amp; Routes</h2>
              <span className="badge badge-available">{subscriptions.length} assigned</span>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Pickup Location</th>
                    <th>Drop Location</th>
                    <th>Pickup Time</th>
                    <th>Drop Time</th>
                    <th>Plan &amp; Dates</th>
                    <th>Vehicle</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.length === 0 && (
                    <tr><td colSpan="8" className="loading-text">{loading ? 'Loading assigned routes...' : 'No routes are assigned to you yet.'}</td></tr>
                  )}
                  {subscriptions.map((item) => (
                    <tr key={item._id}>
                      <td><strong>{item.customer.name}</strong><small>{item.customer.phone}</small></td>
                      <td>{item.pickupLocation}</td>
                      <td>{item.dropLocation}</td>
                      <td>{item.pickupTime}</td>
                      <td>{item.dropTime}</td>
                      <td>{item.plan}<small>{formatDate(item.startDate)} – {formatDate(item.endDate)}</small></td>
                      <td>{item.vehicle ? `${item.vehicle.vehicleNumber} (${item.vehicle.model})` : '—'}</td>
                      <td><span className={`badge badge-${item.status}`}>{item.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
