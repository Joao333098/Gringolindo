import React from 'react';
import { KSLogo } from './ui/KSLogo';
import BottomNavigation from './BottomNavigation';

const MobileShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-void flex flex-col pb-32">
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-void/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between px-5 py-4">
            <KSLogo className="scale-90 origin-left" />
            <div className="flex items-center gap-3">
                <div className="flex flex-col items-end">
                    <span className="text-[10px] text-text-dim font-mono">BALANCE</span>
                    <span className="text-sm font-bold text-cyber-green font-mono">R$ 0,00</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-void-highlight border border-white/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-cyber-red">U</span>
                </div>
            </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-5 pt-24 animate-in fade-in duration-500">
        {children}
      </main>

      {/* Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default MobileShell;
