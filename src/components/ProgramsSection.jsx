import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Dumbbell, Zap, Flame, Shield, ArrowUpRight } from 'lucide-react';

export const ProgramsSection = ({ onOpenJoinModal }) => {
  const sectionRef = useRef(null);

  // Scroll Parallax Hooks for Programs Section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.5], ['30px', '0px']);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.9]);
  const glowY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  const programs = [
    {
      title: 'BUSHIDO STRENGTH',
      tag: 'POWER & HYPERTROPHY',
      desc: 'Heavy compound movements engineered to build impenetrable dense muscle and explosive functional power.',
      icon: Dumbbell,
      duration: '12 WEEKS',
      intensity: 'EXTREME'
    },
    {
      title: 'KATANA SPEED',
      tag: 'AGILITY & ATHLETICISM',
      desc: 'High-velocity interval protocols focused on rapid reflex, cutting movement speed, and lean physique definition.',
      icon: Zap,
      duration: '8 WEEKS',
      intensity: 'HIGH'
    },
    {
      title: 'RONIN CONDITIONING',
      tag: 'ENDURANCE & METCON',
      desc: 'Relentless metabolic conditioning designed to forge unbreakable mental grit and stamina under heavy load.',
      icon: Flame,
      duration: '10 WEEKS',
      intensity: 'MAXIMUM'
    },
    {
      title: 'SHOGUN RECOVERY',
      tag: 'MOBILITY & REGEN',
      desc: 'Advanced joint decompression, kinetic restoration, and active recovery protocols for peak longevity.',
      icon: Shield,
      duration: 'ONGOING',
      intensity: 'MODERATE'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="programs" 
      className="relative bg-[#050505] py-24 px-6 md:px-12 border-t border-white/10 overflow-hidden perspective-1000 select-none"
    >
      
      {/* Scroll-driven Background Glow Accent */}
      <motion.div 
        style={{ scale: glowScale, y: glowY }}
        className="absolute top-1/3 left-10 w-96 h-96 bg-[#E10600]/15 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Header with Scroll Parallax */}
        <motion.div 
          style={{ y: headerY, opacity: headerOpacity }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="w-6 h-[2px] bg-[#E10600]" />
              <span className="text-[#E10600] text-xs font-bold tracking-[0.3em] uppercase">CURATED TRAINING DISCIPLINES</span>
            </div>
            <h2 className="font-bebas text-5xl md:text-6xl text-white tracking-wider uppercase">
              FORGE YOUR <span className="text-[#E10600] text-glow-red">BODY & MIND</span>
            </h2>
          </div>
          <p className="text-[#A7A7A7] text-sm md:text-base max-w-md">
            Our training methodologies synthesize ancient warrior discipline with cutting-edge sports science.
          </p>
        </motion.div>

        {/* Programs Grid with 3D Spatial Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((prog, index) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: 12, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -10, 
                  rotateY: 4, 
                  rotateX: -2,
                  boxShadow: '0 20px 40px -15px rgba(225, 6, 0, 0.35)',
                  scale: 1.03
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="group relative bg-[#0D0D0D] border border-white/10 hover:border-[#E10600]/60 p-8 rounded-xl flex flex-col justify-between transition-all duration-300 shadow-xl cursor-pointer"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#E10600]/0 via-[#E10600]/5 to-[#E10600]/15 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />

                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#050505] border border-white/10 group-hover:border-[#E10600] flex items-center justify-center text-white group-hover:text-[#E10600] mb-6 transition-colors shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <span className="text-[10px] tracking-widest font-bold text-[#E10600] uppercase block mb-1">
                    {prog.tag}
                  </span>
                  
                  <h3 className="font-bebas text-3xl text-white tracking-wide mb-3 group-hover:text-[#E10600] transition-colors">
                    {prog.title}
                  </h3>
                  
                  <p className="text-[#A7A7A7] text-xs leading-relaxed mb-6">
                    {prog.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#A7A7A7] uppercase tracking-wider">INTENSITY</span>
                    <span className="text-xs font-bold text-white tracking-wide">{prog.intensity}</span>
                  </div>
                  <button 
                    onClick={onOpenJoinModal}
                    className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-[#E10600] text-white flex items-center justify-center transition-colors shadow-md"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ProgramsSection;
