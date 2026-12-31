import { Link } from 'react-router';
import { ROUTES } from '../config';

// <Footer /> shows only the copyright line. <Footer showDetails /> also shows links and contact details.
export default function Footer({ showDetails }) {
  return (
    <footer className="site-footer">
      <div className="container">
        {showDetails && (
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>Quick<span>Ride</span></h3>
              <p>Reliable monthly pickup and drop subscriptions designed for students, office employees, and working professionals.</p>
            </div>
            <div className="footer-col">
              <h4>Platform</h4>
              <ul>
                <li><Link to={ROUTES.home}>Home</Link></li>
                <li><Link to={ROUTES.about}>About QuickRide</Link></li>
                <li><Link to={ROUTES.plans}>Subscription Plans</Link></li>
                <li><Link to={ROUTES.subscription}>Book a Ride</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li>Email: support@quickride.in</li>
                <li>Phone: +91 98765 43210</li>
                <li>Hours: Mon–Sat, 7 AM – 9 PM</li>
                <li>Bengaluru, India</li>
              </ul>
            </div>
          </div>
        )}
        <div className={showDetails ? 'footer-bottom' : 'footer-bottom footer-simple'}>
          &copy; 2026 QuickRide. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
