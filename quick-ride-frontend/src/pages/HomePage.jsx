import { Link, NavLink } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PlanList from '../components/PlanList';
import { ROUTES } from '../config';

export default function HomePage() {
  return (
    <>
      <title>QuickRide – Monthly Pickup &amp; Drop Subscription Platform</title>
      <Navbar>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><Link to={ROUTES.howItWorks}>How It Works</Link></li>
        <li><Link to={ROUTES.benefits}>Benefits</Link></li>
      </Navbar>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div>
              <span className="tagline">Daily Commute Subscription Platform</span>
              <h1>Your Daily Ride, <span>Made Reliable</span></h1>
              <p className="hero-description">
                Skip daily cab bookings and surge pricing. QuickRide offers predictable monthly, quarterly, and yearly pickup and drop subscriptions for college students, office employees, and working professionals.
              </p>
              <div className="hero-cta">
                <Link to={ROUTES.register} className="btn btn-sky">Get Started</Link>
                <Link to={ROUTES.plans} className="btn btn-outline-light">View Plans</Link>
              </div>
              <div className="hero-trust">
                <span>&#10003; Fixed Pickup &amp; Drop</span>
                <span>&#10003; Verified Drivers</span>
                <span>&#10003; Predictable Pricing</span>
              </div>
            </div>
            <div className="hero-card">
              <h2>Your Ride. Your Routine.</h2>
              <p>Same driver. Same vehicle. On schedule every working day.</p>
              <div className="hero-route-preview">
                <div className="route-row">
                  <span>Pickup Location</span>
                  <strong>Fixed Home Stop</strong>
                </div>
                <div className="route-row">
                  <span>Drop Location</span>
                  <strong>College / Office</strong>
                </div>
                <div className="route-row">
                  <span>Daily Schedule</span>
                  <strong>Morning &amp; Evening</strong>
                </div>
                <div className="route-row">
                  <span>Billing</span>
                  <strong>Flat Subscription</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="section section-alt" id="how-it-works">
          <div className="container">
            <div className="section-header">
              <h2>How QuickRide Works</h2>
              <p>Set up your recurring daily commute in three simple steps.</p>
            </div>
            <div className="grid-3">
              <div className="step-card">
                <div className="step-number">01</div>
                <h3>Create Your Account</h3>
                <p>Register as a commuter in under a minute and access your personal QuickRide dashboard.</p>
              </div>
              <div className="step-card">
                <div className="step-number">02</div>
                <h3>Book a Subscription</h3>
                <p>Enter your pickup and drop locations, preferred timings, start date, and choose Monthly, Quarterly, or Yearly.</p>
              </div>
              <div className="step-card">
                <div className="step-number">03</div>
                <h3>Ride Every Day</h3>
                <p>Complete simulated payment to activate your plan. Admin assigns your dedicated driver and vehicle.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Subscription Plan Highlights */}
        <section className="section section-blue" id="plans">
          <div className="container">
            <div className="section-header">
              <h2>Subscription Plans</h2>
              <p>Transparent flat pricing with no daily surge charges or booking stress.</p>
            </div>
            <PlanList loadingText="Loading subscription plans..." />
          </div>
        </section>

        {/* Benefits Section */}
        <section className="section section-alt" id="benefits">
          <div className="container">
            <div className="section-header">
              <h2>Why Commuters Choose QuickRide</h2>
              <p>Built specifically for predictable everyday travel to college and work.</p>
            </div>
            <div className="grid-3">
              <div className="card benefit-card">
                <div className="benefit-icon">&#128338;</div>
                <h3>On-Time Schedules</h3>
                <p>Your morning pickup and evening drop times are fixed so you never scramble for a last-minute cab.</p>
              </div>
              <div className="card benefit-card">
                <div className="benefit-icon">&#128179;</div>
                <h3>Predictable Monthly Cost</h3>
                <p>Pay once per billing cycle with zero rain-time or peak-hour surge pricing surprises.</p>
              </div>
              <div className="card benefit-card">
                <div className="benefit-icon">&#128104;&#8205;&#9992;&#65039;</div>
                <h3>Assigned Driver &amp; Vehicle</h3>
                <p>Travel with a familiar driver and well-maintained vehicle assigned directly to your route.</p>
              </div>
              <div className="card benefit-card">
                <div className="benefit-icon">&#127891;</div>
                <h3>Ideal for Students</h3>
                <p>Parents and students enjoy safe, dependable daily rides to and from campus.</p>
              </div>
              <div className="card benefit-card">
                <div className="benefit-icon">&#128188;</div>
                <h3>Built for Professionals</h3>
                <p>Start your workday stress-free with reliable door-to-office commuting.</p>
              </div>
              <div className="card benefit-card">
                <div className="benefit-icon">&#128202;</div>
                <h3>Full Dashboard Control</h3>
                <p>Track subscription status, driver details, payment records, and manage cancellations online.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer showDetails />
    </>
  );
}
