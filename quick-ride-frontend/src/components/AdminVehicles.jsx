import { useState } from 'react';
import { deleteVehicle, saveVehicle } from '../services/api';
import Modal from './Modal';

const emptyForm = { vehicleNumber: '', model: '', capacity: 6, status: 'available' };

// The "Vehicles" tab of the admin dashboard
export default function AdminVehicles({ vehicles, loading, onSaved }) {
  const [form, setForm] = useState(null); // null means the popup is closed

  // Runs on every key press. The input's "name" says which field to change.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await saveVehicle(form);
      setForm(null);
      onSaved();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(vehicle) {
    if (!confirm(`Delete vehicle ${vehicle.vehicleNumber}?`)) return;
    try {
      await deleteVehicle(vehicle._id);
      onSaved();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Vehicle Management</h2>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setForm(emptyForm)}>+ Add Vehicle</button>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Vehicle Number</th>
              <th>Model</th>
              <th>Seating Capacity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length === 0 && (
              <tr><td colSpan="5" className="loading-text">{loading ? 'Loading vehicles...' : 'No vehicles found.'}</td></tr>
            )}
            {vehicles.map((vehicle) => (
              <tr key={vehicle._id}>
                <td><strong>{vehicle.vehicleNumber}</strong></td>
                <td>{vehicle.model}</td>
                <td>{vehicle.capacity}</td>
                <td><span className={`badge badge-${vehicle.status}`}>{vehicle.status}</span></td>
                <td>
                  <div className="table-actions">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setForm(vehicle)}>Edit</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(vehicle)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Vehicle Modal */}
      {form && (
        <Modal title={form._id ? 'Edit Vehicle' : 'Add Vehicle'} onClose={() => setForm(null)}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="vehNumber">Vehicle Number</label>
              <input type="text" id="vehNumber" name="vehicleNumber" className="form-control" placeholder="e.g., KA01AB1234" required value={form.vehicleNumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="vehModel">Vehicle Model</label>
              <input type="text" id="vehModel" name="model" className="form-control" placeholder="e.g., Maruti Ertiga" required value={form.model} onChange={handleChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="vehCapacity">Seating Capacity</label>
                <input type="number" id="vehCapacity" name="capacity" className="form-control" min="1" max="60" required value={form.capacity} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="vehStatus">Availability Status</label>
                <select id="vehStatus" name="status" className="form-control" value={form.status} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="assigned">Assigned</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Vehicle</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
