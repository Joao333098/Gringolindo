import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Filter, ShoppingCart, Zap, Box } from 'lucide-react';
import PaymentModal from './PaymentModal';
import { toast } from 'sonner';

const StoreHome = ({ user }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, premium, free
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      // Adding Authorization header just in case backend requires it for read, though currently it might be open or implicit
      const res = await axios.get('/api/store/services');
      setServices(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao carregar loja.");
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter(s => {
    const matchesSearch = s.nome.toLowerCase().includes(search.toLowerCase());
    const isPremium = s.preco_final > 0;
    if (filter === 'premium' && !isPremium) return false;
    if (filter === 'free' && isPremium) return false;
    return matchesSearch;
  });

  const handlePurchaseSuccess = (newBalance) => {
      window.location.reload();
  };

  if (loading) return (
      <div className="flex items-center justify-center h-64">
          <div className="text-cyber-red font-mono animate-pulse flex items-center gap-2">
              <div className="w-2 h-2 bg-cyber-red rounded-full animate-bounce" />
              CARREGANDO_DATA_STREAM...
          </div>
      </div>
  );

  return (
    <div className="space-y-8">
       {/* Hero Section */}
       <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black min-h-[200px] flex items-center px-8">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
            <div className="relative z-20 max-w-lg">
                <h1 className="text-3xl md:text-5xl font-bold font-unbounded text-white mb-2 glitch-text" data-text="STORE SYSTEM">
                    STORE SYSTEM
                </h1>
                <p className="text-text-dim font-mono text-sm">
                    Acesso a serviços premium, APIs e ferramentas exclusivas.
                    <br/>Status: <span className="text-cyber-green">ONLINE</span>
                </p>
            </div>
       </div>

       {/* Filters */}
       <div className="flex flex-col md:flex-row gap-4 justify-between items-center sticky top-24 z-30 bg-void/80 backdrop-blur-md p-4 rounded-xl border border-white/5">
          <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim w-4 h-4" />
              <input
                 type="text"
                 placeholder="Search database..."
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 className="w-full bg-void-surface border border-void-border text-white text-sm rounded-lg pl-10 pr-4 py-2.5 focus:border-cyber-red focus:outline-none transition-colors font-mono"
              />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              {['all', 'premium', 'free'].map((f) => (
                  <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-6 py-2 rounded-lg text-xs font-bold transition-all font-mono uppercase tracking-wider border ${
                          filter === f
                          ? 'bg-cyber-red text-white border-cyber-red shadow-[0_0_15px_rgba(255,0,60,0.4)]'
                          : 'bg-void-highlight text-text-dim border-white/5 hover:border-white/20'
                      }`}
                  >
                      {f}
                  </button>
              ))}
          </div>
       </div>

       {/* Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           {filteredServices.map((service, i) => (
               <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedService(service)}
                  className="group relative bg-void-surface border border-void-border hover:border-cyber-red/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,0,60,0.1)] flex flex-col"
               >
                   <div className="absolute top-3 right-3 z-10">
                       {service.preco_final > 0 ? (
                           <div className="bg-black/50 backdrop-blur border border-cyber-yellow/20 text-cyber-yellow px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 shadow-lg">
                               <Zap className="w-3 h-3 fill-cyber-yellow" /> PREMIUM
                           </div>
                       ) : (
                           <div className="bg-black/50 backdrop-blur border border-cyber-green/20 text-cyber-green px-2 py-1 rounded text-[10px] font-bold shadow-lg">
                               FREE
                           </div>
                       )}
                   </div>

                   <div className="h-40 bg-gradient-to-b from-void-highlight to-void-surface relative overflow-hidden group-hover:from-void-highlight/80 transition-colors">
                       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                       <div className="absolute inset-0 flex items-center justify-center">
                            <Box className="w-16 h-16 text-void-border group-hover:text-cyber-red/50 transition-all duration-500 transform group-hover:scale-110 rotate-12" />
                       </div>
                   </div>

                   <div className="p-5 flex-1 flex flex-col justify-between">
                       <div>
                           <h3 className="text-base font-bold text-white mb-1 font-unbounded truncate group-hover:text-cyber-red transition-colors">{service.nome}</h3>
                           <div className="flex items-center gap-2 mb-4">
                               <div className={`w-2 h-2 rounded-full ${service.qtd_disp > 0 ? 'bg-cyber-green' : 'bg-red-500'}`}></div>
                               <span className="text-xs text-text-dim font-mono">{service.qtd_disp > 0 ? `${service.qtd_disp} unidades` : 'OUT OF STOCK'}</span>
                           </div>
                       </div>

                       <div className="flex justify-between items-center pt-4 border-t border-white/5">
                           <span className="text-xs font-mono text-text-dim">PRICE</span>
                           <span className="text-lg font-mono font-bold text-white group-hover:text-cyber-red transition-colors">
                               R$ {service.preco_final.toFixed(2)}
                           </span>
                       </div>
                   </div>
               </motion.div>
           ))}
       </div>

       <PaymentModal
          open={!!selectedService}
          onClose={() => setSelectedService(null)}
          service={selectedService}
          user={user}
          onPurchaseSuccess={handlePurchaseSuccess}
       />
    </div>
  );
};
export default StoreHome;
