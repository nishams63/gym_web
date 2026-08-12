import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import SmokeEffect from './SmokeEffect';

export const HeroSection = ({ onOpenWatchVideo, onOpenJoinModal }) => {
  const heroRef = useRef(null);

  // Scroll 3D spatial progress hook
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Optimized Scroll Transformations (GPU-friendly: translate + opacity only)
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Fade-in animation concept variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.15,
      },
    },
  };

  const fadeInTagline = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const fadeInHeadline = {
    hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const fadeInDesc = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const fadeInButtons = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const fadeInStats = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const stats = [
    { value: '15+', label: 'Expert Coaches' },
    { value: '50+', label: 'Programs' },
    { value: '10K+', label: 'Transformations' },
  ];

  return (
    <section 
      ref={heroRef}
      id="home"
      className="relative w-full h-screen bg-[#050505] flex items-center pt-20 overflow-hidden select-none perspective-1000"
    >
      {/* 1. Full-Screen Video Background with 3D Parallax Depth */}
      <motion.div 
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 w-full h-full overflow-hidden z-0 bg-[#050505]"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center filter contrast-[1.08] brightness-[0.88] select-none"
          style={{ willChange: 'transform' }}
        >
          <source src="/hero_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Seamless Full-Screen Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#050505] via-[#050505]/70 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050505] via-[#050505]/85 to-transparent z-1 pointer-events-none" />
        
        {/* Heavy Bottom-Right Corner Masking to fully cover Gemini logo */}
        <div className="absolute bottom-0 right-0 w-[320px] h-[160px] bg-gradient-to-tl from-[#050505] via-[#050505]/95 to-transparent z-2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[200px] h-[100px] bg-[#050505] z-3 pointer-events-none" />
        <div className="absolute bottom-0 right-[200px] w-[200px] h-[80px] bg-gradient-to-r from-transparent via-[#050505]/80 to-[#050505] z-3 pointer-events-none" />
      </motion.div>

      {/* Subtle Noise Texture Overlay */}
      <div className="absolute inset-0 bg-noise-overlay pointer-events-none z-10" />

      {/* Canvas Smoke & Red Ember Effect */}
      <SmokeEffect />

      {/* Overlaid Hero Content with 3D Spatial Scroll Transform */}
      <motion.div 
        style={{ 
          y: contentY, 
          opacity: contentOpacity
        }}
        className="w-full px-6 sm:px-10 md:px-16 lg:px-24 xl:px-28 z-20 relative h-full flex items-center"
      >
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-lg lg:max-w-xl flex flex-col justify-center space-y-5 lg:space-y-6 py-10"
        >
          
          {/* Top small tagline */}
          <motion.div variants={fadeInTagline} className="flex items-center space-x-3">
            <span className="w-6 h-[2px] bg-[#E10600]" />
            <span className="text-[#E10600] text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase">
              DISCIPLINE • STRENGTH • LEGACY
            </span>
          </motion.div>

          {/* Minimal, Refined Headline */}
          <motion.div variants={fadeInHeadline} className="flex flex-col space-y-0 leading-[0.9]">
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-[85px] xl:text-[92px] font-black tracking-tight text-white uppercase drop-shadow-lg">
              TRAIN
            </h1>
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-[85px] xl:text-[92px] font-black tracking-tight text-white uppercase drop-shadow-lg">
              BEYOND
            </h1>
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-[85px] xl:text-[92px] font-black tracking-tight text-[#E10600] uppercase text-glow-red">
              LIMITS
            </h1>
          </motion.div>

          {/* Description with Futuristic Lyon / Teko Display Font */}
          <motion.p 
            variants={fadeInDesc}
            className="font-lyon text-xl sm:text-2xl md:text-[26px] text-white/90 leading-tight max-w-[460px] tracking-[0.14em] uppercase drop-shadow-lg"
          >
            Ronin Fitness is more than a gym. Build strength, forge discipline, and become <span className="text-[#E10600] text-glow-red">unstoppable</span>.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={fadeInButtons} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1 w-full sm:w-auto">
            
            {/* Primary Button */}
            <motion.button
              whileHover={{ 
                y: -3, 
                boxShadow: '0 0 30px rgba(225, 6, 0, 0.85)',
                scale: 1.03
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenJoinModal}
              className="bg-[#E10600] text-white px-7 py-3.5 rounded-md font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-2.5 shadow-red-glow border border-red-500/30 transition-all duration-200 group cursor-pointer w-full sm:w-auto"
            >
              <span>GET STARTED</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {/* Secondary Button */}
            <motion.button
              whileHover={{ 
                y: -3, 
                borderColor: '#E10600',
                boxShadow: '0 0 20px rgba(255, 255, 255, 0.15)',
                scale: 1.03
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenWatchVideo}
              className="bg-black/40 border border-white/25 text-white px-6 py-3.5 rounded-md font-semibold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-2.5 transition-all duration-200 group backdrop-blur-md cursor-pointer w-full sm:w-auto"
            >
              <div className="w-5 h-5 rounded-full border border-white/80 flex items-center justify-center group-hover:border-[#E10600] group-hover:bg-[#E10600]/20 transition-colors">
                <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5 group-hover:text-[#E10600] group-hover:fill-[#E10600] transition-colors" />
              </div>
              <span>Watch Video</span>
            </motion.button>

          </motion.div>

          {/* Minimal Statistics */}
          <motion.div 
            variants={fadeInStats}
            className="pt-5 border-t border-white/15 grid grid-cols-3 gap-3 max-w-[420px]"
          >
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex flex-col space-y-0.5 cursor-default group transition-transform"
              >
                <span className="font-bebas text-2xl sm:text-3xl lg:text-4xl text-[#E10600] tracking-wide group-hover:text-white transition-colors drop-shadow-md">
                  {stat.value}
                </span>
                <span className="text-[#A7A7A7] text-[11px] sm:text-xs font-medium leading-tight">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>

      </motion.div>

    </section>
  );
};

export default HeroSection;
