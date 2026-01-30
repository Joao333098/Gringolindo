import React, { useState, useEffect } from 'react';
import MobileShell from './MobileShell';
import DesktopShell from './DesktopShell';

const ShellSelector = ({ children }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024); // Breakpoint at 1024px for tablet/desktop split

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile ? (
    <MobileShell>{children}</MobileShell>
  ) : (
    <DesktopShell>{children}</DesktopShell>
  );
};

export default ShellSelector;
