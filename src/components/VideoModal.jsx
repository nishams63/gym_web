import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Volume2, ShieldCheck } from 'lucide-react';

export const VideoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#0D0D0D] border border-white/15 rounded-xl overflow-hidden shadow-2xl shadow-red-900/30 z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#050505]">
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E10600] animate-pulse" />
              <h3 className="font-bebas text-2xl tracking-wider text-white">
                RONIN ATHLETE TRAILER — FORGE YOUR LEGACY
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-[#A7A7A7] hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Video Container */}
          <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
            
            {/* Embedded High-Quality Cinematic Video Preview */}
            <iframe 
              className="w-full h-full object-cover"
              src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0&controls=1" 
              title="Ronin Fitness Cinematic Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {/* Fallback Overlay graphics if iframe loads standard */}
            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-semibold text-[#E10600] flex items-center space-x-1.5 pointer-events-none">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>4K CINEMATIC QUALITY</span>
            </div>
          </div>

          {/* Modal Footer info */}
          <div className="px-6 py-4 bg-[#050505] flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10">
            <div>
              <p className="text-white text-sm font-semibold">Ready to transcend your physical boundaries?</p>
              <p className="text-[#A7A7A7] text-xs">Join over 10,000 warriors across 50+ elite training programs.</p>
            </div>
            <button
              onClick={onClose}
              className="bg-[#E10600] hover:bg-[#c10500] text-white px-6 py-2.5 rounded-md font-bold text-xs tracking-wider uppercase transition-colors shadow-red-glow-sm"
            >
              CLOSE PREVIEW
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VideoModal;
