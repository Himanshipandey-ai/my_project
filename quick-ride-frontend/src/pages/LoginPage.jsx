import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { DASHBOARDS, ROUTES } from '../config';
import { login } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const user = await login(email, password);
      navigate(DASHBOARDS[user.role]);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <title>Login – QuickRide</title>
      <Navbar>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
      </Navbar>

      <main>
        <div className="auth-wrapper">
          <div className="form-card">
            <h1>Welcome Back</h1>
            <p className="form-subtitle">Sign in to manage your QuickRide subscriptions and dashboard.</p>

            {error && <div className="alert alert-error show" role="alert">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="loginEmail">Email Address</label>
                <input type="email" id="loginEmail" className="form-control" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>

              <div className="form-group">
                <label htmlFor="loginPassword">Password</label>
                <input type="password" id="loginPassword" className="form-control" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </div>

              <button type="submit" className="btn btn-primary btn-block">Sign In</button>
            </form>

            <div className="form-footer">
              New to QuickRide? <Link to={ROUTES.register}>Create an account</Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
