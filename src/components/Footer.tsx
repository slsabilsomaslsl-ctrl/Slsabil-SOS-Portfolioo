import React from 'react';
import { Instagram, Youtube, Mail, Heart, Sparkles, ArrowUp } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Footer: React.FC = () => {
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
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">طلب مشروع وتواصل</a></li>
            </ul>
          </div>

          {/* Col 3: Social & Connect (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              تواصل معي على السوشيال
            </h4>
            <p className="text-xs text-slate-400">تابعوا أحدث تصاميم وبرمجيات الـ AI على قنواتي:</p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-950/40 text-pink-300 hover:bg-pink-900/60 border border-pink-800/50 text-xs font-bold transition-all"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>انستا</span>
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-950/40 text-red-300 hover:bg-red-900/60 border border-red-800/50 text-xs font-bold transition-all"
              >
                <Youtube className="w-4 h-4 text-red-400" />
                <span>يوتيوب</span>
              </a>

              <a
                href="mailto:slsabilsomaslsl@gmail.com"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800 text-xs font-bold transition-all"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>إيميل</span>
              </a>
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
