import React from 'react';
import { motion } from 'framer-motion';

export const KSLogo = ({ className = "" }) => {
  return (
    <div className={`relative font-black tracking-tighter flex items-center gap-2 ${className}`}>
      <motion.div
        className="relative text-4xl text-cyber-red select-none"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          textShadow: [
            "2px 2px 0px #050505, -1px -1px 0px #111",
            "2px 2px 0px #050505, -1px -1px 0px #111",
            "-2px 2px 0px #050505, 1px -1px 0px #111",
          ],
          x: [0, -1, 1, 0],
          y: [0, 1, -1, 0],
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 4 + Math.random() * 2,
        }}
      >
        KS
      </motion.div>
      <div className="flex flex-col leading-none">
        <span className="text-[10px] tracking-[0.2em] text-text-dim uppercase font-bold">Kaeli</span>
        <span className="text-[10px] tracking-[0.2em] text-text-primary uppercase font-bold text-cyber-red/80">System</span>
      </div>
    </div>
  );
};
