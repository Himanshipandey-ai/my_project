import { useEffect, useState } from 'react';
import { Link, NavLink, useSearchParams } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { ROUTES } from '../config';
import { getSubscription, makePayment } from '../services/api';
import { formatDate, formatMoney } from '../utils/format';

const paymentMethods = ['UPI (Simulated)', 'Card (Simulated)', 'Net Banking (Simulated)'];

export default function PaymentPage() {
  const [searchParams] = useSearchParams();
  const subscriptionId = searchParams.get('subscriptionId'); // from ?subscriptionId=... in the link

  const [subscription, setSubscription] = useState(null);
  const [method, setMethod] = useState(paymentMethods[0]);
  const [payment, setPayment] = useState(null); // the receipt, after paying
  const [error, setError] = useState('');

  useEffect(() => {
    getSubscription(subscriptionId)
      .then((data) => setSubscription(data))
      .catch((err) => setError(err.message));
  }, [subscriptionId]);

  // status is "success" or "failed"
  async function handlePay(status) {
    try {
      setPayment(await makePayment(subscriptionId, method, status));
      setSubscription(await getSubscription(subscriptionId));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <title>Payment Confirmation – QuickRide</title>
      <Navbar hideDashboardButton>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><NavLink to={ROUTES.customerDashboard}>My Dashboard</NavLink></li>
      </Navbar>

      <main>
        <section className="page-banner">
          <div className="container">
            <h1>Payment Confirmation</h1>
            <p>MVP simulated payment flow — no real money is charged or processed.</p>
          </div>
        </section>

        <section className="section">
          <div className="container payment-container">
            {error && <div className="alert alert-error show" role="alert">{error}</div>}
            {payment?.status === 'success' && (
              <div className="alert alert-success show" role="alert">Payment successful. Your subscription is active.</div>
            )}
            {payment?.status === 'failed' && (
              <div className="alert alert-error show" role="alert">Payment failed. You can try again.</div>
            )}

            {!subscription && !error && (
              <div className="panel">
                <p className="loading-text">Loading subscription details...</p>
              </div>
            )}

            {/* Checkout Card */}
            {subscription && !payment && (
              <div className="panel">
                <div className="panel-header">
                  <h2>Order Summary</h2>
                  <span className={`badge badge-${subscription.paymentStatus}`}>{subscription.paymentStatus}</span>
                </div>

                <div className="summary-list">
                  <div className="summary-row">
                    <span>Subscription Plan</span>
                    <strong>{subscription.plan}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Pickup</span>
                    <strong>{subscription.pickupLocation}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Drop</span>
                    <strong>{subscription.dropLocation}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Timings</span>
                    <strong>{subscription.pickupTime} / {subscription.dropTime}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Duration</span>
                    <strong>{formatDate(subscription.startDate)} – {formatDate(subscription.endDate)}</strong>
                  </div>
                </div>

                <div className="summary-total payment-total">
                  <span>Amount Payable</span>
                  <span>{formatMoney(subscription.amount)}</span>
                </div>

                <h3 className="payment-method-title">Select Simulated Payment Method</h3>
                <div className="method-grid">
                  {paymentMethods.map((name) => (
                    <label key={name} className={name === method ? 'method-option selected' : 'method-option'}>
                      <input type="radio" name="payMethod" checked={name === method} onChange={() => setMethod(name)} />
                      {name}
                    </label>
                  ))}
                </div>

                <div className="alert alert-info show payment-note">
                  This is a simulated payment sandbox for demonstration. Choose either outcome below to test both success and failure handling in MongoDB.
                </div>

                <div className="form-row">
                  <button type="button" className="btn btn-success btn-block" onClick={() => handlePay('success')}>
                    Simulate Successful Payment
                  </button>
                  <button type="button" className="btn btn-danger btn-block" onClick={() => handlePay('failed')}>
                    Simulate Failed Payment
                  </button>
                </div>
              </div>
            )}

            {/* Receipt Card */}
            {payment && (
              <div className="panel">
                <div className="panel-header">
                  <h2>{payment.status === 'failed' ? 'Payment Failed' : 'Payment Receipt'}</h2>
                  <span className={`badge badge-${payment.status}`}>{payment.status}</span>
                </div>

                <div className="summary-list">
                  <div className="summary-row">
                    <span>Transaction Reference</span>
                    <strong>{payment.transactionRef}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Payment Date</span>
                    <strong>{formatDate(payment.createdAt)}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Method</span>
                    <strong>{payment.method}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Amount</span>
                    <strong>{formatMoney(payment.amount)}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Subscription Status</span>
                    <strong className="capitalize">{subscription.status}</strong>
                  </div>
                  {payment.status === 'failed' && (
                    <div className="summary-row">
                      <span>Failure Reason</span>
                      <strong className="text-danger">{payment.failureReason}</strong>
                    </div>
                  )}
                </div>

                <div className="receipt-actions">
                  <Link to={ROUTES.customerDashboard} className="btn btn-primary">Go to Customer Dashboard</Link>
                  {payment.status === 'failed' && (
                    <button type="button" className="btn btn-outline" onClick={() => setPayment(null)}>Retry Payment</button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
