import { Link, NavLink } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { ROUTES } from '../config';

export default function AboutPage() {
  return (
    <>
      <title>About QuickRide – Daily Commute Subscription</title>
      <Navbar>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><NavLink to={ROUTES.subscription}>Book Ride</NavLink></li>
      </Navbar>

      <main>
        <section className="page-banner">
          <div className="container">
            <h1>About QuickRide</h1>
            <p>Making everyday commuting simple, predictable, and dependable for students and professionals.</p>
          </div>
        </section>

        <section className="section">
          <div className="container grid-2 align-start">
            <div className="card">
              <h2 className="heading-gap">Our Mission</h2>
              <p className="mission-text">
                Every morning, thousands of commuters waste time waiting for cabs, facing driver cancellations, and paying unpredictable surge fares.
              </p>
              <p className="mission-text">
                QuickRide replaces daily booking stress with a straightforward subscription model: one fixed pickup location, one fixed drop location, a consistent schedule, a trusted assigned driver, and transparent flat pricing.
              </p>
            </div>
            <div className="card">
              <h2 className="heading-gap">Who We Serve</h2>
              <ul className="plan-features features-flush">
                <li><strong>College Students</strong> commuting safely between home/hostel and campus every day.</li>
                <li><strong>Office Employees</strong> looking for punctual, hassle-free rides to work and back.</li>
                <li><strong>Working Professionals</strong> who value predictable monthly transport budgets.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>How Every Role Works Together</h2>
              <p>One platform connecting commuters, drivers, and operations admins seamlessly.</p>
            </div>
            <div className="grid-3">
              <div className="step-card">
                <div className="step-number">01</div>
                <h3>Customer Portal</h3>
                <p>Register, subscribe to Monthly/Quarterly/Yearly plans, simulate payment, track assigned drivers, and manage or cancel rides.</p>
              </div>
              <div className="step-card">
                <div className="step-number">02</div>
                <h3>Driver Dashboard</h3>
                <p>Drivers view their assigned vehicle, daily commuter routes, pickup and drop locations, and exact scheduled timings.</p>
              </div>
              <div className="step-card">
                <div className="step-number">03</div>
                <h3>Admin Operations</h3>
                <p>Admins oversee registered customers, manage drivers and vehicles, assign routes, and monitor simulated payment records.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-blue text-center">
          <div className="container">
            <h2 className="cta-title">Ready to Simplify Your Daily Commute?</h2>
            <p className="cta-text">Choose a subscription plan that fits your routine and start riding with peace of mind.</p>
            <div className="cta-actions">
              <Link to={ROUTES.plans} className="btn btn-primary">Explore Subscription Plans</Link>
              <Link to={ROUTES.register} className="btn btn-outline">Create Free Account</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer showDetails />
    </>
  );
}
