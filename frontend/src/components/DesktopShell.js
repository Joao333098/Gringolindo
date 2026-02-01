import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Settings, LogOut, Shield, Activity, User } from 'lucide-react';
import KSLogo from './ui/KSLogo';
import { motion } from 'framer-motion';

const DesktopShell = ({ children }) => {
  const menuItems = [
    { icon: ShoppingBag, label: 'Store', path: '/store' },
    { icon: Shield, label: 'Admin', path: '/admin' },
    { icon: User, label: 'Login', path: '/login' },
  ];

  return (
    <div className="min-h-screen bg-void flex text-text-primary overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-64 bg-void-surface border-r border-void-border flex flex-col z-20"
      >
        <div className="p-8 border-b border-void-border">
          <KSLogo className="scale-75 origin-left" />
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group
                ${isActive
                  ? 'bg-cyber-red/10 text-cyber-red border border-cyber-red/20 shadow-[0_0_15px_rgba(255,0,60,0.1)]'
                  : 'hover:bg-void-highlight hover:text-white text-text-secondary'}
              `}
            >
              <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-mono tracking-wider">{item.label}</span>
              {/* Hover Glitch Effect Element */}
              <div className="absolute inset-0 bg-cyber-red/5 opacity-0 group-hover:opacity-100 skew-x-12 -z-10 transition-opacity" />
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-void-border">
          <div className="bg-void-highlight p-4 rounded-lg border border-void-border">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-cyber-green animate-pulse" />
              <span className="text-xs font-mono text-cyber-green">SYSTEM ONLINE</span>
            </div>
            <div className="text-xs text-text-dim font-mono">
              V 2.0.1 GLITCH
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto bg-void">
        {/* Background Grid/Effect */}
        <div className="fixed inset-0 pointer-events-none opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_2px,3px_100%] pointer-events-none" />

        <div className="relative z-10 p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DesktopShell;
