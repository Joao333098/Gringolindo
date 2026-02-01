import React, { useState, useEffect } from 'react';
import { Save, FileJson, RefreshCw, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

const AdminConfig = () => {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/admin/config/files`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setFiles(data.files || []);
      } else {
        toast.error('Acesso negado ou erro ao listar arquivos');
      }
    } catch (e) {
      toast.error('Erro de conexão');
    }
  };

  const loadFile = async (filename) => {
    setLoading(true);
    setSelectedFile(filename);
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/admin/config/raw?filename=${filename}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setContent(JSON.stringify(data, null, 2));
      } else {
        toast.error('Erro ao ler arquivo');
      }
    } catch (e) {
      toast.error('Erro de conexão');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Validate JSON
      let parsed;
      try {
        parsed = JSON.parse(content);
      } catch (e) {
        toast.error('JSON inválido! Verifique a sintaxe.');
        setSaving(false);
        return;
      }

      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/admin/config/raw?filename=${selectedFile}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(parsed)
      });

      if (res.ok) {
        toast.success('Arquivo salvo com sucesso!');
      } else {
        toast.error('Erro ao salvar');
      }
    } catch (e) {
      toast.error('Erro de conexão');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-unbounded text-white">EDITOR AVANÇADO (JSON)</h1>
        <button
            onClick={fetchFiles}
            className="p-2 hover:bg-white/5 rounded-lg text-text-secondary"
        >
            <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
        {/* Sidebar File List */}
        <div className="glass-card rounded-xl p-4 overflow-y-auto">
            <h3 className="font-mono text-xs text-text-dim uppercase mb-4">Arquivos de Configuração</h3>
            <div className="space-y-2">
                {files.map(file => (
                    <button
                        key={file}
                        onClick={() => loadFile(file)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-mono transition-colors flex items-center gap-2 ${
                            selectedFile === file
                            ? 'bg-cyber-red/20 text-cyber-red border border-cyber-red/30'
                            : 'text-text-secondary hover:bg-white/5 hover:text-white'
                        }`}
                    >
                        <FileJson className="w-4 h-4" />
                        {file}
                    </button>
                ))}
            </div>
        </div>

        {/* Editor Area */}
        <div className="lg:col-span-3 glass-card rounded-xl flex flex-col overflow-hidden">
            {selectedFile ? (
                <>
                    <div className="p-4 border-b border-white/5 flex items-center justify-between bg-void-highlight">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-mono text-white">{selectedFile}</span>
                            <span className="text-xs text-text-dim ml-2 px-2 py-0.5 border border-white/10 rounded">JSON</span>
                        </div>
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="bg-cyber-red hover:bg-cyber-red-dim text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
                        >
                            {saving ? (
                                <RefreshCw className="w-4 h-4 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            SALVAR ALTERAÇÕES
                        </button>
                    </div>

                    <div className="flex-1 relative">
                        {loading ? (
                            <div className="absolute inset-0 flex items-center justify-center text-cyber-red">
                                <RefreshCw className="w-8 h-8 animate-spin" />
                            </div>
                        ) : (
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className="w-full h-full bg-void-surface text-text-primary font-mono text-sm p-4 outline-none resize-none custom-scrollbar leading-relaxed"
                                spellCheck="false"
                            />
                        )}
                    </div>
                </>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-text-dim p-8 text-center">
                    <AlertTriangle className="w-12 h-12 mb-4 opacity-50" />
                    <p className="font-mono">Selecione um arquivo para editar</p>
                    <p className="text-xs mt-2 max-w-md">
                        ATENÇÃO: Alterações incorretas nestes arquivos podem quebrar o sistema.
                        Faça backup antes de salvar.
                    </p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AdminConfig;
