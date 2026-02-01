import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Zap, Check } from 'lucide-react';
import { toast } from 'sonner';

const StoreHome = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [pixData, setPixData] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/store/services`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setServices(data || []);
    } catch (e) {
      toast.error('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = (service) => {
    setSelectedService(service);
    setShowModal(true);
    setPixData(null);
  };

  const processPurchase = async () => {
    setPurchasing(true);
    try {
        const token = localStorage.getItem('admin_token');
        // Simple Balance Purchase
        const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/store/buy/${selectedService.id}`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const data = await res.json();

        if (res.ok) {
            toast.success(data.message);
            setShowModal(false);
        } else {
            toast.error(data.detail || 'Erro na compra');
        }
    } catch (e) {
        toast.error('Erro de conexão');
    } finally {
        setPurchasing(false);
    }
  };

  const generatePix = async () => {
    setPurchasing(true);
    try {
        const token = localStorage.getItem('admin_token');
        const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/store/pix/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ amount: selectedService.price })
        });

        const data = await res.json();
        setPixData(data);
    } catch (e) {
        toast.error('Erro ao gerar PIX');
    } finally {
        setPurchasing(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-cyber-red animate-pulse">CARREGANDO LOJA...</div>;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-unbounded text-white">LOJA OFICIAL</h1>
            <p className="text-text-secondary text-sm font-mono">Adquira serviços e upgrades exclusivos</p>
        </div>
        <div className="bg-cyber-red/10 p-2 rounded-full border border-cyber-red/20">
            <ShoppingCart className="w-6 h-6 text-cyber-red" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
            <div key={service.id} className="glass-card rounded-2xl overflow-hidden group hover:border-cyber-red/50 transition-all duration-300 relative">
                {service.featured && (
                    <div className="absolute top-0 right-0 bg-cyber-red text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg z-10 font-mono">
                        DESTAQUE
                    </div>
                )}

                <div className="h-32 bg-void-highlight relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-void-surface to-transparent" />
                    {/* Placeholder Image Logic if URL is standard */}
                    <div className="absolute inset-0 flex items-center justify-center text-cyber-red/20">
                        <Zap className="w-16 h-16" />
                    </div>
                </div>

                <div className="p-5">
                    <h3 className="font-unbounded text-white text-lg mb-1">{service.name}</h3>
                    <p className="text-text-secondary text-xs line-clamp-2 h-8 mb-4">{service.description}</p>

                    <div className="flex items-center justify-between mt-4">
                        <div className="font-mono text-cyber-red font-bold text-xl">
                            R$ {service.price.toFixed(2)}
                        </div>
                        <button
                            onClick={() => handleBuy(service)}
                            className="bg-white/5 hover:bg-cyber-red hover:text-white text-text-primary px-4 py-2 rounded-lg text-xs font-bold transition-all"
                        >
                            COMPRAR
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>

      {/* Payment Modal */}
      {showModal && selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
              <div className="glass-card w-full max-w-md rounded-2xl p-6 relative border-cyber-red/30">
                  <h2 className="text-xl font-unbounded text-white mb-4">CONFIRMAR COMPRA</h2>

                  <div className="bg-void-highlight p-4 rounded-xl mb-6 flex gap-4 items-center">
                      <div className="bg-cyber-red/20 p-3 rounded-lg">
                          <Zap className="w-6 h-6 text-cyber-red" />
                      </div>
                      <div>
                          <h3 className="font-bold text-white">{selectedService.name}</h3>
                          <p className="text-cyber-red font-mono">R$ {selectedService.price.toFixed(2)}</p>
                      </div>
                  </div>

                  {!pixData ? (
                      <div className="space-y-3">
                          <button
                              onClick={processPurchase}
                              disabled={purchasing}
                              className="w-full bg-cyber-red text-white font-bold py-3 rounded-xl hover:bg-cyber-red-dim transition-colors flex items-center justify-center gap-2"
                          >
                              {purchasing ? 'PROCESSANDO...' : 'PAGAR COM SALDO'}
                          </button>

                          <button
                              onClick={generatePix}
                              disabled={purchasing}
                              className="w-full bg-void-highlight border border-white/10 text-text-primary font-bold py-3 rounded-xl hover:bg-white/5 transition-colors"
                          >
                              PAGAR COM PIX
                          </button>
                      </div>
                  ) : (
                      <div className="text-center space-y-4">
                          <div className="bg-white p-2 rounded-lg inline-block">
                              <img
                                src={`data:image/png;base64,${pixData.qr_code_base64}`}
                                alt="QR Code Pix"
                                className="w-48 h-48"
                              />
                          </div>
                          <p className="text-xs text-text-secondary font-mono break-all px-4 select-all">
                              {pixData.qr_code}
                          </p>
                          <p className="text-cyber-green text-sm font-bold animate-pulse">
                              AGUARDANDO PAGAMENTO...
                          </p>
                      </div>
                  )}

                  <button
                      onClick={() => setShowModal(false)}
                      className="absolute top-4 right-4 text-text-dim hover:text-white"
                  >
                      ✕
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default StoreHome;
