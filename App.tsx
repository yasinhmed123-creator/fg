import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { useAuth } from './hooks/useAuth';

import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SubscribersPage from './pages/SubscribersPage';
import SubscriberDetailPage from './pages/SubscriberDetailPage';
import VouchersPage from './pages/VouchersPage';
import ProfilesPage from './pages/ProfilesPage';
import PppoeSessionsPage from './pages/PppoeSessionsPage';
import MikroTikPage from './pages/MikroTikPage';
import ReportsPage from './pages/ReportsPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';
import PortalLayout from './components/layout/PortalLayout';
import PortalLoginPage from './pages/portal/PortalLoginPage';
import PortalDashboardPage from './pages/portal/PortalDashboardPage';
import { UserRole } from './types';


// Wrapper to protect admin routes
const AdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { user } = useAuth();
    if (!user || user.role !== UserRole.Admin) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

// Wrapper to protect subscriber routes
const SubscriberRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { user } = useAuth();
    if (!user || user.role !== UserRole.Subscriber) {
        return <Navigate to="/portal/login" replace />;
    }
    return children;
};


const AppRoutes: React.FC = () => {
  return (
    <Router>
        <Routes>
            {/* Admin Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<AdminRoute><Layout /></AdminRoute>}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="subscribers" element={<SubscribersPage />} />
                <Route path="subscribers/:id" element={<SubscriberDetailPage />} />
                <Route path="vouchers" element={<VouchersPage />} />
                <Route path="profiles" element={<ProfilesPage />} />
                <Route path="sessions" element={<PppoeSessionsPage />} />
                <Route path="mikrotik" element={<MikroTikPage />} />
                <Route path="reports" element={<ReportsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="settings" element={<SettingsPage />} />
            </Route>

            {/* Subscriber Portal Routes */}
            <Route path="/portal/login" element={<PortalLoginPage />} />
             <Route path="/portal" element={<SubscriberRoute><PortalLayout><Outlet /></PortalLayout></SubscriberRoute>}>
                <Route index element={<Navigate to="/portal/dashboard" replace />} />
                <Route path="dashboard" element={<PortalDashboardPage />} />
            </Route>
            
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </Router>
  );
};

const App: React.FC = () => {
    return (
        <SettingsProvider>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </SettingsProvider>
    );
};

export default App;