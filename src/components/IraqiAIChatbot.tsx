import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { Send, Bot, X, Sparkles, Volume2, VolumeX, User, RefreshCw, MessageSquare, Flame, AudioWaveform as Waveform, Mic, LogOut } from 'lucide-react';
import confetti from 'canvas-confetti';

interface IraqiAIChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IraqiAIChatbot: React.FC<IraqiAIChatbotProps> = ({ isOpen, onClose }) => {
  const initialGreeting = `هلاا عيوني 👦🏻! اني المساعد الذكي مالت سلسبيل )
☝🏻 شغلتي أكلك شنو تكدر تسوي سلسبيل العظيمة
(الي اني مستغرب شلون 😂 كدرت تسوي كل هذا الإبداع البرمجي والتصميمي!)

كلي يا غالي، شنو ببالك؟ موقع، تطبيق، إعلان بالـ AI، ملازم دراسية، ستيكرات، لو فيديو أطفال يخبل؟`;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text: initialGreeting,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [boyVoiceStyle, setBoyVoiceStyle] = useState<'lively' | 'calm' | 'energetic'>('lively');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPrompts = [
    'شنو الخدمات اللي تقدمها سلسبيل؟ 🚀',
    'تكدر تسويلي موقع ومتجر إلكتروني؟ 🛍️',
    'شلون فكرة إعلانات الـ AI وفيديوهات الأطفال؟ 🎬',
    'احجيلي نكتة عن البرمجة والديدلاين 😂',
    'شلون اتواصل ويا سلسبيل مباشرة؟ 📲'
  ];

