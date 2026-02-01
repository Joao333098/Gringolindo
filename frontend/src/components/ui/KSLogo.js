import React from 'react';
import { motion } from 'framer-motion';

const KSLogo = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center font-black tracking-tighter ${className}`}>
      <motion.div
        className="text-cyber-red relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-1">
          <GlitchText text="KS" size="text-4xl" />
          <div className="h-8 w-[2px] bg-cyber-red animate-pulse mx-1" />
          <GlitchText text="SYSTEM" size="text-2xl" delay={0.2} />
        </div>
      </motion.div>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-cyber-red/20 blur-xl rounded-full opacity-50 animate-pulse" />
    </div>
  );
};

const GlitchText = ({ text, size, delay = 0 }) => {
  return (
    <motion.div
      className={`relative ${size} font-bold text-white overflow-hidden`}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay, duration: 0.5, type: "spring" }}
    >
      <span className="relative z-10 mix-blend-difference">{text}</span>

      {/* Glitch Layers */}
      <motion.span
        className="absolute top-0 left-0 -z-10 text-cyber-red opacity-70"
        animate={{
          x: [0, -2, 2, -1, 0],
          y: [0, 1, -1, 0],
          opacity: [0.7, 0.4, 0.7]
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          repeatType: "mirror",
          ease: "linear"
        }}
      >
        {text}
      </motion.span>

      <motion.span
        className="absolute top-0 left-0 -z-10 text-blue-500 opacity-70"
        animate={{
          x: [0, 2, -2, 1, 0],
          y: [0, -1, 1, 0],
          opacity: [0.7, 0.4, 0.7]
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          repeatType: "mirror",
          ease: "linear",
          delay: 0.1
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
};

export default KSLogo;
