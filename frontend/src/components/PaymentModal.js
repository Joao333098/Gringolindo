import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Loader2, QrCode, CheckCircle, AlertCircle, Wallet, Copy } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const PaymentModal = ({ open, onClose, service, user, onPurchaseSuccess }) => {
  const [step, setStep] = useState('confirm'); // confirm, processing, success, add_balance
  const [loading, setLoading] = useState(false);
  const [pixData, setPixData] = useState(null);

  if (!service) return null;

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('admin_token');
      const response = await axios.post(
        '/api/store/purchase',
        { service_id: service.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStep('success');
      onPurchaseSuccess(response.data.new_balance);
      toast.success('Compra realizada com sucesso!');
    } catch (error) {
      if (error.response?.status === 400 && error.response?.data?.detail?.includes('Saldo insuficiente')) {
         toast.error('Saldo insuficiente para esta compra.');
         setStep('add_balance');
      } else {
         toast.error(error.response?.data?.detail || 'Erro ao processar compra');
      }
    } finally {
      setLoading(false);
    }
  };

  const generatePix = async (amount) => {
      setLoading(true);
      try {
          const token = localStorage.getItem('admin_token');
          const response = await axios.post(
              '/api/payment/pix',
              { amount: amount },
              { headers: { Authorization: `Bearer ${token}` } }
          );
          setPixData(response.data);
      } catch (error) {
          toast.error("Erro ao gerar Pix");
      } finally {
          setLoading(false);
      }
  };

  const copyPix = () => {
      if (pixData?.qr_code) {
          navigator.clipboard.writeText(pixData.qr_code);
          toast.success("Código Pix copiado!");
      }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-void-surface border-void-border text-text-primary sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-unbounded text-cyber-red">
              {step === 'add_balance' ? 'Adicionar Saldo' : 'Confirmar Compra'}
          </DialogTitle>
          <DialogDescription className="text-text-dim">
            {step === 'add_balance'
                ? 'Seu saldo é insuficiente. Adicione fundos via Pix.'
                : `Você está adquirindo: ${service.nome}`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
            <AnimatePresence mode="wait">
                {step === 'confirm' && (
                    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-void-highlight rounded-lg border border-white/5">
                            <span className="text-sm font-mono text-text-secondary">Preço</span>
                            <span className="text-xl font-bold font-mono text-cyber-green">R$ {service.preco_final.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center px-2">
                             <span className="text-xs text-text-dim">Seu Saldo:</span>
                             <span className={`text-xs font-bold ${user?.saldo >= service.preco_final ? 'text-cyber-green' : 'text-cyber-red'}`}>
                                 R$ {user?.saldo?.toFixed(2) || '0.00'}
                             </span>
                        </div>
                    </motion.div>
                )}

                {step === 'success' && (
                    <motion.div initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} className="flex flex-col items-center py-6 text-center">
                        <div className="w-16 h-16 rounded-full bg-cyber-green/20 flex items-center justify-center mb-4">
                            <CheckCircle className="w-8 h-8 text-cyber-green" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Compra Confirmada!</h3>
                        <p className="text-sm text-text-dim">Seu produto foi entregue no seu inventário/DM.</p>
                    </motion.div>
                )}

                {step === 'add_balance' && (
                    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-4">
                        {!pixData ? (
                            <div className="grid grid-cols-2 gap-3">
                                {[5, 10, 20, 50].map((val) => (
                                    <Button key={val} variant="outline" className="border-cyber-red/50 hover:bg-cyber-red/10 h-12" onClick={() => generatePix(val)}>
                                        R$ {val},00
                                    </Button>
                                ))}
                                <div className="col-span-2">
                                     <Button variant="outline" className="w-full border-white/10" onClick={() => generatePix(service.preco_final - (user?.saldo || 0))}>
                                        Completar (R$ {(service.preco_final - (user?.saldo || 0)).toFixed(2)})
                                     </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-48 h-48 bg-white p-2 rounded-lg">
                                    {/* Mock QR Display */}
                                    <div className="w-full h-full bg-black flex items-center justify-center text-xs text-white">
                                        QR CODE MOCK
                                    </div>
                                </div>
                                <div className="w-full">
                                    <p className="text-xs text-center text-text-dim mb-2">Escaneie ou copie o código</p>
                                    <Button onClick={copyPix} className="w-full gap-2 bg-void-highlight hover:bg-void-border text-white border border-white/10">
                                        <Copy className="w-4 h-4" />
                                        Copiar Código Pix
                                    </Button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
            {step === 'confirm' && (
                <Button
                    onClick={handlePurchase}
                    disabled={loading}
                    className="w-full bg-cyber-red hover:bg-cyber-red/80 text-white font-bold tracking-wider"
                >
                    {loading ? <Loader2 className="animate-spin mr-2" /> : <Wallet className="mr-2 w-4 h-4" />}
                    CONFIRMAR COMPRA
                </Button>
            )}
            {step === 'success' && (
                <Button onClick={onClose} className="w-full bg-void-highlight border border-white/10 hover:bg-void-border">
                    FECHAR
                </Button>
            )}
            {step === 'add_balance' && pixData && (
                <Button variant="ghost" onClick={() => setPixData(null)} className="text-text-dim">
                    Voltar
                </Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;
