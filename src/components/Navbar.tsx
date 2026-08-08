import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { Flower2, Images, HeartHandshake, Info, ShieldCheck, Menu, X, Flame } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isAdminLoggedIn: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, isAdminLoggedIn }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home' as ActiveTab, label: 'Home', icon: Flame },
    { id: 'memories' as ActiveTab, label: 'Yearly Memories', icon: Images },
    { id: 'donate' as ActiveTab, label: 'Donation (UPI)', icon: HeartHandshake },
    { id: 'about' as ActiveTab, label: 'Puja Info & Dates', icon: Info },
    { id: 'admin' as ActiveTab, label: isAdminLoggedIn ? 'Admin Panel' : 'Admin Login', icon: ShieldCheck },
  ];

  const handleSelect = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1a0505]/90 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 text-left group transition-transform duration-200 hover:scale-[1.01]"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#D4AF37] via-amber-600 to-rose-700 p-0.5 shadow-md shadow-[#D4AF37]/20 group-hover:shadow-[#D4AF37]/40 transition-shadow">
            <div className="w-full h-full bg-[#1a0505] rounded-[10px] flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <span className="block text-xl md:text-2xl font-bold font-serif text-[#f5f2ed] tracking-wider">
              Pundal Durga Puja
            </span>
            <span className="block text-xs font-sans text-[#D4AF37]/90 tracking-widest uppercase font-semibold">
              Village Mandap • Community Festival
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#2a1a1a]/80 p-1.5 rounded-2xl border border-[#D4AF37]/25 backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-amber-600 text-[#1a0505] shadow-lg shadow-[#D4AF37]/25 font-bold'
                    : 'text-[#f5f2ed]/80 hover:text-[#f5f2ed] hover:bg-[#D4AF37]/15'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#1a0505]' : 'text-[#D4AF37]'}`} />
                <span>{item.label}</span>
                {item.id === 'admin' && isAdminLoggedIn && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-[#2a1a1a] border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#3a2a2a] transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1a0505]/98 border-b border-[#D4AF37]/30 px-4 pt-2 pb-6 space-y-2 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] to-amber-600 text-[#1a0505] font-bold'
                    : 'text-[#f5f2ed] hover:bg-[#D4AF37]/15'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#1a0505]' : 'text-[#D4AF37]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.id === 'admin' && isAdminLoggedIn && (
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Logged In
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
