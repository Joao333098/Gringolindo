import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, DollarSign, Menu } from 'lucide-react';

const BottomNavigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Store' },
    { path: '/orders', icon: ShoppingBag, label: 'Orders' },
    { path: '/saldo', icon: DollarSign, label: 'Saldo' },
    { path: '/system', icon: Menu, label: 'Menu' },
  ];
  
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] z-50">
        <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-[0_0_30px_rgba(0,0,0,0.8)] ring-1 ring-white/5">
          <div className="flex items-center justify-between px-6 py-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 relative transition-all duration-300 ${
                    isActive
                    ? 'text-cyber-red -translate-y-2'
                    : 'text-text-dim hover:text-text-primary'
                  }`}
                >
                  <div className={`absolute -inset-4 bg-cyber-red/20 blur-xl rounded-full transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  <item.icon className={`w-6 h-6 relative z-10 ${isActive ? 'fill-cyber-red/20' : ''}`} />
                  {isActive && (
                      <span className="text-[10px] font-bold tracking-widest absolute -bottom-4 animate-in fade-in slide-in-from-top-1 duration-300">
                          {item.label}
                      </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
    </nav>
  );
};

export default BottomNavigation;
