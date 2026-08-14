import React, { useState } from 'react';
import { Sparkles, MessageSquare, Briefcase, Layers, Send, Instagram, Youtube, Lock, Menu, X, CheckCircle2 } from 'lucide-react';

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

  const navLinks = [
    { name: 'الرئيسية', href: '#hero' },
    { name: 'خدماتي (11 خدمة)', href: '#services' },
    { name: 'معرض الأعمال', href: '#projects' },
    { name: 'جرّب الخدمات تفاعلياً', href: '#demos' },
    { name: 'تواصل معي', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0c0d12]/90 backdrop-blur-md border-b border-blue-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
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
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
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
          {/* Social Links */}
          <div className="flex items-center gap-1.5 border-r border-slate-800 pr-3 mr-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              title="تابعني على إنستغرام"
              className="p-2 rounded-xl bg-slate-900/80 text-pink-400 hover:bg-pink-950/40 hover:text-pink-300 border border-slate-800 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              title="قناة اليوتيوب"
              className="p-2 rounded-xl bg-slate-900/80 text-red-400 hover:bg-red-950/40 hover:text-red-300 border border-slate-800 transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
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

          {/* Contact CTA */}
          <a
            href="#contact"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>طلب مشروع</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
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
            <div className="flex items-center justify-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-pink-400 text-sm"
              >
                <Instagram className="w-4 h-4" />
                <span>انستغرام</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-red-400 text-sm"
              >
                <Youtube className="w-4 h-4" />
                <span>يوتيوب</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
