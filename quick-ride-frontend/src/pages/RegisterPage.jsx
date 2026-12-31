import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { DASHBOARDS, ROUTES } from '../config';
import { register } from '../services/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: 'customer', password: '' });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Runs on every key press. The input's "name" says which field to change.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    try {
      const user = await register(form);
      navigate(DASHBOARDS[user.role]);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <title>Register – QuickRide</title>
      <Navbar>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
      </Navbar>

      <main>
        <div className="auth-wrapper">
          <div className="form-card">
            <h1>Create Your Account</h1>
            <p className="form-subtitle">Join QuickRide for reliable daily pickup and drop subscriptions.</p>

            {error && <div className="alert alert-error show" role="alert">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="regName">Full Name</label>
                <input type="text" id="regName" name="name" className="form-control" placeholder="e.g., Rahul Sharma" value={form.name} onChange={handleChange} required minLength="2" />
              </div>

              <div className="form-group">
                <label htmlFor="regEmail">Email Address</label>
                <input type="email" id="regEmail" name="email" className="form-control" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="regPhone">Phone Number</label>
                <input type="tel" id="regPhone" name="phone" className="form-control" placeholder="e.g., 9876543210" value={form.phone} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="regRole">Register As</label>
                <select id="regRole" name="role" className="form-control" value={form.role} onChange={handleChange}>
                  <option value="customer">Customer (Daily Commuter)</option>
                  <option value="driver">Driver Partner</option>
                </select>
                <p className="form-hint">Admin accounts are provisioned securely by the system administrator.</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="regPassword">Password</label>
                  <input type="password" id="regPassword" name="password" className="form-control" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required minLength="6" />
                </div>
                <div className="form-group">
                  <label htmlFor="regConfirmPassword">Confirm Password</label>
                  <input type="password" id="regConfirmPassword" className="form-control" placeholder="Re-enter password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">Create Account</button>
            </form>

            <div className="form-footer">
              Already have an account? <Link to={ROUTES.login}>Log in here</Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
