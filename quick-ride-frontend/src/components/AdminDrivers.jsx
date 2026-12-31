import { useState } from 'react';
import { deleteDriver, saveDriver } from '../services/api';
import Modal from './Modal';

const emptyForm = { name: '', email: '', phone: '', availability: 'available', vehicleId: '' };

// The "Drivers" tab of the admin dashboard
export default function AdminDrivers({ drivers, vehicles, loading, onSaved }) {
  const [form, setForm] = useState(null); // null means the popup is closed

  // Runs on every key press. The input's "name" says which field to change.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await saveDriver(form);
      setForm(null);
      onSaved();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(driver) {
    if (!confirm(`Delete driver ${driver.name}?`)) return;
    try {
      await deleteDriver(driver._id);
      onSaved();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Driver Management</h2>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setForm(emptyForm)}>+ Add Driver</button>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Assigned Vehicle</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {drivers.length === 0 && (
              <tr><td colSpan="6" className="loading-text">{loading ? 'Loading drivers...' : 'No drivers found.'}</td></tr>
            )}
            {drivers.map((driver) => (
              <tr key={driver._id}>
                <td><strong>{driver.name}</strong></td>
                <td>{driver.email}</td>
                <td>{driver.phone}</td>
                <td>{driver.vehicle ? `${driver.vehicle.vehicleNumber} (${driver.vehicle.model})` : 'Not assigned'}</td>
                <td><span className={`badge badge-${driver.availability}`}>{driver.availability.replace('-', ' ')}</span></td>
                <td>
                  <div className="table-actions">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setForm({ ...driver, vehicleId: driver.vehicle ? driver.vehicle._id : '' })}>Edit</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(driver)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Driver Modal */}
      {form && (
        <Modal title={form._id ? 'Edit Driver' : 'Add Driver'} onClose={() => setForm(null)}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="drvName">Full Name</label>
              <input type="text" id="drvName" name="name" className="form-control" required value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="drvEmail">Email Address</label>
              <input type="email" id="drvEmail" name="email" className="form-control" required value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="drvPhone">Phone Number</label>
              <input type="tel" id="drvPhone" name="phone" className="form-control" required value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="drvAvailability">Availability</label>
                <select id="drvAvailability" name="availability" className="form-control" value={form.availability} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="on-duty">On Duty</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="drvVehicle">Assigned Vehicle</label>
                <select id="drvVehicle" name="vehicleId" className="form-control" value={form.vehicleId} onChange={handleChange}>
                  <option value="">Not assigned</option>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle._id} value={vehicle._id}>{vehicle.vehicleNumber} ({vehicle.model}) - {vehicle.status}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Driver</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
