import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const SamuraiScrollFX = () => {
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001
  });

  const bladeScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const tipPosition = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 select-none" style={{ willChange: 'transform' }}>
      
      {/* Right Side Katana Progress Rail */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 h-64 w-[2px] bg-white/8 rounded-full hidden md:block">
        <motion.div
          style={{ scaleY: bladeScaleY }}
          className="w-full h-full bg-[#E10600] origin-top rounded-full shadow-[0_0_10px_#E10600]"
        />
        
        <motion.div
          style={{ top: tipPosition }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#E10600] shadow-[0_0_8px_#E10600] border border-white/50"
        />
      </div>

      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#E10600] origin-left shadow-[0_0_8px_#E10600] z-50"
      />

    </div>
  );
};

export default SamuraiScrollFX;
