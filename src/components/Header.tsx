import React, { useState } from 'react';
import { Sparkles, MessageSquare, Briefcase, Layers, Instagram, Youtube, Lock, Menu, X, CheckCircle2, Share2, ChevronDown } from 'lucide-react';
import { SocialInteractiveMenu } from './SocialInteractiveMenu';

interface HeaderProps {
  onOpenChat: () => void;
  onOpenDashboard: () => void;
  activeSection: string;
  isDashboardOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenChat,
  onOpenDashboard,
  activeSection,
  isDashboardOpen
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSocialDropdownOpen, setIsSocialDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', href: '#hero' },
    { name: 'خدماتي (11 خدمة)', href: '#services' },
    { name: 'معرض الأعمال', href: '#projects' },
    { name: 'حساباتي (@slsabil_sos)', href: '#social-hub' },
    { name: 'جرّب الخدمات تفاعلياً', href: '#demos' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0c0d12]/90 backdrop-blur-md border-b border-blue-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative">
        
        {/* Logo / Brand */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 p-0.5 shadow-lg shadow-blue-500/20 transform group-hover:rotate-3 transition-transform">
              <div className="w-full h-full bg-[#0c0d12] rounded-[10px] flex items-center justify-center overflow-hidden">
                <img 
                  src="/avatar.jpg" 
                  alt="SlsabilSOS Mascot" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    // Fallback to cat icon if image fails
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="font-black text-blue-400 text-lg tracking-tighter">SOS</span>
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-wider bg-gradient-to-r from-white via-slate-100 to-blue-300 bg-clip-text text-transparent uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                Slsabil<span className="text-blue-500">SOS</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-blue-950/80 text-blue-300 border border-blue-800/50">
                PRO PORTFOLIO
              </span>
            </div>
            <span className="text-xs text-slate-400 font-medium">تصميم برمجيات • ذكاء اصطناعي • حلول إبداعية</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeSection === link.href.replace('#', '')
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons & Socials */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Interactive Social Menu Trigger */}
          <div className="relative">
            <button
              onClick={() => setIsSocialDropdownOpen(!isSocialDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 text-xs font-bold transition-all shadow-sm group"
              title="عرض قائمة حسابات إنستغرام ويوتيوب الرسمية"
            >
              <div className="flex items-center -space-x-1 space-x-reverse">
                <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center p-0.5 shadow-sm">
                  <Instagram className="w-3 h-3 text-white" />
                </span>
                <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center p-0.5 shadow-sm">
                  <Youtube className="w-3 h-3 text-white" />
                </span>
              </div>
              <span className="font-mono text-pink-300">@slsabil_sos</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isSocialDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Card */}
            {isSocialDropdownOpen && (
              <div className="absolute left-0 top-full mt-3 z-50 animate-fadeIn">
                <SocialInteractiveMenu 
                  variant="dropdown" 
                  onClose={() => setIsSocialDropdownOpen(false)} 
                />
              </div>
            )}
          </div>

          {/* Iraqi AI Chatbot Trigger */}
          <button
            onClick={onOpenChat}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-900/50 to-indigo-900/50 hover:from-blue-800/60 hover:to-indigo-800/60 text-blue-300 border border-blue-700/40 text-xs font-bold transition-all shadow-sm hover:shadow-blue-500/20 active:scale-95"
          >
            <span className="text-sm">🤓</span>
            <span>مساعد سلسبيل العراقي</span>
          </button>

          {/* Dashboard Toggle */}
          <button
            onClick={onOpenDashboard}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
              isDashboardOpen
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{isDashboardOpen ? 'الرجوع للموقع' : 'لوحة التحكم'}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setIsSocialDropdownOpen(!isSocialDropdownOpen)}
            className="p-2 rounded-xl bg-pink-950/60 text-pink-400 border border-pink-800 text-xs font-bold flex items-center gap-1"
            title="حساباتي الرسمية"
          >
            <Instagram className="w-3.5 h-3.5" />
            <Youtube className="w-3.5 h-3.5 text-red-400" />
          </button>

          <button
            onClick={onOpenChat}
            className="p-2 rounded-xl bg-blue-950 text-blue-400 border border-blue-800 text-sm"
          >
            🤓
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Social Modal/Dropdown */}
      {isSocialDropdownOpen && (
        <div className="lg:hidden px-4 pb-4 animate-fadeIn">
          <SocialInteractiveMenu 
            variant="dropdown" 
            onClose={() => setIsSocialDropdownOpen(false)} 
          />
        </div>
      )}

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0d12] border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-900"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-900/40 text-blue-300 border border-blue-700/50 text-sm font-bold"
            >
              <span>🤓 تحدث مع مساعد سلسبيل العراقي</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDashboard();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 text-amber-300 border border-slate-800 text-sm font-bold"
            >
              <Lock className="w-4 h-4" />
              <span>{isDashboardOpen ? 'الرجوع للموقع' : 'لوحة التحكم وإدارة المشاريع'}</span>
            </button>
            
            {/* Direct Official Handles in Mobile */}
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-800">
              <a
                href="https://instagram.com/slsabil_sos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-pink-950/40 text-pink-300 border border-pink-900/50 text-xs font-bold"
              >
                <div className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>إنستغرام سلسبيل</span>
                </div>
                <span className="font-mono text-pink-200">@slsabil_sos ↗</span>
              </a>

              <a
                href="https://youtube.com/@SlsabilSOS"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-red-950/40 text-red-300 border border-red-900/50 text-xs font-bold"
              >
                <div className="flex items-center gap-2">
                  <Youtube className="w-4 h-4 text-red-400" />
                  <span>يوتيوب سلسبيل</span>
                </div>
                <span className="font-mono text-red-200">@SlsabilSOS ↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
