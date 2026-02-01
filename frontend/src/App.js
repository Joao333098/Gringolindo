import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import Login from './pages/Login';
import StoreHome from './pages/StoreHome';
import AdminConfig from './pages/AdminConfig';
import ShellSelector from './components/ShellSelector';
import './App.css';

// Componente para rotas protegidas
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('access_token');
  // Validação simples (token existe). Idealmente validaria com backend.
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      {isLoginPage ? (
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      ) : (
        <ShellSelector>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Navigate to="/store" replace />} />
            <Route path="/store" element={<StoreHome />} />

            {/* Protected Routes */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminConfig />
              </ProtectedRoute>
            } />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/store" replace />} />
          </Routes>
        </ShellSelector>
      )}
    </>
  );
}

function App() {
  return (
    <div className="App bg-void min-h-screen text-text-primary font-mono selection:bg-cyber-red selection:text-white">
      <Router>
        <AppContent />
      </Router>
      <Toaster 
        theme="dark"
        toastOptions={{
          style: {
            background: '#0A0A0A',
            border: '1px solid #FF003C',
            color: '#EDEDED',
          }
        }}
      />
    </div>
  );
}

export default App;
