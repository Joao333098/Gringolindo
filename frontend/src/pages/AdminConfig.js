import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Save, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminConfig = () => {
  const [config, setConfig] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    setLoading(true);
    try {
      const baseUrl = process.env.REACT_APP_BACKEND_URL || '';
      // Retrieve token from localStorage if implementing auth
      const token = localStorage.getItem('access_token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.get(`${baseUrl}/api/admin/config/raw`, { headers });
      setConfig(JSON.stringify(response.data, null, 2));
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Falha ao carregar configuração. Verifique permissões.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      // Validate JSON
      const parsedConfig = JSON.parse(config);

      const baseUrl = process.env.REACT_APP_BACKEND_URL || '';
      const token = localStorage.getItem('access_token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await axios.post(`${baseUrl}/api/admin/config/raw`, { content: parsedConfig }, { headers });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      if (err instanceof SyntaxError) {
        setError("JSON Inválido. Corrija a sintaxe antes de salvar.");
      } else {
        setError("Erro ao salvar configuração.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black font-unbounded text-white">
            ADMIN <span className="text-cyber-red">MASTER</span>
          </h1>
          <p className="text-text-secondary font-mono text-sm">
            EDITAR RAW CONFIGURATION (JSON)
          </p>
        </div>

        <div className="flex items-center gap-2">
           <button
             onClick={fetchConfig}
             className="p-2 text-text-secondary hover:text-white transition-colors"
             title="Recarregar"
           >
             <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
           </button>
           <button
             onClick={handleSave}
             disabled={saving || loading}
             className={`
               flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all
               ${success ? 'bg-cyber-green text-black' : 'bg-cyber-red text-white hover:bg-red-600'}
               disabled:opacity-50 disabled:cursor-not-allowed
             `}
           >
             {success ? (
               <>
                 <CheckCircle className="w-4 h-4" /> SALVO
               </>
             ) : (
               <>
                 <Save className="w-4 h-4" /> {saving ? 'SALVANDO...' : 'SALVAR ALTERAÇÕES'}
               </>
             )}
           </button>
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/50 p-4 rounded-lg flex items-center gap-3 text-red-200"
        >
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <span className="font-mono text-sm">{error}</span>
        </motion.div>
      )}

      <div className="relative">
        <textarea
          value={config}
          onChange={(e) => setConfig(e.target.value)}
          className="w-full h-[70vh] bg-void-surface border border-void-border rounded-xl p-4 font-mono text-sm text-text-primary focus:border-cyber-red focus:outline-none resize-none"
          spellCheck="false"
        />
        <div className="absolute bottom-4 right-4 text-xs font-mono text-text-dim bg-void-surface px-2 py-1 rounded border border-void-border">
          LINES: {config.split('\n').length}
        </div>
      </div>
    </div>
  );
};

export default AdminConfig;
