import { NavLink } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PlanList from '../components/PlanList';
import { ROUTES } from '../config';

export default function PlansPage() {
  return (
    <>
      <title>Subscription Plans – QuickRide</title>
      <Navbar>
        <li><NavLink to={ROUTES.home}>Home</NavLink></li>
        <li><NavLink to={ROUTES.about}>About</NavLink></li>
        <li><NavLink to={ROUTES.plans}>Plans</NavLink></li>
        <li><NavLink to={ROUTES.subscription}>Book Ride</NavLink></li>
      </Navbar>

      <main>
        <section className="page-banner">
          <div className="container">
            <h1>Subscription Plans</h1>
            <p>Compare Monthly, Quarterly, and Yearly options. Pricing is fetched directly from the QuickRide server.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <PlanList loadingText="Loading plans..." />
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2>Plan Comparison</h2>
              <p>Every plan includes fixed pickup &amp; drop timing and an assigned driver.</p>
            </div>
            <div className="panel">
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Monthly</th>
                      <th>Quarterly</th>
                      <th>Yearly</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Validity</strong></td>
                      <td>30 days</td>
                      <td>90 days</td>
                      <td>365 days</td>
                    </tr>
                    <tr>
                      <td><strong>Fixed Pickup &amp; Drop</strong></td>
                      <td>Included</td>
                      <td>Included</td>
                      <td>Included</td>
                    </tr>
                    <tr>
                      <td><strong>Assigned Driver &amp; Vehicle</strong></td>
                      <td>Yes</td>
                      <td>Priority</td>
                      <td>Priority + Backup</td>
                    </tr>
                    <tr>
                      <td><strong>Price Lock Guarantee</strong></td>
                      <td>1 month</td>
                      <td>3 months</td>
                      <td>12 months</td>
                    </tr>
                    <tr>
                      <td><strong>Online Management &amp; Cancellation</strong></td>
                      <td>Yes</td>
                      <td>Yes</td>
                      <td>Yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
