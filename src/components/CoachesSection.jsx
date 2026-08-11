import React from 'react';
import { motion } from 'framer-motion';
import { Award, Flame, Shield, ArrowUpRight } from 'lucide-react';

export const CoachesSection = ({ onOpenJoinModal }) => {
  const coaches = [
    {
      name: 'KENJI SATO',
      role: 'HEAD BUSHIDO COACH',
      specialty: 'Power & Compound Strength',
      bio: 'Former Olympic powerlifting practitioner with 15+ years forging elite strength conditioning.',
      badge: 'MASTER',
      image: '/path_01.png',
      stats: '15+ YRS EXP'
    },
    {
      name: 'MAYA TAKAHASHI',
      role: 'KATANA SPEED DIRECTOR',
      specialty: 'Reflex, Agility & Hypertrophy',
      bio: 'Specializes in high-velocity neuromuscular adaptation and athletic body composition.',
      badge: 'ELITE',
      image: '/path_02.png',
      stats: 'NAT'L CHAMP'
    },
    {
      name: 'HIROSHI TANAKA',
      role: 'SHOGUN RECOVERY COACH',
      specialty: 'Joint Longevity & Conditioning',
      bio: 'Combines kinetic rehabilitation with relentless metabolic endurance training.',
      badge: 'SPECIALIST',
      image: '/path_03.png',
      stats: 'PHYS. THERAPIST'
    }
  ];

  return (
    <section id="coaches" className="relative bg-[#050505] py-24 px-6 md:px-12 border-t border-white/10 overflow-hidden select-none">
      {/* Background Accent Glow */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#E10600]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-black/60 border border-[#E10600]/40 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#E10600] animate-pulse" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#E10600]">04 • MASTER COACHES</span>
          </div>

          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-wider uppercase">
            LEARN FROM <span className="text-[#E10600] text-glow-red">UNSTOPPABLE MASTERS</span>
          </h2>

          <p className="text-[#A7A7A7] text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Our master coaches do not just instruct. They train alongside you, instilling uncompromising discipline and technique.
          </p>
        </motion.div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coaches.map((coach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-[#0A0A0A] border border-white/10 hover:border-[#E10600]/60 rounded-xl overflow-hidden group transition-all duration-300 shadow-2xl flex flex-col justify-between"
            >
              {/* Image Banner */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={coach.image} 
                  alt={coach.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 filter contrast-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
                
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-md border border-[#E10600]/40 text-[11px] font-bold text-[#E10600] tracking-wider uppercase">
                  {coach.badge}
                </div>

                <div className="absolute top-4 right-4 bg-[#E10600] text-white text-[10px] font-bold px-2.5 py-1 rounded tracking-widest uppercase">
                  {coach.stats}
                </div>
              </div>

              {/* Info Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#E10600] tracking-widest uppercase block mb-1">
                    {coach.role}
                  </span>
                  <h3 className="font-bebas text-3xl text-white tracking-wide group-hover:text-[#E10600] transition-colors">
                    {coach.name}
                  </h3>
                  <p className="text-xs text-white/90 font-medium mb-2">
                    {coach.specialty}
                  </p>
                  <p className="text-xs text-[#A7A7A7] leading-relaxed">
                    {coach.bio}
                  </p>
                </div>

                {/* Bottom CTA */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white/50 group-hover:text-white transition-colors">
                    BOOK 1-ON-1 SESSION
                  </span>
                  <button 
                    onClick={onOpenJoinModal}
                    className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#E10600] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CoachesSection;
