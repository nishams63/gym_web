import React from 'react';
import { motion } from 'framer-motion';

export const ThePathSection = () => {
  const steps = [
    {
      id: '01',
      title: 'ENTER THE GYM',
      desc: 'Walk through the doors. Commit to yourself.',
      img: '/path_01.png',
      badge: '→',
    },
    {
      id: '02',
      title: 'BREAK YOUR LIMITS',
      desc: 'Push past the pain. Destroy your excuses.',
      img: '/path_02.png',
      badge: '⚡',
    },
    {
      id: '03',
      title: 'MASTER YOUR MIND',
      desc: 'Find focus in the noise. Control your purpose.',
      img: '/path_03.png',
      badge: '🧠',
    },
    {
      id: '04',
      title: 'BECOME UNBREAKABLE',
      desc: 'Form habits that last a lifetime. Build your legacy.',
      img: '/path_04.png',
      badge: '🛡️',
    },
  ];

  return (
    <section id="path" className="relative w-full min-h-screen bg-[#050505] text-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-white/10 select-none perspective-1000">
      
      {/* Subtle Noise Texture Overlay */}
      <div className="absolute inset-0 bg-noise-overlay pointer-events-none z-10" />

      {/* Japanese Watermark Kanji Stamps */}
      <div className="absolute top-12 left-10 text-white/5 font-bebas text-8xl pointer-events-none select-none z-0">
        鍛練
      </div>
      <div className="absolute top-12 right-10 text-white/5 font-bebas text-8xl pointer-events-none select-none z-0">
        浪人
      </div>

      <div className="max-w-7xl mx-auto z-20 relative">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-black/60 border border-[#E10600]/40 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#E10600] animate-pulse" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#E10600]">03 • THE PATH</span>
          </div>

          <h2 className="font-bebas text-6xl sm:text-7xl md:text-8xl tracking-wider text-white uppercase drop-shadow-xl">
            THE PATH
          </h2>

          <p className="text-[#E10600] font-semibold text-xs md:text-sm tracking-[0.35em] uppercase">
            NO SHORTCUTS. ONLY DISCIPLINE.
          </p>

          <p className="text-[#A7A7A7] text-sm md:text-base max-w-lg mx-auto font-normal leading-relaxed">
            The path of a warrior is built one choice at a time. It's not about talent. It's about transformation. <span className="text-white font-medium">This is how legends are made.</span>
          </p>
        </motion.div>

        {/* 2x2 Grid with Interactive 3D Spatial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 40, rotateX: 10, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ 
                y: -8, 
                rotateY: 2, 
                rotateX: -2,
                boxShadow: '0 20px 40px -15px rgba(225, 6, 0, 0.25)',
                scale: 1.02
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="bg-[#0A0A0A] border border-white/10 hover:border-[#E10600]/50 rounded-xl overflow-hidden group transition-all duration-300 relative shadow-2xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
                
                {/* Text Content */}
                <div className="p-8 flex flex-col justify-between space-y-6 z-10">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 rounded-full bg-[#E10600]/15 border border-[#E10600]/40 flex items-center justify-center text-[#E10600] text-xs font-bold">
                        {step.badge}
                      </span>
                      <span className="font-bebas text-2xl text-[#E10600] tracking-wider">
                        {step.id}
                      </span>
                    </div>

                    <h3 className="font-bebas text-3xl lg:text-4xl text-white tracking-wide uppercase group-hover:text-[#E10600] transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-[#A7A7A7] text-xs sm:text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center space-x-2 text-xs font-semibold tracking-wider text-white/50 group-hover:text-white transition-colors">
                    <span>DISCIPLINE FIRST</span>
                    <span className="text-[#E10600] group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>

                {/* Card Artwork Image */}
                <div className="relative h-64 sm:h-auto overflow-hidden">
                  <img 
                    src={step.img} 
                    alt={step.title} 
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent sm:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent sm:hidden block" />
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Tagline Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center space-x-3">
            <span className="text-[#E10600] text-xl">⛩</span>
            <span className="text-xs md:text-sm font-semibold tracking-[0.25em] text-[#A7A7A7] uppercase">
              DISCIPLINE FOR TODAY. STRENGTH FOR LIFE.
            </span>
          </div>

          <div className="text-xs font-mono text-white/40 tracking-widest uppercase">
            RONIN WAY • 武士道
          </div>
        </motion.div>

      </div>

    </section>
  );
};

export default ThePathSection;
