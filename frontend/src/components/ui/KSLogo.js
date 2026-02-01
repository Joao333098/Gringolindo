import React from 'react';

const KSLogo = ({ size = "medium", className = "" }) => {
  const sizeClasses = {
    small: "text-xl",
    medium: "text-3xl",
    large: "text-6xl",
  };

  return (
    <div className={`font-unbounded font-black tracking-tighter select-none ${className}`}>
      <div className="relative inline-block group">
        <span
          className={`glitch-text block ${sizeClasses[size]}`}
          data-text="KS . SYSTEM"
        >
          <span className="text-cyber-red">KS</span>
          <span className="text-white"> . </span>
          <span className="text-white">SYSTEM</span>
        </span>

        {/* Decorative underlines/glitch bars */}
        <div className="absolute -bottom-2 left-0 w-full h-1 bg-cyber-red/20 overflow-hidden">
            <div className="w-1/2 h-full bg-cyber-red animate-pulse-red"></div>
        </div>
      </div>
    </div>
  );
};

export default KSLogo;
