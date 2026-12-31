import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { ROUTES } from './config';
import { getUser } from './services/api';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PlansPage from './pages/PlansPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SubscriptionPage from './pages/SubscriptionPage';
import PaymentPage from './pages/PaymentPage';
import CustomerDashboardPage from './pages/CustomerDashboardPage';
import DriverDashboardPage from './pages/DriverDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

// Shows the page only to a logged-in user with the right role. Everyone else goes to the login page.
function ProtectedRoute({ role, children }) {
  const user = getUser();
  if (user?.role !== role) return <Navigate to={ROUTES.login} />;
  return children;
}

export default function App() {
  const location = useLocation();

  // Start at the top of each new page, or at the section for links like /#benefits
  useEffect(() => {
    if (location.hash) {
      document.querySelector(location.hash).scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location]);

  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route path={ROUTES.about} element={<AboutPage />} />
      <Route path={ROUTES.plans} element={<PlansPage />} />
      <Route path={ROUTES.login} element={<LoginPage />} />
      <Route path={ROUTES.register} element={<RegisterPage />} />
      <Route path={ROUTES.subscription} element={<SubscriptionPage />} />
      <Route
        path={ROUTES.payment}
        element={<ProtectedRoute role="customer"><PaymentPage /></ProtectedRoute>}
      />
      <Route
        path={ROUTES.customerDashboard}
        element={<ProtectedRoute role="customer"><CustomerDashboardPage /></ProtectedRoute>}
      />
      <Route
        path={ROUTES.driverDashboard}
        element={<ProtectedRoute role="driver"><DriverDashboardPage /></ProtectedRoute>}
      />
      <Route
        path={ROUTES.adminDashboard}
        element={<ProtectedRoute role="admin"><AdminDashboardPage /></ProtectedRoute>}
      />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  );
}
