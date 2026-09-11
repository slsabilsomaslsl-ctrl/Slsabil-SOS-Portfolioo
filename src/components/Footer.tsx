import React, { useState } from 'react';
import { Instagram, Youtube, Heart, Sparkles, ArrowUp, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Footer: React.FC = () => {
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerCelebrate = () => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 }
    });
  };

  const copyUsername = (username: string, platform: string) => {
    navigator.clipboard.writeText(username);
    setCopiedAccount(platform);
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.85 }
    });
    setTimeout(() => {
      setCopiedAccount(null);
    }, 2000);
  };

  return (
    <footer className="bg-[#08090d] border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      
      {/* Halftone texture background */}
      <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-xl shadow-lg shadow-blue-600/30">
                🐱
              </div>
              <span className="font-extrabold text-2xl tracking-wider text-white uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                Slsabil<span className="text-blue-500">SOS</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              بورتفوليو احترافي لتصميم وبرمجة المواقع، تطبيقات الويب، إعلانات الـ AI، الملازم الدراسية، والحلول الإبداعية بأحدث التقنيات وبأعلى معايير الجودة.
            </p>

            <div 
              onClick={triggerCelebrate}
              className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-950/60 border border-blue-800/50 text-blue-300 text-xs font-bold font-['Cairo',sans-serif] hover:bg-blue-900/60 transition-colors"
            >
              <span>ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🤓✨</span>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              أقسام الموقع
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#hero" className="hover:text-blue-400 transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">الخدمات الـ 11 والأمثلة الفكاهية</a></li>
              <li><a href="#projects" className="hover:text-blue-400 transition-colors">معرض الأعمال والمشاريع</a></li>
              <li><a href="#demos" className="hover:text-blue-400 transition-colors">مختبر التجارب التفاعلية</a></li>
            </ul>
          </div>

          {/* Col 3: Social & Connect (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                حساباتي الرسمية
              </h4>
              <a href="#social-hub" className="text-xs text-blue-400 hover:underline">
                عرض القائمة الكاملة ↗
              </a>
            </div>
            <p className="text-xs text-slate-400">تابعوا أحدث تصاميم وبرمجيات الـ AI واطلبوا مشاريعكم:</p>

            <div className="space-y-2.5">
              {/* Instagram handle row */}
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-pink-900/40">
                <a
                  href="https://instagram.com/slsabil_sos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold text-pink-300 hover:text-pink-200"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span className="font-mono">@slsabil_sos</span>
                  <span className="text-[10px] text-slate-400 font-normal">(إنستغرام)</span>
                </a>

                <button
                  onClick={() => copyUsername('slsabil_sos', 'insta')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-pink-950/80 hover:bg-pink-900 text-pink-300 border border-pink-800/50 text-[11px] font-bold transition-all"
                  title="نسخ يوزر الإنستغرام"
                >
                  {copiedAccount === 'insta' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedAccount === 'insta' ? 'تم النسخ' : 'نسخ'}</span>
                </button>
              </div>

              {/* YouTube handle row */}
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-red-900/40">
                <a
                  href="https://youtube.com/@SlsabilSOS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold text-red-300 hover:text-red-200"
                >
                  <Youtube className="w-4 h-4 text-red-500" />
                  <span className="font-mono">@SlsabilSOS</span>
                  <span className="text-[10px] text-slate-400 font-normal">(يوتيوب)</span>
                </a>

                <button
                  onClick={() => copyUsername('SlsabilSOS', 'youtube')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-800/50 text-[11px] font-bold transition-all"
                  title="نسخ يوزر اليوتيوب"
                >
                  {copiedAccount === 'youtube' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedAccount === 'youtube' ? 'تم النسخ' : 'نسخ'}</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} SlsabilSOS. All Rights Reserved. Built with Code & AI.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>العودة للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
