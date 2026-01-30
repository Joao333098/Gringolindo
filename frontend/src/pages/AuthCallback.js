import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';

const AuthCallback = ({ onLogin }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const code = searchParams.get('code');

  useEffect(() => {
    const authenticate = async () => {
      if (!code) {
        navigate('/login');
        return;
      }

      try {
        const response = await axios.post('/api/auth/discord/callback', {
          code,
          redirect_uri: window.location.origin + '/auth/callback'
        });

        const { access_token, user } = response.data;
        localStorage.setItem('admin_token', access_token);
        localStorage.setItem('user_data', JSON.stringify(user));

        onLogin(user);
        toast.success(`Bem-vindo, ${user.username}!`);
        navigate('/');
      } catch (error) {
        console.error('Login failed', error);
        toast.error('Falha no login com Discord');
        navigate('/login');
      }
    };

    authenticate();
  }, [code, navigate, onLogin]);

  return (
    <div className="min-h-screen bg-void flex items-center justify-center flex-col gap-4">
      <div className="w-16 h-16 border-4 border-cyber-red border-t-transparent rounded-full animate-spin"></div>
      <p className="text-cyber-red font-mono animate-pulse">AUTENTICANDO NO SISTEMA...</p>
    </div>
  );
};

export default AuthCallback;
