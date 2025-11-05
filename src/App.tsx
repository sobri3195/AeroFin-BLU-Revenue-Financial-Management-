import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BillingPage from './pages/BillingPage';
import PaymentPage from './pages/PaymentPage';
import ClaimsPage from './pages/ClaimsPage';
import ARAPPage from './pages/ARAPPage';
import BudgetPage from './pages/BudgetPage';
import GeneralLedgerPage from './pages/GeneralLedgerPage';
import AssetPage from './pages/AssetPage';
import PNBPPage from './pages/PNBPPage';
import ReportsPage from './pages/ReportsPage';
import AdminPage from './pages/AdminPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/billing" element={<BillingPage />} />
                  <Route path="/payment" element={<PaymentPage />} />
                  <Route path="/claims" element={<ClaimsPage />} />
                  <Route path="/ar-ap" element={<ARAPPage />} />
                  <Route path="/budget" element={<BudgetPage />} />
                  <Route path="/gl" element={<GeneralLedgerPage />} />
                  <Route path="/asset" element={<AssetPage />} />
                  <Route path="/pnbp" element={<PNBPPage />} />
                  <Route path="/reports" element={<ReportsPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
