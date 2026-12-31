import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../config';
import { getPlans } from '../services/api';
import { formatMoney } from '../utils/format';

// Used on the Home page and the Plans page
export default function PlanList({ loadingText }) {
  const [plans, setPlans] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getPlans()
      .then((data) => setPlans(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="alert alert-error show" role="alert">{error}</div>;

  return (
    <div className="grid-3">
      {!plans && <p className="loading-text grid-full-row">{loadingText}</p>}

      {plans?.map((plan) => (
        <div key={plan.name} className={plan.popular ? 'plan-card featured' : 'plan-card'}>
          {plan.popular && <span className="popular-badge">Most Popular</span>}
          <h3>{plan.name}</h3>
          <p className="plan-tagline">{plan.tagline}</p>
          <div className="plan-price">{formatMoney(plan.price)}</div>
          <div className="plan-duration">for {plan.durationDays} days</div>
          {plan.savings && <span className="plan-savings">{plan.savings}</span>}
          <ul className="plan-features">
            {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <Link
            to={`${ROUTES.subscription}?plan=${plan.name}`}
            className={plan.popular ? 'btn btn-primary btn-block' : 'btn btn-outline btn-block'}
          >
            Choose {plan.name}
          </Link>
        </div>
      ))}
    </div>
  );
}
