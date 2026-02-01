import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Search, Filter } from 'lucide-react';
import axios from 'axios';
import PaymentModal from '../components/PaymentModal';

const StoreHome = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [pixData, setPixData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const baseUrl = process.env.REACT_APP_BACKEND_URL || '';
      const response = await axios.get(`${baseUrl}/api/store/services`);
      // Handle both structures: array directly or { servicos: [] }
      const data = response.data.servicos ? response.data.servicos : response.data;
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch services", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = async (product) => {
    setSelectedProduct(product);
    try {
      const baseUrl = process.env.REACT_APP_BACKEND_URL || '';
      const response = await axios.post(`${baseUrl}/api/store/buy/${product.id}`, {
        service_id: product.id,
        quantity: 1
      });
      setPixData(response.data);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Purchase failed", error);
      alert("Erro ao processar compra. Tente novamente.");
    }
  };

  const filteredServices = services.filter(s =>
    s.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black font-unbounded text-white tracking-tighter">
            LOJA <span className="text-cyber-red">KS</span>
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            PREMIUM DIGITAL PRODUCTS
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Buscar serviços..."
            className="w-full bg-void-surface border border-void-border rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-cyber-red focus:outline-none transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-dim" />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-cyber-red border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-void-surface border border-void-border rounded-xl overflow-hidden hover:border-cyber-red/50 transition-colors"
            >
              {/* Premium Badge */}
              <div className="absolute top-2 right-2 z-10">
                <div className="bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-2 py-1 flex items-center gap-1">
                   <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                   <span className="text-[10px] font-bold text-white">PREMIUM</span>
                </div>
              </div>

              <div className="p-5">
                <div className="w-12 h-12 bg-void-highlight rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="font-black text-xl text-text-primary">
                    {service.nome.substring(0, 2).toUpperCase()}
                  </span>
                </div>

                <h3 className="font-bold text-white text-lg mb-1 truncate">{service.nome}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-cyber-green font-mono font-bold text-lg">R$ {service.preco_final}</span>
                  {service.preco_base > service.preco_final && (
                    <span className="text-text-dim text-xs line-through">R$ {service.preco_base}</span>
                  )}
                </div>

                <div className="text-xs text-text-secondary mb-4 flex items-center gap-2">
                   <div className={`w-2 h-2 rounded-full ${service.qtd_disp > 0 ? 'bg-cyber-green' : 'bg-red-500'}`} />
                   <span>{service.qtd_disp > 0 ? `${service.qtd_disp} Disponíveis` : 'Esgotado'}</span>
                </div>

                <button
                  onClick={() => handleBuy(service)}
                  disabled={service.qtd_disp <= 0}
                  className="w-full bg-void-highlight hover:bg-cyber-red text-white py-2 rounded-lg font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(255,0,60,0.4)]"
                >
                  <ShoppingCart className="w-4 h-4" />
                  COMPRAR
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
        pixData={pixData}
      />
    </div>
  );
};

export default StoreHome;