  // Load voices for speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const updateVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
      };

      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Keyboard shortcut: close chat on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    } else {
      // Stop speech when closing modal
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        setSpeakingMessageId(null);
      }
    }
  }, [messages, isOpen]);

  // Find best matching male / boy voice
  const getBoyVoice = () => {
    if (!availableVoices || availableVoices.length === 0) return null;

    // 1. Try finding Arabic male voice
    const arMaleVoice = availableVoices.find(v => 
      (v.lang.startsWith('ar') || v.lang.includes('AR')) && 
      (v.name.toLowerCase().includes('male') || 
       v.name.toLowerCase().includes('maged') || 
       v.name.toLowerCase().includes('naayf') || 
       v.name.toLowerCase().includes('tarik') || 
       v.name.toLowerCase().includes('shakir') || 
       v.name.toLowerCase().includes('hamad') ||
       v.name.toLowerCase().includes('zayd') ||
       v.name.toLowerCase().includes('bilal'))
    );
    if (arMaleVoice) return arMaleVoice;

    // 2. Try any Arabic voice
    const anyArVoice = availableVoices.find(v => v.lang.startsWith('ar') || v.lang.includes('AR'));
    if (anyArVoice) return anyArVoice;

    // 3. Fallback to male voice in other langs
    const generalMaleVoice = availableVoices.find(v => 
      v.name.toLowerCase().includes('male') || 
      v.name.toLowerCase().includes('david') || 
      v.name.toLowerCase().includes('george')
    );
    return generalMaleVoice || availableVoices[0];
  };

  const handleSpeak = (text: string, msgId?: string) => {
    if (!('speechSynthesis' in window)) return;

    // If already speaking this message, toggle pause/cancel
    if (isSpeaking && speakingMessageId === msgId) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();

    // Clean text from excessive markdown/emojis for smoother Arabic speech
    const cleanText = text
      .replace(/[#*_~`]/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText || text);
    
    // Choose selected boy voice
    const boyVoice = getBoyVoice();
    if (boyVoice) {
      utterance.voice = boyVoice;
      utterance.lang = boyVoice.lang || 'ar-SA';
    } else {
      utterance.lang = 'ar-SA';
    }

    // Configure pitch and rate to accurately simulate an energetic, young Iraqi male boy voice
    if (boyVoiceStyle === 'lively') {
      // Energetic young boy / teen voice
      utterance.pitch = 1.08;
      utterance.rate = 1.05;
    } else if (boyVoiceStyle === 'calm') {
      // Soft young lad voice
      utterance.pitch = 0.95;
      utterance.rate = 0.95;
    } else {
      // High enthusiasm boy voice
      utterance.pitch = 1.15;
      utterance.rate = 1.12;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      if (msgId) setSpeakingMessageId(msgId);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingMessageId(null);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeakingMessageId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const message = textToSend || inputText.trim();
    if (!message || isLoading) return;

    // Stop ongoing speech
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          history: messages.slice(-6)
        })
      });

      const data = await response.json();
      const botReply = data.reply || 'هلا والله عيوني! سلسبيل جاهزة لكل المشاريع الإبداعية. كلي تفاصيل فكرتك وتدلل!';
      const newBotMsgId = 'msg-' + (Date.now() + 1);

      const assistantMsg: ChatMessage = {
        id: newBotMsgId,
        sender: 'assistant',
        text: botReply,
        timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // If autoSpeak is enabled, speak out the new response with the boy's voice
      if (autoSpeak) {
        setTimeout(() => {
          handleSpeak(botReply, newBotMsgId);
        }, 300);
      }
    } catch (err) {
      const fallbackId = 'msg-err-' + Date.now();
      const fallbackText = 'تدلل أغاتي! نورت بورتفوليو سلسبيل. تكدر ترسل تفاصيل مشروعك من خانة تواصل معنا وسلسبيل راح تتواصل وياك بأسرع وقت! ✨';
      setMessages((prev) => [
        ...prev,
        {
          id: fallbackId,
          sender: 'assistant',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      if (autoSpeak) {
        setTimeout(() => {
          handleSpeak(fallbackText, fallbackId);
        }, 300);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      id="chatbot-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        id="iraqi-ai-chatbot-modal"
        className="relative w-full max-w-lg h-[640px] max-h-[92vh] rounded-3xl bg-[#0d0f15] border-2 border-blue-600/60 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Chat Header */}
        <div className="p-3.5 sm:p-4 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border-b border-blue-800/40 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative shrink-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 border border-blue-400/50 flex items-center justify-center text-xl sm:text-2xl shadow-lg shadow-blue-600/30">
                👦🏻
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse"></span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h3 className="text-xs sm:text-sm font-black text-white font-['Cairo',sans-serif] truncate">
                  مساعد سلسبيل الذكي 👦🏻
                </h3>
                <span className="shrink-0 px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[9px] sm:text-[10px] font-bold border border-blue-500/30 flex items-center gap-0.5">
                  <Mic className="w-2.5 h-2.5" /> صوت فتى
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5 truncate">
                <span>لهجة عراقية مرحة وذكية</span>
                {isSpeaking && (
                  <span className="text-emerald-400 flex items-center gap-1 text-[10px] font-bold animate-pulse">
                    • يتحدث 🎙️
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Header Controls: Auto-speech & Explicit Exit Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              id="toggle-auto-speak-btn"
              onClick={() => setAutoSpeak(!autoSpeak)}
              title={autoSpeak ? "إيقاف النطق التلقائي" : "تشغيل نطق الردود تلقائياً بصوت الفتى"}
              className={`p-2 rounded-xl border text-xs font-medium flex items-center gap-1 transition-all ${
                autoSpeak 
                  ? 'bg-blue-600 border-blue-400 text-white shadow-md shadow-blue-600/30' 
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {autoSpeak ? <Volume2 className="w-4 h-4 text-white animate-bounce" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Prominent Exit Button */}
            <button
              id="header-exit-chat-btn"
              onClick={onClose}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-950/70 hover:bg-red-600 text-red-300 hover:text-white border border-red-800/60 text-xs font-black transition-all active:scale-95 shadow-sm"
              title="الخروج من المحادثة (Esc)"
            >
              <LogOut className="w-3.5 h-3.5 rotate-180" />
              <span>خروج</span>
            </button>

            <button
              id="close-chatbot-modal-btn"
              onClick={onClose}
              title="إغلاق"
              className="p-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Voice Style Selector Bar */}
        <div className="px-3.5 py-1.5 bg-slate-950/90 border-b border-slate-800/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-400 flex items-center gap-1 font-medium">
            🎙️ نبرة صوت الفتى:
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setBoyVoiceStyle('lively')}
              className={`px-2 py-0.5 rounded-lg transition-all ${
                boyVoiceStyle === 'lively' 
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              فتى مرح 👦🏻
            </button>
            <button
              onClick={() => setBoyVoiceStyle('calm')}
              className={`px-2 py-0.5 rounded-lg transition-all ${
                boyVoiceStyle === 'calm' 
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              فتى هادئ 🎧
            </button>
            <button
              onClick={() => setBoyVoiceStyle('energetic')}
              className={`px-2 py-0.5 rounded-lg transition-all ${
                boyVoiceStyle === 'energetic' 
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              فتى حماسي ⚡
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 halftone-bg">
          {messages.map((msg) => {
            const isCurrentlySpeaking = isSpeaking && speakingMessageId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-start flex-row-reverse' : 'justify-start'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm shadow-md ${
                  msg.sender === 'user' 
                    ? 'bg-indigo-600 text-white font-bold' 
                    : 'bg-gradient-to-br from-blue-900 to-indigo-950 text-blue-200 border border-blue-700/60'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : '👦🏻'}
                </div>

                {/* Bubble */}
                <div className={`max-w-[84%] rounded-2xl p-3.5 space-y-1.5 shadow-md transition-all ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : isCurrentlySpeaking
                    ? 'bg-slate-900 border-2 border-blue-500 text-slate-100 rounded-tl-none shadow-blue-500/20'
                    : 'bg-slate-900/95 border border-slate-800 text-slate-100 rounded-tl-none'
                }`}>
                  <div className="text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                    {msg.text}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/50">
                    <span className={`text-[10px] font-mono ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-500'}`}>
                      {msg.timestamp}
                    </span>
                    {msg.sender === 'assistant' && (
                      <button
                        onClick={() => handleSpeak(msg.text, msg.id)}
                        title={isCurrentlySpeaking ? "إيقاف الصوت" : "استماع بصوت الفتى الذكر 👦🏻🎙️"}
                        className={`p-1 rounded-lg flex items-center gap-1 text-[10px] transition-all ${
                          isCurrentlySpeaking 
                            ? 'bg-blue-600 text-white font-bold animate-pulse' 
                            : 'text-slate-400 hover:text-blue-400 hover:bg-slate-800'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{isCurrentlySpeaking ? 'إيقاف الصوت' : 'صوت الفتى 👦🏻'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex items-center gap-2 p-3 max-w-[130px] rounded-2xl bg-slate-900 border border-slate-800 text-blue-400 text-xs font-bold animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>الفتى يكتب الرد...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {suggestionPrompts.map((sug, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(sug)}
              className="px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-blue-950 text-slate-300 hover:text-blue-300 border border-slate-800 text-[11px] font-medium whitespace-nowrap transition-all active:scale-95"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Chat Input & Bottom Exit Action */}
        <div className="p-3 bg-[#0d0f15] border-t border-slate-800 space-y-2">
          <div className="flex items-center gap-2">
            <input
              id="iraqi-chatbot-input-field"
              type="text"
              placeholder="اسأل الفتى الذكي عن مشاريع سلسبيل..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white text-xs placeholder:text-slate-500 outline-none"
            />

            <button
              id="iraqi-chatbot-send-btn"
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isLoading}
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white shadow-md shadow-blue-600/30 transition-transform active:scale-95 flex items-center justify-center shrink-0"
              title="إرسال الرسالة"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Bar with Exit Button and Hint */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-0.5">
            <span className="flex items-center gap-1 text-[10px] text-slate-500">
              💡 اضغط <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono text-[9px]">Esc</kbd> أو انقر بالخارج للخروج
            </span>

            <button
              id="exit-chatbot-footer-btn"
              onClick={onClose}
              className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-bold transition-colors py-1 px-2.5 rounded-lg bg-red-950/40 hover:bg-red-950/80 border border-red-800/40 active:scale-95"
            >
              <LogOut className="w-3.5 h-3.5 rotate-180" />
              <span>إنهاء المحادثة والخروج</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

