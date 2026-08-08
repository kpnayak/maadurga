import React, { useState } from 'react';
import { Copy, Check, QrCode, Heart, ShieldCheck, Flame, Info } from 'lucide-react';

export const DonationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const upiId = '50200006122033';

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Generate SVG QR Code URL for upi://pay?pa=50200006122033&pn=Pundal%20Durga%20Puja
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(
    `upi://pay?pa=${upiId}&pn=Pundal%20Durga%20Puja%20Mandap&cu=INR`
  )}&color=1e1b4b&bgcolor=ffffff`;

  return (
    <section id="donate" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#2a1a1a]/80 backdrop-blur-xl rounded-3xl border border-[#D4AF37]/35 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4a0404]/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Description & Copy UPI Button */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase">
              <Heart className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span>COMMUNITY CONTRIBUTION</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f5f2ed] font-serif tracking-wide leading-tight">
              Support Our Village Mandap Celebration
            </h2>

            <p className="text-[#f5f2ed]/80 text-base sm:text-lg leading-relaxed font-sans">
              Pundal Durga Puja Mandap is powered entirely by the warmth, love, and voluntary contributions of our devotees and well-wishers. Your generous chanda/donation goes directly towards mandap decoration, traditional dhak drum performers, daily bhog distribution, and cultural programs.
            </p>

            {/* UPI ID Display & Copy Button Box */}
            <div className="bg-[#1a0505]/90 p-5 rounded-2xl border border-[#D4AF37]/30 backdrop-blur-md space-y-3">
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block font-sans">
                Official UPI / PhonePe / GPay / Paytm ID
              </span>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#2a1a1a] p-3 rounded-xl border border-[#D4AF37]/20">
                <span className="font-mono text-xl sm:text-2xl font-bold text-[#f5f2ed] tracking-wider px-2 break-all">
                  {upiId}
                </span>

                <button
                  onClick={handleCopy}
                  className={`px-5 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                    copied
                      ? 'bg-emerald-500 text-[#1a0505] shadow-md shadow-emerald-500/20'
                      : 'bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#1a0505] shadow-md shadow-[#D4AF37]/20'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy UPI ID</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Disclaimer Note */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/20 text-[#f5f2ed]/80 text-xs sm:text-sm font-sans">
              <Info className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong>Devotee Note:</strong> This is a voluntary community contribution towards village festival expenses. Please note that this is a scan-to-pay donation and does not issue a guaranteed 80G tax exemption receipt.
              </span>
            </div>
          </div>

          {/* Right Column: Scan to Pay QR Code */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="bg-gradient-to-b from-[#D4AF37] via-amber-600 to-rose-800 p-1.5 rounded-3xl shadow-2xl shadow-[#D4AF37]/20 max-w-xs w-full">
              <div className="bg-[#1a0505] p-6 rounded-[22px] flex flex-col items-center text-center">
                
                {/* QR Code Header */}
                <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm mb-4 font-serif">
                  <QrCode className="w-5 h-5 text-[#D4AF37]" />
                  <span>Scan to Pay via UPI</span>
                </div>

                {/* QR Code Container */}
                <div className="bg-white p-3 rounded-2xl shadow-inner mb-4 w-56 h-56 flex items-center justify-center border border-slate-200">
                  <img
                    src={qrCodeUrl}
                    alt="Pundal Durga Puja Mandap UPI Scan QR Code"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>

                {/* Accepted Payment Apps Badges */}
                <div className="text-xs text-[#f5f2ed]/80 space-y-1 font-sans">
                  <p className="font-semibold text-[#D4AF37]">Supports all UPI Apps:</p>
                  <p className="text-[11px] text-[#f5f2ed]/60">
                    PhonePe • Google Pay • Paytm • BHIM • Amazon Pay
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 w-full text-center">
                  <span className="text-[11px] text-[#D4AF37] font-serif italic">
                    "Joy Maa Durga • Shubho Sarodiya"
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
