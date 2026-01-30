import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Home, Settings, ShoppingBag, Shield, DollarSign, Terminal, LogOut, Package, Zap } from 'lucide-react';
import { KSLogo } from './ui/KSLogo';

const DesktopShell = ({ children }) => {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Loja', path: '/' },
    { icon: ShoppingBag, label: 'Meus Pedidos', path: '/orders' },
    { icon: DollarSign, label: 'Saldo', path: '/saldo' },
    { icon: Shield, label: 'Admin', path: '/admin' },
    { icon: Settings, label: 'Configurações', path: '/system' },
  ];

  return (
    <div className="min-h-screen bg-void flex text-text-primary font-mono selection:bg-cyber-red selection:text-white">
        {/* Sidebar */}
        <aside className="w-72 bg-void-surface border-r border-void-border flex flex-col fixed h-full z-50">
            <div className="h-24 border-b border-void-border flex items-center justify-center bg-void-highlight/20 backdrop-blur-sm">
                <KSLogo className="scale-125" />
            </div>

            <nav className="flex-1 overflow-y-auto py-8">
                <div className="space-y-2 px-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-r-none border-r-2 transition-all duration-300 group ${
                                location.pathname === item.path
                                ? 'bg-gradient-to-r from-cyber-red/10 to-transparent border-cyber-red text-cyber-red'
                                : 'border-transparent hover:bg-void-highlight/50 text-text-secondary hover:text-text-primary hover:border-cyber-red/50'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 ${location.pathname === item.path ? 'text-cyber-red' : 'group-hover:text-cyber-red transition-colors duration-300'}`} />
                            <span className="font-medium tracking-wider uppercase text-sm">{item.label}</span>
                        </Link>
                    ))}
                </div>
            </nav>

            <div className="p-6 border-t border-void-border bg-void-surface">
                <div className="p-4 rounded-xl bg-black border border-void-border relative overflow-hidden group">
                    <div className="absolute inset-0 bg-cyber-red/5 group-hover:bg-cyber-red/10 transition-colors duration-500"></div>
                    <div className="flex items-center justify-between mb-3 relative z-10">
                         <span className="text-[10px] text-text-dim uppercase tracking-widest font-bold">System Status</span>
                         <Zap className="w-3 h-3 text-cyber-yellow" />
                    </div>
                    <div className="flex items-center gap-2 relative z-10">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-green"></span>
                        </span>
                        <span className="text-xs font-mono text-cyber-green">SYSTEM OPERATIONAL</span>
                    </div>
                </div>
            </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-72">
            <header className="h-24 border-b border-void-border bg-void/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8">
                <div>
                    <h2 className="text-2xl font-bold font-unbounded text-white tracking-tight">
                        {menuItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
                    </h2>
                    <p className="text-xs text-text-dim font-mono mt-1">:: WELCOME USER ::</p>
                </div>

                <div className="flex items-center gap-6">
                    <div className="glass-card px-4 py-2 rounded-full flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyber-red to-black flex items-center justify-center border border-white/10">
                            <span className="font-bold text-xs">U</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-white leading-none">User</span>
                            <span className="text-[10px] text-cyber-green leading-none mt-1">R$ 0,00</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                {children}
            </div>
        </main>
    </div>
  );
};

export default DesktopShell;
