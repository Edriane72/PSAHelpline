import { Navigate, Route, Routes } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import HomePage from './pages/HomePage';
import OrderFlowPage from './pages/OrderFlowPage';
import TrackOrderPage from './pages/TrackOrderPage';
import HelpFaqsPage from './pages/HelpFaqsPage';
import UserAgreementPage from './pages/UserAgreementPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

export default function App() {
  return (
    <OrderProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/order" element={<OrderFlowPage />} />
        <Route path="/track" element={<TrackOrderPage />} />
        <Route path="/faqs" element={<HelpFaqsPage />} />
        <Route path="/user-agreement" element={<UserAgreementPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </OrderProvider>
  );
}
