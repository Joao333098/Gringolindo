import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, QrCode, CheckCircle } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, product, pixData }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(pixData.qr_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-void-surface border border-cyber-red/30 p-6 rounded-xl w-full max-w-md shadow-[0_0_30px_rgba(255,0,60,0.15)]"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-black font-unbounded text-white mb-2">PAGAMENTO <span className="text-cyber-red">PIX</span></h2>
              <p className="text-text-secondary">Você está comprando: <span className="text-white font-bold">{product?.nome}</span></p>
              <div className="mt-2 text-xl text-cyber-green font-mono">R$ {product?.preco_final}</div>
            </div>

            <div className="bg-white p-4 rounded-lg mx-auto w-48 h-48 flex items-center justify-center mb-6 relative overflow-hidden group">
              {/* Placeholder for QR Code generation logic or Image */}
              <QrCode className="w-full h-full text-black" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="text-white text-xs font-mono">SCAN ME</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-void-highlight p-3 rounded-lg border border-void-border flex items-center justify-between">
                <code className="text-xs text-text-dim truncate max-w-[200px] font-mono">
                  {pixData?.qr_code || "000201..."}
                </code>
                <button
                  onClick={handleCopy}
                  className="p-2 hover:bg-white/5 rounded-md transition-colors"
                >
                  {copied ? <CheckCircle className="w-4 h-4 text-cyber-green" /> : <Copy className="w-4 h-4 text-cyber-red" />}
                </button>
              </div>

              <div className="text-center">
                <p className="text-xs text-text-dim animate-pulse">Aguardando confirmação automática...</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
