import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const SectionTwo = () => {
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  // 3D Scroll spatial progress hook
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // 3D Spatial Scroll Transformations
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.04]);
  const imageRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4]);
  const textY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], ['15px', '0px', '-15px']);
  const textZ = useTransform(scrollYProgress, [0, 0.5, 1], [-40, 0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);
  const slashWidth = useTransform(scrollYProgress, [0.15, 0.45], ['0%', '100%']);

  const handleVideoEnd = () => {
    setIsVideoEnded(true);
  };

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden select-none py-16 perspective-1000"
    >
      {/* Scroll Katana Slash Divider Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/10 z-30">
        <motion.div 
          style={{ width: slashWidth }}
          className="h-full bg-gradient-to-r from-transparent via-[#E10600] to-white shadow-[0_0_12px_#E10600] mx-auto"
        />
      </div>

      {/* 1. Video & Static End Image Container with 3D Spatial Parallax */}
      <motion.div 
        style={{ 
          y: imageY, 
          scale: imageScale, 
          rotateX: imageRotateX,
          transformStyle: 'preserve-3d'
        }}
        className="absolute inset-0 w-full h-full overflow-hidden z-0 bg-[#050505]"
      >
        {/* Background Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="none"
          onEnded={handleVideoEnd}
          className={`w-full h-full object-cover object-center scale-[1.08] filter contrast-[1.08] brightness-[0.88] select-none transition-opacity duration-1000 ${
            isVideoEnded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ willChange: 'transform' }}
        >
          <source src="/section2_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Static End Image Page (Fades in seamlessly when video ends) */}
        <img
          src="/section2_end.png"
          alt="Musashi Warrior Static End View"
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.08] brightness-[0.92] select-none transition-opacity duration-1000 ${
            isVideoEnded ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        />

        {/* Seamless Full-Screen Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/60 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505] via-[#050505]/50 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent z-1 pointer-events-none" />
        
        {/* Heavy Bottom-Right Corner Masking to fully cover Gemini logo */}
        <div className="absolute bottom-0 right-0 w-[320px] h-[160px] bg-gradient-to-tl from-[#050505] via-[#050505]/95 to-transparent z-2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[200px] h-[100px] bg-[#050505] z-3 pointer-events-none" />
        <div className="absolute bottom-0 right-[200px] w-[200px] h-[80px] bg-gradient-to-r from-transparent via-[#050505]/80 to-[#050505] z-3 pointer-events-none" />
      </motion.div>

      {/* Subtle Noise Texture Overlay */}
      <div className="absolute inset-0 bg-noise-overlay pointer-events-none z-10" />

      {/* Overlaid Minimal Section 2 Content */}
      <motion.div 
        style={{ 
          y: textY, 
          z: textZ,
          opacity,
          transformStyle: 'preserve-3d' 
        }}
        className="max-w-7xl mx-auto w-full px-8 md:px-16 z-20 relative h-full flex flex-col justify-between py-8"
      >
        
        {/* Empty top spacing */}
        <div className="h-4" />

        {/* Ultra-Minimal Center Typography Content */}
        <div className="my-auto py-8 max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-2"
          >
            {/* Minimized Typography Headline */}
            <h2 className="font-bebas text-3xl sm:text-4xl md:text-[42px] text-white tracking-wider uppercase leading-none drop-shadow-md">
              THIS IS <span className="text-[#E10600] text-glow-red">YOUR ARENA</span>
            </h2>
            
            {/* Compact Paragraph Description */}
            <p className="text-[#A7A7A7] text-[11px] sm:text-xs leading-relaxed max-w-[280px] font-normal drop-shadow-sm opacity-90">
              The iron never lies. Stand firm in your discipline.
            </p>
          </motion.div>
        </div>

        {/* Minimal Bottom Tagline */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between pt-3 border-t border-white/10"
        >
          <span className="text-[#A7A7A7] text-[9px] sm:text-[10px] font-semibold tracking-[0.25em] uppercase">
            STRENGTH FORGED IN SOLITUDE
          </span>
          <span className="font-bebas text-white/30 text-lg tracking-widest">
            武蔵 • MUSASHI
          </span>
        </motion.div>

      </motion.div>

    </section>
  );
};

export default SectionTwo;
