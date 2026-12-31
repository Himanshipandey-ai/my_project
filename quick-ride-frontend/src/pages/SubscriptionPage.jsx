import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useSearchParams } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { ROUTES } from '../config';
import { createSubscription, getPlans, getUser } from '../services/api';
import { formatDate, formatMoney } from '../utils/format';

const planDays = { Monthly: 30, Quarterly: 90, Yearly: 365 };

export default function SubscriptionPage() {
  const [searchParams] = useSearchParams(); // "Choose Yearly" opens this page with ?plan=Yearly
  const [form, setForm] = useState({
    pickupLocation: '',
    dropLocation: '',
    pickupTime: '08:30',
    dropTime: '18:00',
    plan: searchParams.get('plan') || 'Monthly',
    startDate: '',
  });
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getPlans()
      .then((data) => setPlans(data))
      .catch((err) => setError(err.message));
  }, []);

  const today = new Date().toLocaleDateString('en-CA'); // like 2026-12-30
  const selectedPlan = plans.find((plan) => plan.name === form.plan); // has the price

  let endDate = null;
  if (form.startDate) {
    endDate = new Date(form.startDate);
    endDate.setDate(endDate.getDate() + planDays[form.plan]);
  }

  // Runs on every key press. The input's "name" says which field to change.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!getUser()) {
      navigate(ROUTES.login);
      return;
    }
    try {
      const subscription = await createSubscription(form);
      navigate(`${ROUTES.payment}?subscriptionId=${subscription._id}`);
    } catch (err) {
      setError(err.message);
      window.scrollTo(0, 0);
    }
  }

  return (
    <>
      <title>Book Subscription – QuickRide</title>
      <Navbar>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><NavLink to={ROUTES.subscription}>Book Ride</NavLink></li>
      </Navbar>

      <main>
        <section className="page-banner">
          <div className="container">
            <h1>Book Your Ride Subscription</h1>
            <p>Set your fixed daily route, timings, and subscription duration. Review the amount before confirming.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            {error && <div className="alert alert-error show" role="alert">{error}</div>}

            <div className="grid-2 grid-booking">
              <div className="form-card">
                <h2 className="heading-gap-sm">Route &amp; Schedule Details</h2>
                <p className="form-subtitle">Enter the pickup and drop points you use every working day.</p>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="pickupLocation">Pickup Location</label>
                    <input type="text" id="pickupLocation" name="pickupLocation" className="form-control" placeholder="e.g., Indiranagar Metro Station" value={form.pickupLocation} onChange={handleChange} required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="dropLocation">Drop Location</label>
                    <input type="text" id="dropLocation" name="dropLocation" className="form-control" placeholder="e.g., Manyata Tech Park Gate 2" value={form.dropLocation} onChange={handleChange} required />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="pickupTime">Pickup Time</label>
                      <input type="time" id="pickupTime" name="pickupTime" className="form-control" value={form.pickupTime} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="dropTime">Drop / Return Time</label>
                      <input type="time" id="dropTime" name="dropTime" className="form-control" value={form.dropTime} onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="planSelect">Subscription Plan</label>
                      <select id="planSelect" name="plan" className="form-control" value={form.plan} onChange={handleChange}>
                        <option value="Monthly">Monthly (30 days)</option>
                        <option value="Quarterly">Quarterly (90 days)</option>
                        <option value="Yearly">Yearly (365 days)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="startDate">Start Date</label>
                      <input type="date" id="startDate" name="startDate" className="form-control" min={today} value={form.startDate} onChange={handleChange} required />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Confirm Subscription &amp; Proceed to Payment
                  </button>
                </form>
              </div>

              <aside className="card summary-card">
                <h3 className="heading-gap-sm">Subscription Summary</h3>
                <p className="summary-note">Final total is verified securely by the server.</p>

                <div className="summary-list">
                  <div className="summary-row">
                    <span>Selected Plan</span>
                    <strong>{form.plan}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Duration</span>
                    <strong>{planDays[form.plan]} days</strong>
                  </div>
                  <div className="summary-row">
                    <span>Start Date</span>
                    <strong>{formatDate(form.startDate)}</strong>
                  </div>
                  <div className="summary-row">
                    <span>End Date</span>
                    <strong>{formatDate(endDate)}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Daily Timings</span>
                    <strong>{form.pickupTime} / {form.dropTime}</strong>
                  </div>
                </div>

                <div className="summary-total">
                  <span>Total Amount</span>
                  <span>{selectedPlan ? formatMoney(selectedPlan.price) : '—'}</span>
                </div>
                <p className="form-hint savings-hint">{selectedPlan?.savings}</p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
