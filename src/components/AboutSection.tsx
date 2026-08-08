import React from 'react';
import { PujaInfo } from '../types';
import { Calendar, History, MessageSquare, Flower2, Sparkles, MapPin, Users } from 'lucide-react';

interface AboutSectionProps {
  pujaInfo: PujaInfo;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ pujaInfo }) => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-3 font-sans">
          <Flower2 className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>PUNDAL VILLAGE MANDAP</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f5f2ed] font-serif tracking-wide mb-4">
          About Our Durga Puja
        </h2>
        <p className="text-[#f5f2ed]/80 text-base sm:text-lg leading-relaxed font-sans">
          Discover the dates, heritage, and sacred community spirit behind our annual Durga Puja celebration.
        </p>
      </div>

      {/* 1. Puja Dates Banner Card */}
      <div className="bg-gradient-to-r from-[#D4AF37]/20 via-[#4a0404]/60 to-[#D4AF37]/20 p-1 rounded-3xl border border-[#D4AF37]/40 shadow-2xl backdrop-blur-xl">
        <div className="bg-[#1a0505] p-6 sm:p-10 rounded-[22px] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-left">
            <div className="p-4 rounded-2xl bg-[#D4AF37] text-[#1a0505] shadow-lg shadow-[#D4AF37]/20 shrink-0">
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1 font-sans">
                Official Festival Dates (Dynamic Live)
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#f5f2ed] leading-tight">
                {pujaInfo.pujaDates || 'Puja Dates to be announced'}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 rounded-xl shrink-0 font-sans">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Community Event • Open to All</span>
          </div>
        </div>
      </div>

      {/* 2. Grid: History & Committee Message */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Mandap History */}
        <div className="bg-[#2a1a1a]/80 p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/25 backdrop-blur-md flex flex-col justify-between hover:border-[#D4AF37]/50 transition-colors shadow-xl">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
                <History className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#f5f2ed]">
                Mandap History & Traditions
              </h3>
            </div>

            <div className="prose prose-invert max-w-none text-[#f5f2ed]/80 text-base leading-relaxed whitespace-pre-line font-sans">
              {pujaInfo.historyText}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-[#f5f2ed]/60 font-sans">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D4AF37]" /> Pundal Village Mandap Ground
            </span>
            <span>Est. 1984</span>
          </div>
        </div>

        {/* Committee Message */}
        <div className="bg-[#2a1a1a]/80 p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/25 backdrop-blur-md flex flex-col justify-between hover:border-[#D4AF37]/50 transition-colors shadow-xl">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#f5f2ed]">
                Message from Committee
              </h3>
            </div>

            <div className="prose prose-invert max-w-none text-[#f5f2ed]/90 text-base leading-relaxed whitespace-pre-line italic font-serif bg-[#1a0505]/60 p-6 rounded-2xl border border-[#D4AF37]/15">
              "{pujaInfo.committeeMessage}"
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-[#f5f2ed]/60 font-sans">
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#D4AF37]" /> Pundal Durga Puja Committee
            </span>
            <span>Unanimous Community Mandap</span>
          </div>
        </div>

      </div>
    </section>
  );
};
