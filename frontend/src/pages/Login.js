import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { KSLogo } from '../components/ui/KSLogo';
import { Loader2 } from 'lucide-react';

const Login = () => {
  const [loading, setLoading] = useState(false);

  const handleDiscordLogin = async () => {
    setLoading(true);
    try {
      // Usar a URL atual para callback
      const callbackUrl = window.location.origin + '/auth/callback';
      const response = await axios.get(`/api/auth/discord/login?redirect_uri=${encodeURIComponent(callbackUrl)}`);

      if (response.data.url) {
        window.location.href = response.data.url;
      } else if (response.data.mode === 'setup') {
         toast.warning("Discord não configurado. Usando modo DEV.");
         // Redirect to callback with DEV CODE
         window.location.href = `${callbackUrl}?code=DEV_MODE_CODE`;
      }
    } catch (error) {
      console.error(error);
      toast.error('Erro ao conectar com servidor');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-void flex flex-col items-center justify-center relative overflow-hidden p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyber-red/5 via-void to-void"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-red to-transparent opacity-50"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-sm"
      >
        <div className="glass-card p-8 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyber-red/50 group-hover:bg-cyber-red transition-colors duration-500"></div>

          <div className="flex justify-center mb-12 relative">
            <div className="absolute inset-0 bg-cyber-red/20 blur-3xl rounded-full opacity-20 animate-pulse"></div>
            <KSLogo className="scale-125 relative z-10" />
          </div>

          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-bold text-white font-unbounded tracking-wider">SYSTEM ACCESS</h2>
              <p className="text-xs text-text-dim font-mono">Autenticação requerida para continuar</p>
            </div>

            <button
              onClick={handleDiscordLogin}
              disabled={loading}
              className="w-full bg-[#5865F2] hover:bg-[#4752C4] disabled:opacity-50 text-white py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-3 group/btn relative overflow-hidden shadow-lg shadow-[#5865F2]/20"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
              {loading ? (
                <Loader2 className="animate-spin w-5 h-5" />
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 127.14 96.36" fill="currentColor">
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.11,77.11,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.82,105.82,0,0,0,126.6,80.22c1.24-18.87-2.93-42.13-18.9-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,54,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.23,53,91.1,65.69,84.69,65.69Z"/>
                </svg>
              )}
              <span className="relative z-10 font-mono">LOGIN_DISCORD</span>
            </button>

            <div className="flex justify-between items-center text-[10px] text-text-dim font-mono uppercase">
                 <span>v2.1.0</span>
                 <span className="animate-pulse text-cyber-green">SERVER: ONLINE</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
