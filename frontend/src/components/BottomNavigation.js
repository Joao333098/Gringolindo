import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShoppingBag,
  Shield,
  User,
  Home
} from 'lucide-react';

const BottomNavigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/store', icon: ShoppingBag, label: 'Store' },
    { path: '/admin', icon: Shield, label: 'Admin' },
    { path: '/login', icon: User, label: 'Login' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-void-surface/90 backdrop-blur-lg border-t border-cyber-red/20 pb-safe pt-2 px-6">
        <div className="flex items-center justify-around pb-4">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex flex-col items-center gap-1 p-2 transition-all duration-300 ${
                  isActive ? 'text-cyber-red scale-110' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <div className={`absolute inset-0 bg-cyber-red/20 blur-lg rounded-full transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                <IconComponent className="w-6 h-6 relative z-10" />
                <span className="text-[10px] font-mono tracking-widest uppercase relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavigation;
