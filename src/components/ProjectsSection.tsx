import React, { useState } from 'react';
import { ProjectItem } from '../types';
import { Sparkles, ExternalLink, Plus, Filter, Search, Eye, Tag, Calendar, User, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenAddProject: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onOpenAddProject
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = [
    { id: 'all', name: 'كافة الأعمال' },
    { id: 'web', name: 'مواقع وبرمجيات' },
    { id: 'apps', name: 'تطبيقات ومتاجر' },
    { id: 'ai', name: 'ذكاء اصطناعي وفيديو' },
    { id: 'design', name: 'هوية بصرية وستيكرات' },
    { id: 'content', name: 'ملخصات وقصص PDF' },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'all' || project.categorySlug === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSpecialNoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="projects" className="py-20 bg-[#0c0d12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 text-blue-400 border border-blue-800/50 text-xs font-bold font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>معرض الإبداع البرمجي والتصميمي</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
              أحدث مشاريعي المنجزة
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              تصفح نماذج من أعمالي البرمجية، الإعلانية، وتصاميم الهوية الرقمية. بإمكانك إضافة مشاريعك وتحديثها مباشرة من لوحة التحكم!
            </p>
          </div>

          {/* Add Project Quick Button */}
          <button
            onClick={onOpenAddProject}
            className="self-start md:self-auto flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة مشروع جديد للوحة التحكم</span>
          </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ابحث عن مشروع أو تقنية..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white text-xs placeholder:text-slate-500 outline-none"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer group relative rounded-3xl bg-[#0e1017] border border-slate-800/90 hover:border-blue-500/60 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-950/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Project Image Box with Tape Effect */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  {/* Category Tag Overlay */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-800 text-[11px] font-bold text-blue-400">
                    {project.category}
                  </div>

                  {/* Special Note Ribbon if applicable */}
                  {project.isSpecialNote && (
                    <div 
                      onClick={handleSpecialNoteClick}
                      className="absolute bottom-3 inset-x-3 p-2 rounded-xl bg-gradient-to-r from-blue-950/90 to-slate-900/95 border-2 border-blue-500 text-center shadow-lg transform hover:scale-105 transition-transform animate-pulse"
                    >
                      <span className="text-xs font-black text-white font-['Cairo',sans-serif]">
                        {project.specialNoteText || 'ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🤓✨'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-slate-800 text-[11px] font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/60 mt-4">
                <span className="text-xs text-slate-500 font-mono">
                  {project.date || '2025'}
                </span>
                <div className="flex items-center gap-2">
                  {project.link && project.link !== '#' && (
                    <a
                      href={project.link.startsWith('http') ? project.link : `https://${project.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800/60 text-[11px] font-bold transition-all hover:scale-105 shadow-sm"
                      title="دخول التطبيق وتجربته حياً"
                    >
                      <span>دخول التطبيق</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <span className="flex items-center gap-1 text-xs font-bold text-blue-400 group-hover:translate-x-[-4px] transition-transform">
                    <span>عرض التفاصيل</span>
                    <Eye className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 p-8 rounded-3xl bg-slate-900/40 border border-dashed border-slate-800 space-y-3">
            <span className="text-4xl">🔍</span>
            <h3 className="text-lg font-bold text-white">لم يتم العثور على مشاريع مطابقة</h3>
            <p className="text-sm text-slate-400">جرب البحث بكلمة أخرى أو اختر تصنيفاً مختلفاً.</p>
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0e1017] border-2 border-blue-600/50 p-6 md:p-8 shadow-2xl space-y-6"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 left-5 p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-950 border border-slate-800">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              {selectedProject.isSpecialNote && (
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-black shadow-lg">
                  {selectedProject.specialNoteText || 'ملاحظه: هذا اني سويته ضمن المشاريع هيهي'}
                </div>
              )}
            </div>

            {/* Title & Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-blue-950 text-blue-400 border border-blue-800 text-xs font-bold">
                  {selectedProject.category}
                </span>
                {selectedProject.client && (
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-500" />
                    الجهة: {selectedProject.client}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-black text-white">
                {selectedProject.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
              {selectedProject.description}
            </p>

            {/* Tags */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400">التقنيات والأدوات المستخدمة:</div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-blue-300 text-xs font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800"
              >
                إغلاق النافذة
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.link && selectedProject.link !== '#' && (
                  <a
                    href={selectedProject.link.startsWith('http') ? selectedProject.link : `https://${selectedProject.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>دخول التطبيق / المعاينة الحية ↗</span>
                  </a>
                )}

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30"
                >
                  طلب مشروع مشابه
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
