import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Flame, Loader2 } from 'lucide-react';
import { submitMembershipApplication } from '../lib/supabase';

export const JoinModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: 'Ronin Master Strength'
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const res = await submitMembershipApplication({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      program: formData.program
    });

    setLoading(false);

    if (res.success) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 3000);
    } else {
      setErrorMessage(res.error || 'Submission failed. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 select-none">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          className="relative w-full max-w-lg bg-[#0D0D0D] border border-[#E10600]/40 rounded-xl overflow-hidden shadow-2xl shadow-red-950/60 z-10 p-8"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-[#A7A7A7] hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {submitted ? (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-10 text-center flex flex-col items-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#E10600]/20 border border-[#E10600] flex items-center justify-center text-[#E10600] shadow-red-glow">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-bebas text-4xl text-white tracking-wider">WELCOME TO THE RONIN WAY</h3>
              <p className="text-[#A7A7A7] text-sm max-w-sm">
                Your application has been synced to Supabase database. A Master Coach will reach out shortly.
              </p>
            </motion.div>
          ) : (
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Flame className="w-6 h-6 text-[#E10600]" />
                <span className="text-[#E10600] text-xs font-bold tracking-widest uppercase">SUPABASE POWERED APPLICATION</span>
              </div>
              
              <h2 className="font-bebas text-4xl text-white tracking-wider mb-2">FORGE YOUR DESTINY</h2>
              <p className="text-[#A7A7A7] text-sm mb-6">
                Fill out the form below to claim your warrior pass and sync credentials.
              </p>

              {errorMessage && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs p-3 rounded-md mb-4">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#A7A7A7] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kenji Sato"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#050505] border border-white/15 rounded-md px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#E10600] transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#A7A7A7] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="warrior@ronin.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#050505] border border-white/15 rounded-md px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#E10600] transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#A7A7A7] mb-1.5">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#050505] border border-white/15 rounded-md px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#E10600] transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#A7A7A7] mb-1.5">Preferred Track</label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full bg-[#050505] border border-white/15 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#E10600] transition-colors text-sm"
                  >
                    <option>Ronin Master Strength</option>
                    <option>Bushido Endurance & Conditioning</option>
                    <option>Katana Speed & Hypertrophy</option>
                    <option>1-on-1 Master Coaching</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#E10600] hover:bg-[#c10500] text-white py-3.5 rounded-md font-bold text-sm tracking-wider uppercase transition-all duration-200 shadow-red-glow mt-4 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SYNCING TO SUPABASE...</span>
                    </>
                  ) : (
                    <span>CLAIM YOUR WARRIOR PASS</span>
                  )}
                </button>
              </form>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default JoinModal;
