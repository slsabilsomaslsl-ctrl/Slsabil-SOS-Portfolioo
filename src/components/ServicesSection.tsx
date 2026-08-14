import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { ServiceItem } from '../types';
import { 
  Sparkles, Globe, Smartphone, Mic, BookOpen, Presentation, 
  Tv, Briefcase, Palette, Sticker, FileText, Check, ArrowUpRight, 
  HelpCircle, ChevronDown, ChevronUp, Play
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForDemo: (demoType: string) => void;
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForDemo,
  onSelectServiceForInquiry
}) => {
  const [expandedExamples, setExpandedExamples] = useState<Record<string, boolean>>({
    'ai-ads': true,
    'web-dev': true,
    'text-to-speech': true,
  });

  const toggleExample = (id: string) => {
    setExpandedExamples(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getServiceIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-blue-400";
    switch (iconName) {
      case 'Sparkles': return <Sparkles className={iconClass} />;
      case 'Globe': return <Globe className={iconClass} />;
      case 'Smartphone': return <Smartphone className={iconClass} />;
      case 'Mic': return <Mic className={iconClass} />;
      case 'BookOpen': return <BookOpen className={iconClass} />;
      case 'Presentation': return <Presentation className={iconClass} />;
      case 'Tv': return <Tv className={iconClass} />;
      case 'Briefcase': return <Briefcase className={iconClass} />;
      case 'Palette': return <Palette className={iconClass} />;
      case 'Sticker': return <Sticker className={iconClass} />;
      case 'FileText': return <FileText className={iconClass} />;
      default: return <Sparkles className={iconClass} />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#090a0f] relative border-t border-slate-800/80">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 text-blue-400 border border-blue-800/60 text-xs font-bold font-mono">
            <span>✨ 11 خدمة متكاملة بإبداع فائق</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            خدماتي الرقمية والتصميمية
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            كل خدمة مشروحة بمثال <strong className="text-blue-400">بسيط، فكاهي، ومهني</strong> حتى تشوف شلون نحول الفكرة لنتيجة ملموسة!
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => {
            const isExpanded = expandedExamples[service.id] ?? false;

            return (
              <div
                key={service.id}
                className="group relative rounded-3xl bg-[#0e1017] border border-slate-800/90 hover:border-blue-500/50 p-6 shadow-xl hover:shadow-2xl hover:shadow-blue-950/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Badge & Number */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-800/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 text-xs font-bold border border-slate-800">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="space-y-1 mb-3">
                    <div className="text-xs font-semibold text-blue-400">
                      {service.category}
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-1.5 mb-5 text-xs text-slate-400">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Humorous & Professional Example Card (Requested Feature) */}
                  <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950/40 border border-slate-800 p-4 mb-4">
                    <button
                      onClick={() => toggleExample(service.id)}
                      className="w-full flex items-center justify-between text-xs font-bold text-blue-300 hover:text-blue-200 transition-colors"
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-sm">🎭</span>
                        <span>المثال الفكاهي والمهني للخدمة:</span>
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-blue-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-blue-400" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2 text-xs">
                        <div className="text-slate-300 font-medium">
                          <strong className="text-amber-400">السيناريو:</strong> {service.funnyExample.scenario}
                        </div>
                        <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-800/40 text-blue-200 leading-relaxed">
                          <strong className="text-blue-300">اللمسة الفكاهية:</strong> {service.funnyExample.humorousNote}
                        </div>
                        <div className="text-slate-300 pt-1">
                          <strong className="text-emerald-400">النتيجة المهنية:</strong> {service.funnyExample.professionalOutcome}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 flex items-center gap-2 border-t border-slate-800/80">
                  {service.demoType && (
                    <button
                      onClick={() => onSelectServiceForDemo(service.demoType!)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-blue-950/70 hover:bg-blue-900/80 text-blue-300 hover:text-white border border-blue-700/50 text-xs font-bold transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>جرّب ديمو</span>
                    </button>
                  )}
                  <button
                    onClick={() => onSelectServiceForInquiry(service.title)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02]"
                  >
                    <span>طلب الخدمة</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
