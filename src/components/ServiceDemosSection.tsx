import React, { useState } from 'react';
import { 
  Sparkles, Mic, BookOpen, FileText, Sticker, Play, Volume2, 
  Download, RefreshCw, Send, Check, Copy, Laptop, FileDown, Layers
} from 'lucide-react';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';

interface ServiceDemosSectionProps {
  initialTab?: string;
}

export const ServiceDemosSection: React.FC<ServiceDemosSectionProps> = ({ initialTab = 'tts' }) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // 1. Text to Speech State
  const [ttsText, setTtsText] = useState('أهلاً بكم في بورتفوليو سلسبيل، حيث يتحول الإبداع البرمجي والتصميمي إلى واقع مبهر!');
  const [ttsVoiceType, setTtsVoiceType] = useState('doc'); // doc, energetic, kids
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // 2. AI Ad Script State
  const [adProduct, setAdProduct] = useState('كافيه ومحمصة بغدادية مميزة');
  const [adTone, setAdTone] = useState('فكاهي عراقي حماسي');
  const [adAudience, setAdAudience] = useState('عشاق القهوة والشباب');
  const [generatedScript, setGeneratedScript] = useState('');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);

  // 3. Study Summarizer State
  const [studyText, setStudyText] = useState(
    'الحوسبة السحابية (Cloud Computing) هي تقديم خدمات الحوسبة بما في ذلك الخوادم ووحدات التخزين وقواعد البيانات والشبكات والبرمجيات عبر الإنترنت. تتيح الحوسبة السحابية للشركات خفض تكاليف البنية التحتية، وزيادة المرونة وسرعة التطوير دون الحاجة لشراء خوادم مادية باهظة الثمن.'
  );
  const [studySubject, setStudySubject] = useState('هندسة برمجيات وشبكات');
  const [studySummary, setStudySummary] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);

  // 4. Story to PDF State
  const [storyTitle, setStoryTitle] = useState('مغامرة القط الذكي SOS');
  const [storyGenre, setStoryGenre] = useState('مغامرات أطفال خيالية');
  const [storyMoral, setStoryMoral] = useState('التعاون والذكاء لحل المشكلات');
  const [storyContent, setStoryContent] = useState(
    'في مدينة المستقبل المضيئة، عاش قط عبقري يُدعى SOS. كان يرتدي نظارة زرقاء ويحب برمجة الروبوتات الصغيرة لمساعدة جيرانه في حديقة الأزهار. وفي يوم من الأيام، توقفت طاقة الحديقة، فقام SOS بجمع أصدقائه وابتكار نظام طاقة شمسية ذكي أعاد الحياة لكل زهرة!'
  );
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);

  // 5. Interactive Stickers State
  const [stickerOnLaptop, setStickerOnLaptop] = useState<string[]>([
    '🐱 SOS DEV',
    '⚡ 100% CODE',
    '👑 SLSABIL'
  ]);

  // Audio synthesizer player
  const handlePlayTTS = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(ttsText);
      utterance.lang = 'ar-SA';
      
      if (ttsVoiceType === 'boy') {
        utterance.rate = 1.05;
        utterance.pitch = 1.1;
      } else if (ttsVoiceType === 'energetic') {
        utterance.rate = 1.15;
        utterance.pitch = 1.2;
      } else if (ttsVoiceType === 'doc') {
        utterance.rate = 0.9;
        utterance.pitch = 0.85;
      } else {
        utterance.rate = 1.05;
        utterance.pitch = 1.4;
      }

      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      window.speechSynthesis.speak(utterance);
    } else {
      alert('المتصفح لا يدعم تشغيل الصوت المباشر.');
    }
  };

  // Generate AI Ad Script
  const handleGenerateAdScript = async () => {
    setIsGeneratingScript(true);
    try {
      const res = await fetch('/api/demo/ad-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName: adProduct, tone: adTone, targetAudience: adAudience })
      });
      const data = await res.json();
      setGeneratedScript(data.script || 'تم توليد السكربت بنجاح!');
      confetti({ particleCount: 40, spread: 60 });
    } catch (e) {
      setGeneratedScript('فيديو إعلاني AI حماسي:\n[مشهد 1]: قهوة بغدادية تفور مع دخان سينمائي بدقة 4K.\nالمعلق: "تعبت من المزاج العكر؟ جرب قهوتنا وخلي يومك يبدي بطاقة نار!"');
    } finally {
      setIsGeneratingScript(false);
    }
  };

  // Generate Study Summary
  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const res = await fetch('/api/demo/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: studyText, subject: studySubject, level: 'جامعي' })
      });
      const data = await res.json();
      setStudySummary(data.summary || 'تم إنشاء الملخص البصري!');
      confetti({ particleCount: 40, spread: 60 });
    } catch (e) {
      setStudySummary('📌 ملخص ذكي:\n- المفهوم: الحوسبة السحابية.\n- الفوائد: مرونة عالية، خفض تكاليف الخوادم.\n- سؤال امتحان متوقع: ما الفرق بين الاستضافة التقليدية والحوسبة السحابية؟');
    } finally {
      setIsSummarizing(false);
    }
  };

  // Generate Story AI
  const handleGenerateStory = async () => {
    setIsGeneratingStory(true);
    try {
      const res = await fetch('/api/demo/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: storyTitle, genre: storyGenre, moral: storyMoral })
      });
      const data = await res.json();
      setStoryContent(data.story || storyContent);
      confetti({ particleCount: 40, spread: 60 });
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingStory(false);
    }
  };

  // Download real PDF
  const handleDownloadStoryPDF = () => {
    const doc = new jsPDF();
    doc.setFont("Helvetica", "bold");
    doc.text(`SlsabilSOS Story Publishing: ${storyTitle}`, 14, 20);
    doc.setFont("Helvetica", "normal");
    doc.text(`Genre: ${storyGenre}`, 14, 30);
    doc.text(`Moral: ${storyMoral}`, 14, 38);
    doc.line(14, 42, 196, 42);
    
    // Multi-line split
    const splitText = doc.splitTextToSize(storyContent, 180);
    doc.text(splitText, 14, 52);
    
    doc.text(`--- Crafted with love by SlsabilSOS Portfolio ---`, 14, 280);
    doc.save(`${storyTitle.replace(/\s+/g, '_')}_SlsabilSOS.pdf`);
    
    confetti({ particleCount: 60, spread: 70 });
  };

  const tabs = [
    { id: 'tts', name: 'تحويل النص لكلام (TTS)', icon: Mic },
    { id: 'ai-ad', name: 'مولد إعلانات الـ AI', icon: Sparkles },
    { id: 'study-summary', name: 'الملخصات الدراسية الذكية', icon: BookOpen },
    { id: 'story-pdf', name: 'تأليف قصة وتصدير PDF', icon: FileText },
    { id: 'stickers', name: 'ستوديو الستيكرات', icon: Sticker },
  ];

  return (
    <section id="demos" className="py-20 bg-[#090a0f] relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 text-blue-400 border border-blue-800 text-xs font-bold font-mono">
            <span>🎮 تجربة حية وتفاعلية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            مختبر تجربة الخدمات الرقمية
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            جرّب قوة أدوات الذكاء الاصطناعي، تحويل النص إلى صوت، ملخصات الملازم، وتوليد ملفات الـ PDF مباشرة!
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Text-to-Speech Studio */}
        {activeTab === 'tts' && (
          <div className="max-w-3xl mx-auto rounded-3xl bg-[#0e1017] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">ستوديو تحويل النص إلى تعليق صوتي (Voiceover)</h3>
                  <p className="text-xs text-slate-400">اختر نبرة الصوت واستمع للمعاينة الفورية بنقاء عالي</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">النص المراد تحويله لصوت:</label>
                <textarea
                  rows={3}
                  value={ttsText}
                  onChange={(e) => setTtsText(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  placeholder="اكتب النص هنا..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">نبرة وطابع المعلق الصوتي:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'boy', name: 'صوت فتى يافع 👦🏻', desc: 'صوت فتى ذكر مرح وذكي' },
                    { id: 'doc', name: 'وثائقي فخم 🎙️', desc: 'مناسب للإعلانات الرسمية' },
                    { id: 'energetic', name: 'حماسي وسريع ⚡', desc: 'مناسب لريلز وتيك توك' },
                    { id: 'kids', name: 'لطيف للأطفال 🧸', desc: 'مناسب لقصص يوتيوب كيدز' },
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setTtsVoiceType(v.id)}
                      className={`p-3 rounded-xl border text-right transition-all ${
                        ttsVoiceType === v.id
                          ? 'bg-blue-950 border-blue-500 text-white shadow-md'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="font-bold text-xs">{v.name}</div>
                      <div className="text-[10px] opacity-70 mt-1">{v.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Player control */}
              <div className="pt-4 flex items-center justify-between gap-4 border-t border-slate-800">
                <button
                  onClick={handlePlayTTS}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                    isPlayingAudio
                      ? 'bg-amber-500 text-slate-950 animate-pulse'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isPlayingAudio ? 'جاري التشغيل الصوتي...' : 'تشغيل المعاينة الصوتية الآن 🔊'}</span>
                </button>

                <span className="text-xs text-slate-400">
                  ملاحظة: في المشاريع الحقيقية نستخدم استوديو ذكاء اصطناعي بنبرات فخمة وصيغ WAV/MP3 عالية النقاوة!
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: AI Ad Script Generator */}
        {activeTab === 'ai-ad' && (
          <div className="max-w-3xl mx-auto rounded-3xl bg-[#0e1017] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">مولد سكربتات إعلانات الـ AI</h3>
                  <p className="text-xs text-slate-400">اكتب فكرة منتجك واحصل على سيناريو إعلاني هوليوودي جاهز</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">اسم المنتج أو النشاط:</label>
                <input
                  type="text"
                  value={adProduct}
                  onChange={(e) => setAdProduct(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">النبرة التسويقية:</label>
                <input
                  type="text"
                  value={adTone}
                  onChange={(e) => setAdTone(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateAdScript}
              disabled={isGeneratingScript}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              {isGeneratingScript ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{isGeneratingScript ? 'جاري التوليد بالذكاء الاصطناعي...' : 'توليد سيناريو الإعلان الآن 🎬'}</span>
            </button>

            {generatedScript && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-blue-900/50 space-y-2">
                <div className="flex items-center justify-between text-xs text-blue-400 font-bold">
                  <span>السيناريو الإعلاني المقترح:</span>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(generatedScript);
                      alert('تم نسخ السكربت!');
                    }}
                    className="flex items-center gap-1 text-slate-400 hover:text-white"
                  >
                    <Copy className="w-3 h-3" />
                    <span>نسخ</span>
                  </button>
                </div>
                <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed font-mono">
                  {generatedScript}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Study Summarizer */}
        {activeTab === 'study-summary' && (
          <div className="max-w-3xl mx-auto rounded-3xl bg-[#0e1017] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">ملخصات الملازم والمناهج الدراسية</h3>
                <p className="text-xs text-slate-400">تحويل أي نص دراسي لملخص ذكي مع أسئلة امتحانات متوقعة</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">المادة / الموضوع:</label>
                <input
                  type="text"
                  value={studySubject}
                  onChange={(e) => setStudySubject(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">فقرة من المحاضرة أو الملزمة:</label>
                <textarea
                  rows={4}
                  value={studyText}
                  onChange={(e) => setStudyText(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs outline-none"
                />
              </div>

              <button
                onClick={handleSummarize}
                disabled={isSummarizing}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-md flex items-center justify-center gap-2"
              >
                {isSummarizing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BookOpen className="w-4 h-4" />}
                <span>{isSummarizing ? 'جاري التلخيص الذكي...' : 'تلخيص المحاضرة بأسلوب سلسبيل 🎓'}</span>
              </button>

              {studySummary && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-900/50 space-y-2">
                  <div className="text-xs text-emerald-400 font-bold">الملخص الأكاديمي الذكي:</div>
                  <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                    {studySummary}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Story to PDF */}
        {activeTab === 'story-pdf' && (
          <div className="max-w-3xl mx-auto rounded-3xl bg-[#0e1017] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">كتابة القصص والروايات وتحويلها لـ PDF</h3>
                <p className="text-xs text-slate-400">تأليف القصة، ترتيب الفصول، وتنزيلها كملف PDF فخم للطباعة والقراءة</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">عنوان القصة:</label>
                <input
                  type="text"
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">النوع الأدبي:</label>
                <input
                  type="text"
                  value={storyGenre}
                  onChange={(e) => setStoryGenre(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-300">نص القصة والأحداث:</label>
                <button
                  onClick={handleGenerateStory}
                  disabled={isGeneratingStory}
                  className="text-[11px] text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{isGeneratingStory ? 'جاري التأليف...' : 'تأليف قصة جديدة بالـ AI'}</span>
                </button>
              </div>
              <textarea
                rows={5}
                value={storyContent}
                onChange={(e) => setStoryContent(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs outline-none"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
              <button
                onClick={handleDownloadStoryPDF}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/30 transition-transform active:scale-95"
              >
                <FileDown className="w-4 h-4" />
                <span>تحميل ملف القصة بصيغة PDF فوراً 📥</span>
              </button>
              <span className="text-[11px] text-slate-400">ينشئ ملف PDF متكامل جاهز للطباعة والقراءة</span>
            </div>
          </div>
        )}

        {/* Tab 5: Stickers Studio */}
        {activeTab === 'stickers' && (
          <div className="max-w-3xl mx-auto rounded-3xl bg-[#0e1017] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center">
                <Sticker className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">ستوديو ستيكرات الجرنج والقطط للطباعة</h3>
                <p className="text-xs text-slate-400">تصاميم Die-Cut مخصصة للابتوبات والبراندات</p>
              </div>
            </div>

            {/* Virtual Laptop Preview */}
            <div className="relative rounded-3xl bg-slate-950 border-2 border-slate-800 p-8 flex flex-col items-center justify-center min-h-[260px] overflow-hidden">
              <div className="text-xs text-slate-500 font-mono mb-4 flex items-center gap-2">
                <Laptop className="w-4 h-4 text-blue-400" />
                <span>معاينة الستيكرات على غطاء اللابتوب:</span>
              </div>

              <div className="flex flex-wrap gap-4 items-center justify-center">
                {stickerOnLaptop.map((stk, idx) => (
                  <div
                    key={idx}
                    className={`cursor-pointer px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border-2 border-dashed border-blue-400 text-white font-black text-xs shadow-xl transform ${
                      idx % 2 === 0 ? 'rotate-[-6deg]' : 'rotate-[8deg]'
                    } hover:scale-110 transition-transform`}
                  >
                    {stk}
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-400 mt-6">
                ✨ تصاميم جاهزة للمطابع بخطوط القص (Cut Contour) ودقة 300DPI
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setStickerOnLaptop(prev => [...prev, `🔥 CAT #${prev.length + 1}`]);
                  confetti({ particleCount: 30, spread: 50 });
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
              >
                + إضافة ستيكر جديد للشاشة
              </button>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800"
              >
                طلب باكج ستيكرات مخصص
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
