import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

const AuthCallback = ({ onLogin }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const code = searchParams.get('code');

  useEffect(() => {
    const exchangeCode = async () => {
      if (!code) {
        toast.error('Código de autorização inválido');
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/auth/discord/callback`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code })
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem('admin_token', data.access_token);
          toast.success(`Bem-vindo, ${data.user.username}`);
          onLogin();
          navigate('/');
        } else {
          toast.error('Falha na autenticação Discord');
          navigate('/login');
        }
      } catch (error) {
        console.error(error);
        toast.error('Erro de conexão com servidor');
        navigate('/login');
      }
    };

    exchangeCode();
  }, [code, navigate, onLogin]);

  return (
    <div className="min-h-screen bg-void flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-cyber-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h2 className="text-xl font-unbounded text-white animate-pulse">AUTENTICANDO...</h2>
      </div>
    </div>
  );
};

export default AuthCallback;
