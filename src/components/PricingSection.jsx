import React from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Shield, Zap } from 'lucide-react';

export const PricingSection = ({ onOpenJoinModal }) => {
  const plans = [
    {
      name: 'RONIN RECRUIT',
      price: '$79',
      period: '/ MONTH',
      tagline: 'Essential access for dedicated individual discipline.',
      featured: false,
      features: [
        'Full Arena & Equipment Access',
        '2 Curated Training Disciplines',
        'Locker & Sauna Access',
        'Mobile App Progress Tracking',
      ],
      buttonText: 'START TRAIL'
    },
    {
      name: 'BUSHIDO MASTER',
      price: '$149',
      period: '/ MONTH',
      tagline: 'Our most popular plan for athletes seeking transformation.',
      featured: true,
      badge: 'MOST POPULAR',
      features: [
        '24/7 Unlimited Arena & Dojo Access',
        'All 5 Training Discipline Tracks',
        'Weekly 1-on-1 Coach Check-in',
        'Kinetic Joint & Recovery Protocols',
        'Custom Nutrition & Macro Guide',
        'Priority Class Reservations'
      ],
      buttonText: 'CLAIM WARRIOR PASS'
    },
    {
      name: 'SHOGUN ELITE',
      price: '$249',
      period: '/ MONTH',
      tagline: 'Complete 1-on-1 private coaching and VIP performance mastery.',
      featured: false,
      features: [
        'All Bushido Master Tier Benefits',
        'Personal Dedicated Master Coach',
        'Private VIP Locker & Recovery Lounge',
        'Bi-Monthly Athletic Screening',
        'Custom Meal Plan Delivery Option',
        'Guest Passes (2 per month)'
      ],
      buttonText: 'APPLY FOR ELITE'
    }
  ];

  return (
    <section id="pricing" className="relative bg-[#050505] py-24 px-6 md:px-12 border-t border-white/10 overflow-hidden select-none">
      {/* Background Accent Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E10600]/10 rounded-full blur-[200px] pointer-events-none" />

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
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#E10600]">05 • MEMBERSHIP TIERS</span>
          </div>

          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-wider uppercase">
            CHOOSE YOUR <span className="text-[#E10600] text-glow-red">PATH TO MASTERY</span>
          </h2>

          <p className="text-[#A7A7A7] text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Transparent pricing with zero hidden contracts. Cancel or upgrade your membership anytime.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className={`relative rounded-xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.featured
                  ? 'bg-[#0D0D0D] border-2 border-[#E10600] shadow-[0_0_40px_rgba(225,6,0,0.3)] md:-translate-y-2'
                  : 'bg-[#0A0A0A] border border-white/10 hover:border-[#E10600]/50 shadow-2xl'
              }`}
            >
              {/* Featured Ribbon Badge */}
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#E10600] text-white text-[10px] font-bold px-4 py-1 rounded-full tracking-widest uppercase shadow-red-glow">
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 className="font-bebas text-3xl text-white tracking-wider mb-2">
                  {plan.name}
                </h3>
                <p className="text-[#A7A7A7] text-xs leading-relaxed mb-6">
                  {plan.tagline}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline space-x-1 mb-8 pb-6 border-b border-white/10">
                  <span className="font-bebas text-5xl md:text-6xl text-white font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-[#A7A7A7] text-xs font-semibold tracking-wider uppercase">
                    {plan.period}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center space-x-3 text-xs text-white/90 font-medium">
                      <div className="w-4 h-4 rounded-full bg-[#E10600]/20 border border-[#E10600] flex items-center justify-center text-[#E10600] shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={onOpenJoinModal}
                className={`w-full py-3.5 rounded-md font-bold text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  plan.featured
                    ? 'bg-[#E10600] text-white shadow-red-glow hover:bg-[#c10500]'
                    : 'bg-white/10 text-white hover:bg-[#E10600] border border-white/15 hover:border-transparent'
                }`}
              >
                {plan.buttonText}
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
