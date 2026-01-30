import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TicketConfig from './pages/TicketConfig';
import SaldoManager from './pages/SaldoManager';
import PaymentConfig from './pages/PaymentConfig';
import EntregaLogs from './pages/EntregaLogs';
import BotConfig from './pages/BotConfig';
import ProjectDownload from './pages/ProjectDownload';
import GratianManager from './pages/GratianManager';
import AuthCallback from './pages/AuthCallback';
import ShellSelector from './components/ShellSelector';
import StoreHome from './components/StoreHome';
import UniversalConfig from './components/admin/UniversalConfig';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
        const token = localStorage.getItem('admin_token');
        if (!token) {
            setLoading(false);
            return;
        }

        try {
            // Using fetch to avoid axios setup complexity in App.js for now
            const res = await fetch('/api/auth/verify', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setIsAuthenticated(true);
                const savedUser = localStorage.getItem('user_data');
                if (savedUser) setUser(JSON.parse(savedUser));
            } else {
                localStorage.removeItem('admin_token');
            }
        } catch (e) {
            localStorage.removeItem('admin_token');
        } finally {
            setLoading(false);
        }
    };
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-void flex items-center justify-center">
        <div className="text-cyber-red font-mono animate-pulse tracking-widest">
          INICIALIZANDO SISTEMA...
        </div>
      </div>
    );
  }

  return (
    <div className="App bg-void min-h-screen text-text-primary font-mono">
      <Router>
        <Routes>
          {/* Public Route: Auth Callback */}
          <Route path="/auth/callback" element={<AuthCallback onLogin={(u) => { setIsAuthenticated(true); setUser(u); }} />} />

          {/* Login Route */}
          <Route path="/login" element={
            !isAuthenticated ? <Login onLogin={() => setIsAuthenticated(true)} /> : <Navigate to="/" />
          } />

          {/* Protected Routes (Wrapped in Shell) */}
          <Route path="/*" element={
            isAuthenticated ? (
              <ShellSelector>
                <Routes>
                  <Route path="/" element={<StoreHome user={user} />} />
                  <Route path="/orders" element={<Dashboard />} />
                  <Route path="/saldo" element={<SaldoManager />} />
                  <Route path="/system" element={<UniversalConfig />} />

                  {/* Admin Legacy Routes */}
                  <Route path="/admin" element={<Dashboard />} />
                  <Route path="/ticket" element={<TicketConfig />} />
                  <Route path="/payments" element={<PaymentConfig />} />
                  <Route path="/entregas" element={<EntregaLogs />} />
                  <Route path="/bot" element={<BotConfig />} />
                  <Route path="/download" element={<ProjectDownload />} />
                  <Route path="/gratian" element={<GratianManager />} />
                </Routes>
              </ShellSelector>
            ) : (
              <Navigate to="/login" />
            )
          } />
        </Routes>
      </Router>
      <Toaster 
        theme="dark"
        toastOptions={{
          style: {
            background: '#050505',
            border: '1px solid #222',
            color: '#EDEDED',
          },
          className: 'font-mono'
        }}
      />
    </div>
  );
}

export default App;
