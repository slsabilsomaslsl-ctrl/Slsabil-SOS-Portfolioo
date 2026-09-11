import React from 'react';
import { Sparkles, ArrowLeft, Bot, Palette, Code, CheckCircle, Flame, Star, Laptop, ShieldCheck, Download, Instagram, Youtube } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  onOpenChat: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenChat }) => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  return (
    <section id="hero" className="relative pt-8 pb-16 md:py-20 overflow-hidden halftone-bg">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Notice / Highlight Ribbon requested by user */}
        <div className="flex justify-center mb-8">
          <div 
            onClick={triggerConfetti}
            className="cursor-pointer group relative inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-950/80 via-slate-900/90 to-blue-950/80 border-2 border-dashed border-blue-500/60 shadow-xl shadow-blue-500/10 transform hover:scale-105 transition-all duration-300"
          >
            {/* Tape effect on ribbon */}
            <span className="text-xl animate-bounce">🐱</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-950 px-2 py-0.5 rounded-md border border-blue-800">
                مشروع مميز
              </span>
              <p className="text-sm md:text-base font-extrabold text-white group-hover:text-blue-300 transition-colors font-['Cairo',sans-serif]">
                ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🤓✨
              </p>
            </div>
            <span className="text-xs text-blue-400 font-medium hidden sm:inline">(اضغط هنا للاحتفال 🎉)</span>
          </div>
        </div>

        {/* Main Grid: Left/Right presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Right Column (RTL Text Content) - 7 cols */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold">
                <Flame className="w-3.5 h-3.5 text-blue-400" />
                <span>المصممة والمبرمجة سلسبيل</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>متاحة للمشاريع الحرة (Freelancer)</span>
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.2] text-slate-100 font-['Cairo',sans-serif]">
                أحوّل أفكارك لـ <span className="bg-gradient-to-l from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent underline decoration-blue-500/40 decoration-wavy">برمجيات وتصاميم</span> تخطف الأنظار!
              </h1>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed pt-2">
                بورتفوليو <strong className="text-blue-400 font-bold">SlsabilSOS</strong> الشامل: من صناعة إعلانات الذكاء الاصطناعي والمواقع الفخمة، إلى المتاجر والألعاب، ملخصات الملازم الدراسية، عروض البوربوينت، فيديوهات أطفال اليوتيوب، الهويات البصرية، والستيكرات!
              </p>
            </div>

            {/* Iraqi Assistant Speech Bubble Banner */}
            <div className="relative p-5 rounded-2xl bg-gradient-to-br from-blue-950/70 via-slate-900/90 to-indigo-950/70 border-2 border-blue-600/40 shadow-2xl space-y-3">
              {/* Sticker tape corner */}
              <div className="absolute -top-3 -left-3 px-3 py-1 rounded-md bg-blue-600 text-white text-[11px] font-black tracking-wider uppercase shadow-md rotate-[-4deg] flex items-center gap-1">
                <span>👦🏻 مساعد سلسبيل الذكي (صوت فتى)</span>
              </div>

              <div className="flex items-start gap-4 pt-1">
                <div className="w-12 h-12 rounded-2xl bg-blue-900/80 border border-blue-500/50 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                  👦🏻
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="text-sm md:text-base font-extrabold text-blue-200 leading-snug">
                    « هلاا عيوني 👦🏻! اني المساعد الذكي مالت سلسبيل ) ☝🏻 شغلتي أكلك شنو تكدر تسوي سلسبيل العظيمة (الي اني مستغرب شلون 😂 كدرت تسوي كل هذا الإبداع!) »
                  </div>
                  <p className="text-xs text-slate-300">
                    اسألني بصوتي المباشر (صوت فتى ذكر) باللهجة العراقية عن مشاريع سلسبيل، الأسعار، أو اطلب فكرة مشروعك فوراً!
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  id="hero-open-chat-btn"
                  onClick={onOpenChat}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-md shadow-blue-600/30 transition-transform active:scale-95"
                >
                  <Bot className="w-4 h-4" />
                  <span>تحدث واستمع لصوت الفتى العراقي 👦🏻💬</span>
                </button>
                <span className="text-xs text-slate-400">سريع، ذكي، وبصوت فتى تفاعلي!</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm shadow-xl shadow-blue-600/30 hover:scale-105 transition-all"
              >
                <span>تصفح الـ 11 خدمة مع الأمثلة الفكاهية 🎭</span>
                <ArrowLeft className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-sm border border-slate-700 transition-all"
              >
                <Laptop className="w-4 h-4 text-blue-400" />
                <span>مشاهدة معرض المشاريع</span>
              </a>
            </div>

            {/* Interactive Social Quick Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="text-xs text-slate-400 font-medium">حساباتي الرسمية:</span>
              <a
                href="https://instagram.com/slsabil_sos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-950/50 hover:bg-pink-900/60 text-pink-300 border border-pink-800/50 text-xs font-bold transition-all hover:scale-105"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                <span className="font-mono">@slsabil_sos</span>
                <span className="text-[10px] text-pink-200">↗</span>
              </a>

              <a
                href="https://youtube.com/@SlsabilSOS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/50 hover:bg-red-900/60 text-red-300 border border-red-800/50 text-xs font-bold transition-all hover:scale-105"
              >
                <Youtube className="w-3.5 h-3.5 text-red-400" />
                <span className="font-mono">@SlsabilSOS</span>
                <span className="text-[10px] text-red-200">↗</span>
              </a>

              <a
                href="#social-hub"
                className="text-xs text-blue-400 hover:text-blue-300 font-bold underline underline-offset-2 pr-1"
              >
                عرض البطاقات التفاعلية ورموز QR
              </a>
            </div>

            {/* Mini Trust Stats */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 text-center">
                <div className="font-black text-xl text-blue-400 font-mono">11+</div>
                <div className="text-[11px] text-slate-400 font-medium">خدمات تقنية وفنية</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 text-center">
                <div className="font-black text-xl text-sky-400 font-mono">100%</div>
                <div className="text-[11px] text-slate-400 font-medium">شغل أصلي غير مكرر</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 text-center">
                <div className="font-black text-xl text-indigo-400 font-mono">AI + Code</div>
                <div className="text-[11px] text-slate-400 font-medium">أحدث أدوات الذكاء</div>
              </div>
            </div>

          </div>

          {/* Left Column: Visual Collage Poster (5 cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Collage Container with Grunge Torn Border */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Tape Stickers */}
              <div className="absolute -top-4 left-10 w-28 h-7 bg-white/20 backdrop-blur-md rotate-[-8deg] border-x-2 border-dashed border-white/40 shadow-lg z-30 pointer-events-none" />
              <div className="absolute -bottom-4 right-10 w-32 h-7 bg-blue-500/30 backdrop-blur-md rotate-[6deg] border-x-2 border-dashed border-blue-300/40 shadow-lg z-30 pointer-events-none" />

              {/* Main Poster Card */}
              <div className="relative rounded-3xl bg-[#090a0f] border-2 border-slate-700/80 p-3 shadow-2xl shadow-blue-950/50 overflow-hidden transform hover:rotate-1 transition-transform duration-500 group">
                
                {/* Poster Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-950 border border-blue-900/40">
                  <img
                    src="/banner.jpg"
                    alt="SlsabilSOS Grunge Collage Portfolio Banner"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      // Fallback stylized graphics
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  {/* Street Art Overlay Tags */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d12]/90 via-transparent to-transparent flex flex-col justify-end p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-blue-400 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-800">
                          OFFICIAL BRAND ART
                        </span>
                        <h3 className="text-xl font-black text-white font-['Plus_Jakarta_Sans',sans-serif] tracking-wider uppercase mt-1">
                          SLSABILSOS
                        </h3>
                      </div>
                      <div className="text-2xl">🐱⚡</div>
                    </div>
                  </div>
                </div>

                {/* Bottom Sticker Badges Bar */}
                <div className="p-3 pt-4 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="bg-slate-900/90 py-1.5 px-2 rounded-lg border border-slate-800 text-slate-300">
                    DESIGN
                  </div>
                  <div className="bg-blue-950/90 py-1.5 px-2 rounded-lg border border-blue-800 text-blue-300 font-bold">
                    CODE
                  </div>
                  <div className="bg-slate-900/90 py-1.5 px-2 rounded-lg border border-slate-800 text-slate-300">
                    CREATE
                  </div>
                </div>

              </div>

              {/* Floating Mini Sticker Badge */}
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-3.5 rounded-2xl shadow-xl shadow-blue-600/40 border-2 border-white/20 rotate-[-12deg] hidden sm:flex items-center gap-2">
                <span className="text-lg">✨</span>
                <div className="text-right">
                  <div className="text-[10px] font-bold uppercase opacity-80">جودة واحترافية</div>
                  <div className="text-xs font-black">سلسبيل العظيمة 👑</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
