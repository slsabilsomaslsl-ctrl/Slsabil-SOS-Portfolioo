import React, { useState } from 'react';
import { 
  Instagram, 
  Youtube, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  QrCode, 
  Share2, 
  X,
  Smartphone,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SocialInteractiveMenuProps {
  variant?: 'inline' | 'dropdown' | 'modal';
  onClose?: () => void;
}

export const SocialInteractiveMenu: React.FC<SocialInteractiveMenuProps> = ({ 
  variant = 'inline',
  onClose 
}) => {
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
  const [activeQr, setActiveQr] = useState<'insta' | 'youtube' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyToClipboard = (text: string, platform: 'insta' | 'youtube', label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(platform);
    showToast(`تم نسخ اليوزر ${text} بنجاح! ✓`);

    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.8 },
      colors: platform === 'insta' ? ['#f43f5e', '#ec4899', '#fbbf24'] : ['#ef4444', '#dc2626', '#ffffff']
    });

    setTimeout(() => {
      setCopiedAccount(null);
    }, 2500);
  };

  const instagramData = {
    username: 'slsabil_sos',
    displayTag: '@slsabil_sos',
    name: 'سلسبيل | Slsabil Art & Code',
    url: 'https://instagram.com/slsabil_sos',
    description: 'الحساب الرسمي لطلب المشاريع، الاستفسار، ومتابعة تصاميم الذكاء الاصطناعي وريلز البرمجة.',
    highlights: ['مراسلة مباشرة DM', 'تصاميم AI حصرية', 'ريلز تعليمية وبرمجية', 'معرض ستيكرات 4K'],
  };

  const youtubeData = {
    username: 'SlsabilSOS',
    displayTag: '@SlsabilSOS',
    name: 'SlsabilSOS Official Channel',
    url: 'https://youtube.com/@SlsabilSOS',
    description: 'القناة الرسمية لشروحات البرمجة والتطوير، أفلام الذكاء الاصطناعي، وفيديوهات الأطفال الإبداعية.',
    highlights: ['دروس ذكاء اصطناعي', 'شروحات كود ومواقع', 'سيناريوهات وفيديوهات', 'مشاريع عملية حيّة'],
  };

  return (
    <div className={`relative ${variant === 'inline' ? 'w-full' : ''}`}>
      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900/95 text-white border border-blue-500/40 shadow-2xl backdrop-blur-md animate-bounce text-sm font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <div className={`rounded-3xl border transition-all ${
        variant === 'dropdown' 
          ? 'p-5 bg-[#0b0f19] border-slate-700 shadow-2xl shadow-blue-950/80 w-80 sm:w-96' 
          : 'p-6 sm:p-8 bg-gradient-to-b from-[#0b0f19] to-[#070a12] border-slate-800 shadow-xl'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-800/80 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-red-500 p-0.5 shadow-md shadow-pink-500/20">
              <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                <Share2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>قائمة حسابات سلسبيل الرسمية</span>
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              </h3>
              <p className="text-xs text-slate-400">تابعيني وانسخ اليوزرات وتواصل معي مباشرة</p>
            </div>
          </div>

          {onClose && (
            <button 
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* The Two Interactive Cards Grid */}
        <div className={`grid gap-5 ${variant === 'dropdown' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
          
          {/* 1. Instagram Interactive Card */}
          <div className="relative rounded-2xl bg-gradient-to-b from-pink-950/20 via-slate-900/60 to-slate-950 border border-pink-900/40 hover:border-pink-500/60 p-5 transition-all duration-300 group hover:shadow-xl hover:shadow-pink-950/30">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[2px] shadow-lg shadow-pink-600/30 shrink-0">
                  <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-pink-400 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-pink-950/80 text-pink-300 border border-pink-800/40">
                      Instagram
                    </span>
                    <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      متواجدة
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-0.5">{instagramData.name}</h4>
                </div>
              </div>
            </div>

            {/* Username Display Box */}
            <div className="p-3 rounded-xl bg-slate-950/80 border border-pink-900/30 mb-3.5 flex items-center justify-between gap-2">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-medium">اسم المستخدم (Username):</div>
                <div className="font-mono text-base font-black text-pink-300 tracking-wide select-all dir-ltr text-left">
                  {instagramData.displayTag}
                </div>
              </div>

              {/* Quick Copy Button */}
              <button
                onClick={() => copyToClipboard(instagramData.username, 'insta', 'إنستغرام')}
                title="نسخ اليوزر"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  copiedAccount === 'insta'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-pink-950/80 text-pink-200 hover:bg-pink-900 border border-pink-800/60'
                }`}
              >
                {copiedAccount === 'insta' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>تم النسخ!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ اليوزر</span>
                  </>
                )}
              </button>
            </div>

            {/* Description & Features */}
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {instagramData.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {instagramData.highlights.map((h, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800">
                  • {h}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
              <a
                href={instagramData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-xs font-extrabold shadow-md shadow-pink-600/20 transition-all hover:scale-[1.02]"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>زيارة الحساب ومراسلتي ↗</span>
              </a>

              <button
                onClick={() => setActiveQr(activeQr === 'insta' ? null : 'insta')}
                title="عرض رمز QR للهاتف"
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-pink-300 border border-pink-900/50 transition-colors"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>

            {/* QR Code Popover */}
            {activeQr === 'insta' && (
              <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-pink-700/50 text-center animate-fadeIn">
                <div className="text-xs font-bold text-pink-300 mb-1 flex items-center justify-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>امسح بكاميرا الهاتف للفتح فوراً</span>
                </div>
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(instagramData.url)}&color=ec4899&bgcolor=020617`} 
                  alt="QR Code Instagram"
                  className="mx-auto w-32 h-32 rounded-lg border border-pink-900/40 p-1 bg-slate-950"
                  loading="lazy"
                />
                <div className="text-[11px] text-slate-400 font-mono mt-1">{instagramData.displayTag}</div>
              </div>
            )}
          </div>

          {/* 2. YouTube Interactive Card */}
          <div className="relative rounded-2xl bg-gradient-to-b from-red-950/20 via-slate-900/60 to-slate-950 border border-red-900/40 hover:border-red-500/60 p-5 transition-all duration-300 group hover:shadow-xl hover:shadow-red-950/30">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-700 p-[2px] shadow-lg shadow-red-600/30 shrink-0">
                  <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                    <Youtube className="w-6 h-6 text-red-500 group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-950/80 text-red-300 border border-red-800/40">
                      YouTube
                    </span>
                    <span className="text-[11px] text-sky-400 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      محتوى متجدد
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-0.5">{youtubeData.name}</h4>
                </div>
              </div>
            </div>

            {/* Username Display Box */}
            <div className="p-3 rounded-xl bg-slate-950/80 border border-red-900/30 mb-3.5 flex items-center justify-between gap-2">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-medium">اسم القناة واليوزر (Handle):</div>
                <div className="font-mono text-base font-black text-red-400 tracking-wide select-all dir-ltr text-left">
                  {youtubeData.displayTag}
                </div>
              </div>

              {/* Quick Copy Button */}
              <button
                onClick={() => copyToClipboard(youtubeData.username, 'youtube', 'يوتيوب')}
                title="نسخ يوزر اليوتيوب"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  copiedAccount === 'youtube'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-red-950/80 text-red-200 hover:bg-red-900 border border-red-800/60'
                }`}
              >
                {copiedAccount === 'youtube' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>تم النسخ!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ اليوزر</span>
                  </>
                )}
              </button>
            </div>

            {/* Description & Features */}
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {youtubeData.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {youtubeData.highlights.map((h, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800">
                  • {h}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-1 border-t border-slate-800/80">
              <a
                href={youtubeData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-extrabold shadow-md shadow-red-600/20 transition-all hover:scale-[1.02]"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>زيارة القناة والاشتراك ↗</span>
              </a>

              <button
                onClick={() => setActiveQr(activeQr === 'youtube' ? null : 'youtube')}
                title="عرض رمز QR للهاتف"
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-red-300 border border-red-900/50 transition-colors"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>

            {/* QR Code Popover */}
            {activeQr === 'youtube' && (
              <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-red-700/50 text-center animate-fadeIn">
                <div className="text-xs font-bold text-red-400 mb-1 flex items-center justify-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>امسح بكاميرا الهاتف للفتح فوراً</span>
                </div>
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(youtubeData.url)}&color=ef4444&bgcolor=020617`} 
                  alt="QR Code YouTube"
                  className="mx-auto w-32 h-32 rounded-lg border border-red-900/40 p-1 bg-slate-950"
                  loading="lazy"
                />
                <div className="text-[11px] text-slate-400 font-mono mt-1">{youtubeData.displayTag}</div>
              </div>
            )}
          </div>

        </div>

        {/* Footer info note */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span>لأي استفسار أو طلب مشروع خاص: راسلني مباشرة على خاص إنستغرام <strong className="text-pink-300 font-mono">@slsabil_sos</strong></span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
            <span>Official Handles Verified</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
          </div>
        </div>

      </div>
    </div>
  );
};
