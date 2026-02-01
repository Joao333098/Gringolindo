import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Settings,
  DollarSign,
  Package,
  Bot,
  Download,
  Globe,
  LogOut,
  User,
  ShieldAlert,
  Ticket,
  Users
} from 'lucide-react';
import KSLogo from './ui/KSLogo';

const DesktopShell = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { section: "Main", items: [
      { path: '/', icon: Package, label: 'Loja' },
      { path: '/dashboard', icon: Home, label: 'Dashboard' },
    ]},
    { section: "Management", items: [
      { path: '/saldo', icon: DollarSign, label: 'Saldo Manager' },
      { path: '/cargos', icon: Users, label: 'Cargos' },
      { path: '/ticket', icon: Ticket, label: 'Tickets' },
    ]},
    { section: "System", items: [
        { path: '/admin/config', icon: Settings, label: 'Editor JSON' },
        { path: '/bot', icon: Bot, label: 'Bot Config' },
        { path: '/gratian', icon: Globe, label: 'Gratian Host' },
        { path: '/payments', icon: Package, label: 'Gateway' },
        { path: '/download', icon: Download, label: 'Backup/ZIP' },
    ]}
  ];

  return (
    <div className="flex h-screen bg-void text-text-primary overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-void-surface border-r border-white/5 flex flex-col z-50">
        <div className="p-8 pb-4">
          <KSLogo size="medium" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8 scrollbar-hide">
            {navItems.map((group, idx) => (
                <div key={idx}>
                    <h3 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-3 px-3">
                        {group.section}
                    </h3>
                    <div className="space-y-1">
                        {group.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                                        isActive
                                        ? 'bg-cyber-red/10 text-cyber-red'
                                        : 'text-text-secondary hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <Icon className={`w-5 h-5 ${isActive ? 'text-cyber-red' : 'text-text-dim group-hover:text-white'}`} />
                                    <span className="font-medium text-sm">{item.label}</span>
                                    {isActive && (
                                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyber-red shadow-[0_0_8px_rgba(255,0,60,0.8)]" />
                                    )}
                                </Link>
                            )
                        })}
                    </div>
                </div>
            ))}
        </div>

        {/* User Profile Snippet in Sidebar */}
        <div className="p-4 border-t border-white/5 bg-void-highlight/50">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyber-red/20 flex items-center justify-center border border-cyber-red/30">
                    <User className="w-5 h-5 text-cyber-red" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">Admin User</p>
                    <p className="text-xs text-text-dim truncate">v2.0.0 Stable</p>
                </div>
                <button className="p-2 hover:bg-white/5 rounded-md text-text-dim hover:text-cyber-red transition-colors">
                    <LogOut className="w-4 h-4" />
                </button>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20"
             style={{
                 backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                 backgroundSize: '50px 50px'
             }}
        />

        {/* Top Header */}
        <header className="h-16 border-b border-white/5 bg-void/80 backdrop-blur-sm flex items-center justify-between px-8 z-40">
            <div className="flex items-center gap-4">
               {/* Breadcrumbs or Page Title could go here */}
               <h2 className="text-xl font-unbounded text-white/80">
                   {/* Fallback title logic could go here */}
                   Dashboard
               </h2>
            </div>

            <div className="flex items-center gap-4">
                <div className="px-3 py-1 rounded-full border border-cyber-green/30 bg-cyber-green/10 text-cyber-green text-xs font-mono flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                    SYSTEM ONLINE
                </div>
            </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 z-10 custom-scrollbar">
            <div className="max-w-7xl mx-auto w-full">
                {children}
            </div>
        </div>
      </main>
    </div>
  );
};

export default DesktopShell;
