import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { Save, RefreshCw, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';

const UniversalConfig = () => {
  const [file, setFile] = useState('config.json');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const files = [
    "config.json",
    "services.json",
    "system_config.json",
    "webhooks.json",
    "coupons.json",
    "blacklist.json",
    "painel.json"
  ];

  useEffect(() => {
    fetchFile();
  }, [file]);

  const fetchFile = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await axios.get(`/api/admin/config/raw/${file}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent(JSON.stringify(res.data, null, 2));
    } catch (error) {
      toast.error(`Erro ao ler ${file}`);
    } finally {
      setLoading(false);
    }
  };

  const saveFile = async () => {
    try {
      const parsed = JSON.parse(content);
      const token = localStorage.getItem('admin_token');
      await axios.post('/api/admin/config/raw', {
        filename: file,
        content: parsed
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Arquivo salvo com sucesso!');
    } catch (error) {
      toast.error('JSON Inválido ou Erro ao salvar.');
    }
  };

  return (
    <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h2 className="text-2xl font-bold font-unbounded text-white">Advanced Configuration</h2>
                <p className="text-xs text-text-dim font-mono mt-1">Direct Database Management Interface</p>
            </div>

            <div className="flex gap-2 w-full md:w-auto">
                <select
                    value={file}
                    onChange={(e) => setFile(e.target.value)}
                    className="flex-1 md:flex-none bg-void-surface border border-void-border rounded-lg px-4 py-2 text-sm text-white focus:border-cyber-red outline-none font-mono"
                >
                    {files.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
                <Button onClick={fetchFile} variant="outline" size="icon" className="border-void-border">
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
                <Button onClick={saveFile} className="bg-cyber-red hover:bg-cyber-red/80 text-white font-bold">
                    <Save className="w-4 h-4 mr-2" /> SAVE
                </Button>
            </div>
        </div>

        <div className="bg-black border border-void-border rounded-xl overflow-hidden shadow-2xl relative group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-red/50 to-purple-600/50"></div>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full h-[65vh] bg-black/80 text-cyber-green font-mono text-sm p-6 outline-none resize-none leading-relaxed selection:bg-cyber-green/20"
                spellCheck="false"
            />
            <div className="absolute bottom-4 right-4 text-xs font-mono text-text-dim opacity-50 group-hover:opacity-100 transition-opacity">
                {content.length} chars
            </div>
        </div>

        <div className="flex items-center gap-2 p-4 bg-void-surface/50 border border-cyber-yellow/20 rounded-lg text-cyber-yellow text-xs font-mono">
            <AlertTriangle className="w-4 h-4" />
            <span>WARNING: Direct modifications bypass some validation layers. Ensure JSON syntax is strictly valid.</span>
        </div>
    </div>
  );
};

export default UniversalConfig;
