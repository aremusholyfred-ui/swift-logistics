import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useState, useEffect } from 'react';
import { User } from './lib/types';
import { mockDb } from './lib/mock-db';

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import UserDashboard from './pages/user/Dashboard';
import RequestShipment from './pages/user/RequestShipment';
import ShipmentHistory from './pages/user/ShipmentHistory';
import DispatcherDashboard from './pages/dispatcher/Dashboard';
import AvailableJobs from './pages/dispatcher/AvailableJobs';
import WalletPage from './pages/dispatcher/Wallet';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminShipments from './pages/admin/Shipments';
import AdminSettings from './pages/admin/Settings';

function App() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(mockDb.getCurrentUser());
  }, []);

  const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) => {
    if (!user) return <Navigate to="/auth" replace />;
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }
    return <>{children}</>;
  };

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage onAuth={(u) => setUser(u)} />} />
          
          {/* User Routes */}
          <Route path="/user/*" element={
            <ProtectedRoute allowedRoles={['user']}>
              <Routes>
                <Route path="dashboard" element={<UserDashboard user={user!} />} />
                <Route path="request" element={<RequestShipment user={user!} />} />
                <Route path="history" element={<ShipmentHistory user={user!} />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </ProtectedRoute>
          } />

          {/* Dispatcher Routes */}
          <Route path="/dispatcher/*" element={
            <ProtectedRoute allowedRoles={['dispatcher']}>
              <Routes>
                <Route path="dashboard" element={<DispatcherDashboard user={user!} />} />
                <Route path="jobs" element={<AvailableJobs user={user!} />} />
                <Route path="wallet" element={<WalletPage user={user!} />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin/*" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard user={user!} />} />
                <Route path="users" element={<AdminUsers user={user!} />} />
                <Route path="shipments" element={<AdminShipments user={user!} />} />
                <Route path="settings" element={<AdminSettings user={user!} />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster position="top-center" expand={true} richColors />
      </div>
    </Router>
  );
}

export default App;
