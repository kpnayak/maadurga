import React from 'react';
import { ActiveTab } from '../types';
import { Flower2, MapPin, Phone, Mail, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1a0505] border-t border-[#D4AF37]/30 text-[#f5f2ed]/80 py-12 px-4 sm:px-6 lg:px-8 mt-20 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#D4AF37]/20">
        
        {/* Col 1: Mandap Info */}
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-amber-600 p-0.5 shadow-md">
              <div className="w-full h-full bg-[#1a0505] rounded-[10px] flex items-center justify-center">
                <Flower2 className="w-5 h-5 text-[#D4AF37]" />
              </div>
            </div>
            <span className="text-xl font-bold font-serif text-[#f5f2ed] tracking-wide">
              Pundal Durga Puja Mandap
            </span>
          </div>
          <p className="text-sm text-[#f5f2ed]/70 max-w-md leading-relaxed font-sans">
            Celebrating the victory of Goddess Durga over Mahishasura. Preserving village culture, sacred rituals, traditional dhak drum performances, and community harmony since 1984.
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-[#D4AF37] uppercase tracking-widest font-serif">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-sm font-medium font-sans">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-[#D4AF37] transition-colors">
                Home / 3D Hero
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('memories')} className="hover:text-[#D4AF37] transition-colors">
                Photo Memories Archive
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('donate')} className="hover:text-[#D4AF37] transition-colors">
                Voluntary UPI Donation
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('about')} className="hover:text-[#D4AF37] transition-colors">
                Puja Dates & Message
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Contact & Admin */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-[#D4AF37] uppercase tracking-widest font-serif">
            Mandap Location & Portal
          </h4>
          <div className="space-y-2 text-sm text-[#f5f2ed]/70 font-sans">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Main Mandap Ground, Pundal Village</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>UPI: 50200006122033</span>
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2a1a1a] border border-[#D4AF37]/35 text-[#D4AF37] hover:bg-[#3a2a2a] text-xs font-semibold transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Committee Admin Portal (/admin)</span>
            </button>
          </div>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f5f2ed]/50 font-sans">
        <p>© 2026 Pundal Durga Puja Committee. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Organized with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> by Pundal Village Residents
        </p>
      </div>
    </footer>
  );
};
