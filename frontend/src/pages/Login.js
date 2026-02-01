import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Shield, Key } from 'lucide-react';
import { toast } from 'sonner';
import KSLogo from '../components/ui/KSLogo';

const Login = ({ onLogin }) => {
  const [showAdmin, setShowAdmin] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleDiscordLogin = async () => {
    setLoading(true);
    try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/auth/discord/login`);
        const data = await response.json();
        if (data.url) {
            window.location.href = data.url;
        } else {
            toast.error('Erro ao iniciar login Discord');
        }
    } catch (e) {
        toast.error('Erro de conexão');
    } finally {
        setLoading(false);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('admin_token', data.access_token);
        toast.success('ACESSO AUTORIZADO');
        onLogin();
        navigate('/');
      } else {
        toast.error('CREDENCIAIS INVÁLIDAS');
      }
    } catch (error) {
      toast.error('ERRO DE CONEXÃO');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-void flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-void" />
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #FF003C 1px, #FF003C 2px)',
            backgroundSize: '100% 4px'
        }}
      />
      
      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="glass-card rounded-3xl p-8 border border-cyber-red/30 shadow-[0_0_50px_rgba(255,0,60,0.1)]">
          {/* Logo/Header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-6">
                 <KSLogo size="large" />
            </div>
            <p className="text-text-secondary font-mono text-sm tracking-widest uppercase">
              Secure Access Gateway
            </p>
          </div>

          {!showAdmin ? (
              <div className="space-y-6">
                  <button
                    onClick={handleDiscordLogin}
                    disabled={loading}
                    className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-unbounded py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
                  >
                      {loading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                          <Zap className="w-5 h-5 fill-current" />
                      )}
                      LOGIN COM DISCORD
                  </button>

                  <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-white/10"></div>
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-void-surface px-2 text-text-dim">Opções de Acesso</span>
                      </div>
                  </div>

                  <button
                    onClick={() => setShowAdmin(true)}
                    className="w-full text-text-dim hover:text-cyber-red text-xs font-mono py-2 transition-colors"
                  >
                      Acesso Administrativo (Legacy)
                  </button>
              </div>
          ) : (
              <form onSubmit={handleAdminSubmit} className="space-y-6">
                <div className="form-group">
                  <label className="text-xs font-mono text-cyber-red mb-1 block">USUÁRIO ADMIN</label>
                  <input
                    type="text"
                    className="w-full bg-void-highlight border border-white/10 rounded-lg px-4 py-3 text-white focus:border-cyber-red outline-none transition-colors font-mono"
                    placeholder="vovo"
                    value={credentials.username}
                    onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="text-xs font-mono text-cyber-red mb-1 block">SENHA</label>
                  <input
                    type="password"
                    className="w-full bg-void-highlight border border-white/10 rounded-lg px-4 py-3 text-white focus:border-cyber-red outline-none transition-colors font-mono"
                    placeholder="••••••••"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full cyber-btn py-3 rounded-lg text-sm"
                >
                  {loading ? 'VERIFICANDO...' : 'ACESSAR PAINEL'}
                </button>

                <button
                    type="button"
                    onClick={() => setShowAdmin(false)}
                    className="w-full text-text-dim hover:text-white text-xs font-mono py-2"
                >
                    Voltar
                </button>
              </form>
          )}

          {/* Status Info */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex items-center justify-between text-[10px] font-mono text-text-dim">
              <span>SYSTEM: ONLINE</span>
              <span>ENC: AES-256</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
