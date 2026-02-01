import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, ShieldAlert } from 'lucide-react';
import KSLogo from '../components/ui/KSLogo';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Função para login Mock (Desenvolvimento/Demonstração)
  const handleMockLogin = async () => {
    if (process.env.NODE_ENV === 'production') {
       alert("Mock login is disabled in production.");
       return;
    }
    setLoading(true);
    try {
      const baseUrl = process.env.REACT_APP_BACKEND_URL || '';
      // Envia um código falso para acionar o Mock Login no backend
      const response = await axios.post(`${baseUrl}/api/auth/discord/login`, {
        code: "mock_code_dev_env"
      });

      const { access_token, user } = response.data;
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(user));

      navigate('/admin');
    } catch (error) {
      console.error("Login failed", error);
      alert("Falha no login.");
    } finally {
      setLoading(false);
    }
  };

  const handleDiscordLogin = () => {
     // Em produção, redirecionar para URL real do Discord
     // Em desenvolvimento, permitir mock se client_id não estiver configurado
     const clientId = process.env.REACT_APP_DISCORD_CLIENT_ID;

     if (clientId) {
        const redirectUri = encodeURIComponent(`${window.location.origin}/auth/callback`);
        window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=identify`;
     } else {
        if (process.env.NODE_ENV !== 'production') {
           // Fallback para dev
           if (window.confirm("CLIENT_ID não configurado. Usar Mock Login (DEV ONLY)?")) {
              handleMockLogin();
           }
        } else {
           alert("Erro de configuração: CLIENT_ID ausente.");
        }
     }
  };

  return (
    <div className="min-h-screen bg-void flex items-center justify-center p-4 relative overflow-hidden">
       {/* Background Effects */}
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
       <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyber-red/20 blur-[120px] rounded-full animate-pulse" />

       <motion.div
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ duration: 0.5 }}
         className="w-full max-w-md bg-void-surface border border-void-border p-8 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10"
       >
         <div className="mb-8 flex justify-center">
           <KSLogo className="scale-125" />
         </div>

         <div className="text-center mb-8">
           <h2 className="text-2xl font-bold text-white mb-2">BEM-VINDO AO SISTEMA</h2>
           <p className="text-text-secondary text-sm">Faça login para acessar o painel administrativo</p>
         </div>

         <div className="space-y-4">
           <button
             onClick={handleDiscordLogin}
             disabled={loading}
             className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-3 group"
           >
             {loading ? (
               <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
             ) : (
               <>
                 <User className="w-5 h-5" />
                 ENTRAR COM DISCORD
               </>
             )}
           </button>

           <div className="relative flex py-2 items-center">
             <div className="flex-grow border-t border-void-border"></div>
             <span className="flex-shrink-0 mx-4 text-gray-600 text-xs">ACESSO RESTRITO</span>
             <div className="flex-grow border-t border-void-border"></div>
           </div>

           <div className="bg-cyber-red/5 border border-cyber-red/10 rounded-lg p-3 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-cyber-red shrink-0 mt-0.5" />
              <div className="text-xs text-text-secondary">
                <span className="text-cyber-red font-bold block mb-1">ÁREA PROTEGIDA</span>
                Acesso exclusivo para administradores da Kaeli System. Todas as ações são monitoradas.
              </div>
           </div>
         </div>
       </motion.div>
    </div>
  );
};

export default Login;
