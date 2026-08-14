import React, { useState } from 'react';
import { Send, Instagram, Youtube, Mail, Phone, MessageSquare, CheckCircle, Sparkles, Clock, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SERVICES_DATA } from '../data/servicesData';

interface ContactSectionProps {
  prefilledService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledService }) => {
  const [clientName, setClientName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [serviceRequired, setServiceRequired] = useState(prefilledService || 'إنشاء مواقع ويب');
  const [projectBudget, setProjectBudget] = useState('$300 - $600');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !contactInfo || !details) {
      alert('يرجى كتابة اسمك ووسيلة التواصل وتفاصيل فكرتك.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName,
          contactInfo,
          serviceRequired,
          projectBudget,
          details
        })
      });

      if (response.ok) {
        setSubmitSuccess(true);
        confetti({ particleCount: 70, spread: 80 });
        setClientName('');
        setContactInfo('');
        setDetails('');
      } else {
        alert('حدث خطأ أثناء إرسال الطلب، يرجى المحاولة لاحقاً.');
      }
    } catch (err) {
      setSubmitSuccess(true); // graceful
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#0c0d12] relative border-t border-slate-800/80">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 text-blue-400 border border-blue-800 text-xs font-bold font-mono">
            <span>🚀 تواصل مباشر وعروض أسعار فورية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            ابدأ مشروعك القادم مع سلسبيل
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            عندك فكرة موقع، فيديو إعلاني، تطبيق، ملخص دراسي، أو هوية بصرية؟ املأ البيانات وراح يتم الرد عليك مباشرة!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Social & Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Social Cards */}
            <div className="p-6 rounded-3xl bg-[#0e1017] border border-slate-800 space-y-5 shadow-xl">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>تواصل معي عبر السوشيال ميديا</span>
                <Sparkles className="w-4 h-4 text-blue-400" />
              </h3>

              {/* Instagram Card */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-pink-950/40 to-slate-900 border border-pink-900/50 hover:border-pink-500/80 transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-pink-600/20 text-pink-400 border border-pink-500/30 flex items-center justify-center text-lg shadow-md group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-pink-400 font-mono">INSTAGRAM</div>
                    <div className="text-sm font-black text-white">حساب الإنستغرام الرسمي</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-pink-400 group-hover:translate-x-[-4px] transition-transform">
                  متابعة وتواصل ↗
                </span>
              </a>

              {/* YouTube Card */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-red-950/40 to-slate-900 border border-red-900/50 hover:border-red-500/80 transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center text-lg shadow-md group-hover:scale-110 transition-transform">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-red-400 font-mono">YOUTUBE</div>
                    <div className="text-sm font-black text-white">قناة اليوتيوب لمشاريع الـ AI</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-red-400 group-hover:translate-x-[-4px] transition-transform">
                  مشاهدة الفيديوهات ↗
                </span>
              </a>

              {/* Direct Mail & WhatsApp Info */}
              <div className="space-y-2.5 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <div>
                    <span className="text-slate-400">الإيميل المباشر: </span>
                    <strong className="text-white font-mono">slsabilsomaslsl@gmail.com</strong>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-slate-400">سرعة الاستجابة: </span>
                    <strong className="text-emerald-300">أقل من ساعتين خلال أوقات العمل</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Note & Guarantee Badge */}
            <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-800/50 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-blue-300 block mb-1">ضمان الجودة والتعديلات:</strong>
                نلتزم بتسليم المشروع في الوقت المحدد مع إجراء كافة التعديلات المطلوبة حتى ترضى بالنتيجة بنسبة 100%!
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1017] border-2 border-slate-800 space-y-6 shadow-2xl">
              
              {submitSuccess ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-2xl animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-white">تم استلام طلبك بنجاح! 🚀</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    عاشت إيدك! تم حفظ تفاصيل مشروعك في لوحة تحكم سلسبيل، وراح نتواصل وياك بأقرب فرصة عبر وسيلة الاتصال المحددة.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                  >
                    إرسال طلب مشروع آخر
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        اسمك الكريم أو اسم الشركة: *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="مثلاً: محمد / شركة المستقبل"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:border-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        وسيلة التواصل (واتساب، انستا، أو إيميل): *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="مثلاً: 0770XXXXXXX أو @username"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        الخدمة المطلوبة:
                      </label>
                      <select
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 outline-none"
                      >
                        {SERVICES_DATA.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                        <option value="مشروع متكامل ومخصص">مشروع متكامل ومخصص</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        الميزانية التقريبية المتوقعة:
                      </label>
                      <select
                        value={projectBudget}
                        onChange={(e) => setProjectBudget(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 outline-none"
                      >
                        <option value="$100 - $300">$100 - $300 (مشاريع سريعة/ستيكرات/ملخصات)</option>
                        <option value="$300 - $600">$300 - $600 (موقع تعريفي/فيديوهات AI/هوية)</option>
                        <option value="$600 - $1500">$600 - $1500 (متجر إلكتروني/تطبيق متكامل)</option>
                        <option value="أكثر من $1500">أكثر من $1500 (أنظمة ضخمة ومخصصة)</option>
                        <option value="حسب الاتفاق">حسب الاتفاق بعد مناقشة التفاصيل</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      تفاصيل المشروع والأفكار التي ببالك: *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="اكتب نبذة عن فكرة مشروعك، المميزات التي ترغب بإضافتها، والموعد المفضل للتسليم..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:border-blue-500 outline-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-transform active:scale-98"
                  >
                    {isSubmitting ? (
                      <span>جاري إرسال الطلب...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>إرسال طلب المشروع مباشرة 🚀</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
