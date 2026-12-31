import { useState } from 'react';
import { assignSubscription } from '../services/api';
import { formatDate, formatMoney } from '../utils/format';
import Modal from './Modal';

// The "Subscriptions" tab of the admin dashboard
export default function AdminSubscriptions({ subscriptions, drivers, vehicles, loading, onSaved }) {
  const [statusFilter, setStatusFilter] = useState('');
  const [form, setForm] = useState(null); // null means the popup is closed

  const visibleSubscriptions = subscriptions.filter(
    (item) => statusFilter === '' || item.status === statusFilter
  );

  function openForm(subscription) {
    setForm({
      _id: subscription._id,
      driverId: subscription.driver ? subscription.driver._id : '',
      vehicleId: subscription.vehicle ? subscription.vehicle._id : '',
    });
  }

  // Runs on every key press. The input's "name" says which field to change.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await assignSubscription(form);
      setForm(null);
      onSaved();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Subscription Management</h2>
        <select
          className="form-control filter-select"
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Plan &amp; Amount</th>
              <th>Route &amp; Timings</th>
              <th>Dates</th>
              <th>Assigned Driver</th>
              <th>Assigned Vehicle</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleSubscriptions.length === 0 && (
              <tr><td colSpan="9" className="loading-text">{loading ? 'Loading subscriptions...' : 'No subscriptions found.'}</td></tr>
            )}
            {visibleSubscriptions.map((item) => (
              <tr key={item._id}>
                <td><strong>{item.customer.name}</strong><small>{item.customer.email}</small></td>
                <td>{item.plan}<small>{formatMoney(item.amount)}</small></td>
                <td>
                  {item.pickupLocation} to {item.dropLocation}
                  <small>{item.pickupTime} / {item.dropTime}</small>
                </td>
                <td>{formatDate(item.startDate)} – {formatDate(item.endDate)}</td>
                <td>{item.driver ? item.driver.name : 'Not assigned'}</td>
                <td>{item.vehicle ? `${item.vehicle.vehicleNumber} (${item.vehicle.model})` : 'Not assigned'}</td>
                <td><span className={`badge badge-${item.paymentStatus}`}>{item.paymentStatus}</span></td>
                <td><span className={`badge badge-${item.status}`}>{item.status}</span></td>
                <td>
                  {(item.status === 'active' || item.status === 'pending') && (
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => openForm(item)}>Assign</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Assign Driver & Vehicle Modal */}
      {form && (
        <Modal title="Assign Driver & Vehicle" onClose={() => setForm(null)}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="assignDriver">Select Driver</label>
              <select id="assignDriver" name="driverId" className="form-control" value={form.driverId} onChange={handleChange}>
                <option value="">Not assigned</option>
                {drivers.map((driver) => (
                  <option key={driver._id} value={driver._id}>{driver.name} ({driver.availability})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="assignVehicle">Select Vehicle</label>
              <select id="assignVehicle" name="vehicleId" className="form-control" value={form.vehicleId} onChange={handleChange}>
                <option value="">Not assigned</option>
                {vehicles.map((vehicle) => (
                  <option key={vehicle._id} value={vehicle._id}>{vehicle.vehicleNumber} ({vehicle.model}) - {vehicle.status}</option>
                ))}
              </select>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Assignment</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
