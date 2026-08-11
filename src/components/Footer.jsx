import React from 'react';
import { Flame, MapPin, Mail, Phone, Share2, Globe, Shield } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-[#030303] border-t border-white/10 py-16 px-6 md:px-12 text-[#A7A7A7] text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* Col 1 Brand */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-sm bg-[#E10600] flex items-center justify-center">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bebas text-3xl tracking-wider text-[#E10600] font-bold">RONIN</span>
              <span className="text-[10px] tracking-[0.3em] font-semibold text-white uppercase -mt-1">FITNESS</span>
            </div>
          </div>
          <p className="text-xs text-[#A7A7A7] leading-relaxed">
            The sanctuary for relentless athletes seeking physical perfection, mental discipline, and warrior legacy.
          </p>
          <div className="flex space-x-4 pt-2 text-white">
            <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E10600] flex items-center justify-center transition-colors">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E10600] flex items-center justify-center transition-colors">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E10600] flex items-center justify-center transition-colors">
              <Shield className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2 Quick Links */}
        <div>
          <h4 className="font-bebas text-xl text-white tracking-wider uppercase mb-4">NAVIGATION</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#home" className="hover:text-[#E10600] transition-colors">HOME</a></li>
            <li><a href="#about" className="hover:text-[#E10600] transition-colors">ABOUT THE SANCTUARY</a></li>
            <li><a href="#programs" className="hover:text-[#E10600] transition-colors">TRAINING DISCIPLINES</a></li>
            <li><a href="#coaches" className="hover:text-[#E10600] transition-colors">MASTER COACHES</a></li>
            <li><a href="#pricing" className="hover:text-[#E10600] transition-colors">MEMBERSHIP TIERS</a></li>
          </ul>
        </div>

        {/* Col 3 Programs */}
        <div>
          <h4 className="font-bebas text-xl text-white tracking-wider uppercase mb-4">DISCIPLINE TRACKS</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-[#E10600] transition-colors">Bushido Hypertrophy</a></li>
            <li><a href="#" className="hover:text-[#E10600] transition-colors">Katana Speed & Reflex</a></li>
            <li><a href="#" className="hover:text-[#E10600] transition-colors">Ronin Endurance Metcon</a></li>
            <li><a href="#" className="hover:text-[#E10600] transition-colors">Kinetic Joint Restoration</a></li>
            <li><a href="#" className="hover:text-[#E10600] transition-colors">1-on-1 Athletic Screening</a></li>
          </ul>
        </div>

        {/* Col 4 Location & Contact */}
        <div className="space-y-3">
          <h4 className="font-bebas text-xl text-white tracking-wider uppercase mb-4">HEADQUARTERS</h4>
          <div className="flex items-start space-x-3 text-xs">
            <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
            <span>777 Samurai Way, Dojo District, Tokyo / NY</span>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <Phone className="w-4 h-4 text-[#E10600] shrink-0" />
            <span>+1 (800) 555-RONIN</span>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <Mail className="w-4 h-4 text-[#E10600] shrink-0" />
            <span>contact@roninfitness.com</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-[#A7A7A7]/60">
        <p>© 2026 RONIN FITNESS INC. ALL RIGHTS RESERVED.</p>
        <p className="mt-2 md:mt-0">DESIGNED FOR UNSTOPPABLE WARRIORS.</p>
      </div>
    </footer>
  );
};

export default Footer;
