import React, { useState, useEffect } from 'react';
import { ProjectItem, ClientInquiry } from '../types';
import { 
  Lock, Plus, Trash2, Edit3, MessageSquare, Briefcase, Eye, 
  CheckCircle, Clock, ExternalLink, RefreshCw, Send, X, ArrowLeft, Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  onUpdateProjects: (updated: ProjectItem[]) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  projects,
  onUpdateProjects
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'inquiries'>('projects');
  const [inquiries, setInquiries] = useState<ClientInquiry[]>([]);
  const [isLoadingInquiries, setIsLoadingInquiries] = useState(false);

  // Form State for Add/Edit Project
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectCategory, setProjectCategory] = useState('تطبيقات ومتاجر ويب');
  const [categorySlug, setCategorySlug] = useState<'web' | 'apps' | 'ai' | 'design' | 'content'>('apps');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectImage, setProjectImage] = useState('/banner.jpg');
  const [projectTags, setProjectTags] = useState('React, AI, Tailwind');
  const [projectLink, setProjectLink] = useState('');
  const [isSpecialNote, setIsSpecialNote] = useState(false);
  const [specialNoteText, setSpecialNoteText] = useState('ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🤓✨');
  const [isFeatured, setIsFeatured] = useState(true);

  // Form Reset Helper
  const resetForm = () => {
    setEditingProjectId(null);
    setProjectTitle('');
    setProjectCategory('تطبيقات ومتاجر ويب');
    setCategorySlug('apps');
    setProjectDescription('');
    setProjectImage('/banner.jpg');
    setProjectTags('React, AI, Tailwind');
    setProjectLink('');
    setIsSpecialNote(false);
    setSpecialNoteText('ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🤓✨');
    setIsFeatured(true);
  };

  // Fetch inquiries from server
  const fetchInquiries = async () => {
    setIsLoadingInquiries(true);
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      if (Array.isArray(data)) {
        setInquiries(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingInquiries(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchInquiries();
    }
  }, [isOpen]);

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle || !projectDescription) {
      alert('يرجى كتابة عنوان المشروع ووصفه.');
      return;
    }

    const tagsArray = projectTags.split(',').map(t => t.trim()).filter(Boolean);
    const sanitizedLink = projectLink.trim();

    if (editingProjectId) {
      // Update existing project
      const updatedProjectData = {
        title: projectTitle,
        category: projectCategory,
        categorySlug,
        description: projectDescription,
        image: projectImage || '/banner.jpg',
        tags: tagsArray.length > 0 ? tagsArray : ['SlsabilSOS'],
        link: sanitizedLink || '#',
        isSpecialNote,
        specialNoteText,
        featured: isFeatured
      };

      try {
        await fetch(`/api/projects/${editingProjectId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedProjectData)
        });
      } catch (err) {
        console.error(err);
      }

      const updated = projects.map(p => {
        if (p.id === editingProjectId) {
          return {
            ...p,
            ...updatedProjectData
          };
        }
        return p;
      });
      onUpdateProjects(updated);
      resetForm();
      alert('تم تحديث بيانات المشروع بنجاح!');
    } else {
      // Add new project
      const newProj: ProjectItem = {
        id: 'proj-' + Date.now(),
        title: projectTitle,
        category: projectCategory,
        categorySlug,
        description: projectDescription,
        image: projectImage || '/banner.jpg',
        tags: tagsArray.length > 0 ? tagsArray : ['SlsabilSOS'],
        link: sanitizedLink || '#',
        isSpecialNote,
        specialNoteText,
        featured: isFeatured,
        date: new Date().getFullYear().toString(),
        client: 'عميل جديد'
      };

      try {
        await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProj)
        });
      } catch (err) {
        console.error(err);
      }

      onUpdateProjects([newProj, ...projects]);
      confetti({ particleCount: 50, spread: 60 });
      resetForm();
      alert('تمت إضافة المشروع الجديد بنجاح للمعرض!');
    }
  };

  const handleEditClick = (p: ProjectItem) => {
    setEditingProjectId(p.id);
    setProjectTitle(p.title);
    setProjectCategory(p.category);
    setCategorySlug(p.categorySlug);
    setProjectDescription(p.description);
    setProjectImage(p.image);
    setProjectTags(p.tags.join(', '));
    setProjectLink(p.link && p.link !== '#' ? p.link : '');
    setIsSpecialNote(Boolean(p.isSpecialNote));
    setSpecialNoteText(p.specialNoteText || 'ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🤓✨');
    setIsFeatured(Boolean(p.featured));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm('هل أنت متأكد من رغبتك بحذف هذا المشروع من المعرض؟')) return;
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.error(e);
    }
    onUpdateProjects(projects.filter(p => p.id !== id));
  };

  const handleUpdateInquiryStatus = async (id: string, status: ClientInquiry['status']) => {
    try {
      await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0c0d12]/95 backdrop-blur-md overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Dashboard Topbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-[#0e1017] border border-blue-900/50 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/20">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white">لوحة تحكم SlsabilSOS</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                  مدير النظام
                </span>
              </div>
              <p className="text-xs text-slate-400">إدارة المشاريع المعروضة، مراجعة رسائل العملاء، وتحديث المحتوى</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Tabs */}
            <div className="flex items-center bg-slate-900 p-1 rounded-2xl border border-slate-800 flex-1 sm:flex-none">
              <button
                onClick={() => setActiveTab('projects')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'projects'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>إدارة المشاريع ({projects.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('inquiries')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'inquiries'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>طلبات ورسائل العملاء ({inquiries.length})</span>
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab 1: Manage & Add Projects */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Add/Edit Project Form (5 cols) */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-[#0e1017] border border-slate-800 space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-blue-400" />
                  <span>{editingProjectId ? 'تعديل بيانات المشروع' : 'إضافة مشروع جديد للمعرض'}</span>
                </h3>
                {editingProjectId && (
                  <button
                    onClick={resetForm}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    إلغاء التعديل
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">عنوان المشروع: *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: تطبيق متجر ملابس ذكي"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">اسم التصنيف:</label>
                    <input
                      type="text"
                      value={projectCategory}
                      onChange={(e) => setProjectCategory(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">نوع التصنيف:</label>
                    <select
                      value={categorySlug}
                      onChange={(e) => setCategorySlug(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none"
                    >
                      <option value="web">مواقع ويب</option>
                      <option value="apps">تطبيقات ومتاجر</option>
                      <option value="ai">ذكاء اصطناعي وفيديو</option>
                      <option value="design">تصميم وهوية</option>
                      <option value="content">ملخصات وقصص</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">وصف المشروع: *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="اكتب شرحاً مختصراً عن مميزات المشروع والتقنيات المستخدمة..."
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none"
                  />
                </div>

                {/* App Entrance / Live Link Field */}
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-emerald-900/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1.5 font-bold text-emerald-300">
                      <ExternalLink className="w-4 h-4 text-emerald-400" />
                      <span>رابط دخول التطبيق / المعاينة الحية:</span>
                    </label>
                    {projectLink && projectLink !== '#' && (
                      <a
                        href={projectLink.startsWith('http') ? projectLink : `https://${projectLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300 underline font-mono"
                      >
                        <span>تجربة الرابط ↗</span>
                      </a>
                    )}
                  </div>
                  
                  <input
                    type="url"
                    placeholder="مثال: https://my-app.com أو https://github.com/..."
                    value={projectLink}
                    onChange={(e) => setProjectLink(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-left font-mono"
                    dir="ltr"
                  />

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>يُمكّن زوار المعرض من النقر على زر «دخول التطبيق ↗» لتجربة العمل حياً</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setProjectLink('https://')}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 hover:text-white"
                      >
                        https://
                      </button>
                      {projectLink && (
                        <button
                          type="button"
                          onClick={() => setProjectLink('')}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-rose-400 hover:text-rose-300"
                        >
                          مسح
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">رابط صورة المعاينة أو اختيار نموذج:</label>
                  <input
                    type="text"
                    value={projectImage}
                    onChange={(e) => setProjectImage(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none"
                  />
                  <div className="flex gap-2 mt-1.5 overflow-x-auto pb-1">
                    {['/banner.jpg', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600'].map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setProjectImage(img)}
                        className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 hover:text-white"
                      >
                        صورة جاهزة {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">الوسوم / التقنيات (مفصولة بفواصل):</label>
                  <input
                    type="text"
                    placeholder="React, TypeScript, Gemini AI"
                    value={projectTags}
                    onChange={(e) => setProjectTags(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white outline-none"
                  />
                </div>

                {/* Special Note checkbox */}
                <div className="p-3 rounded-xl bg-slate-950 border border-blue-900/40 space-y-2">
                  <label className="flex items-center gap-2 font-bold text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isSpecialNote}
                      onChange={(e) => setIsSpecialNote(e.target.checked)}
                      className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                    />
                    <span>إضافة شريط الملاحظة الفكاهية المميزة</span>
                  </label>
                  {isSpecialNote && (
                    <input
                      type="text"
                      value={specialNoteText}
                      onChange={(e) => setSpecialNoteText(e.target.value)}
                      className="w-full p-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-300 text-xs"
                    />
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs shadow-lg shadow-blue-600/30 transition-transform active:scale-95"
                >
                  {editingProjectId ? 'حفظ التعديلات' : 'نشر المشروع في المعرض 🚀'}
                </button>
              </form>
            </div>

            {/* Right: Existing Projects List (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center justify-between">
                <span>قائمة المشاريع الحالية في المعرض ({projects.length})</span>
                <span className="text-xs text-slate-400">يمكنك تعديل أو حذف أي مشروع</span>
              </h3>

              <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 rounded-2xl bg-[#0e1017] border border-slate-800 hover:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-slate-800">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{proj.title}</h4>
                          {proj.isSpecialNote && (
                            <span className="text-[10px] bg-blue-950 text-blue-400 border border-blue-800 px-1.5 py-0.5 rounded">
                              ملاحظة مميزة
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-1">{proj.description}</p>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] pt-0.5">
                          <span className="text-blue-400 font-mono">{proj.category}</span>
                          {proj.link && proj.link !== '#' ? (
                            <a
                              href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-950/70 border border-emerald-800/50 text-emerald-300 hover:text-emerald-200 font-mono text-[10px] transition-colors"
                              title={proj.link}
                            >
                              <ExternalLink className="w-2.5 h-2.5" />
                              <span>رابط التطبيق ↗</span>
                            </a>
                          ) : (
                            <span className="text-slate-600 text-[10px]">بدون رابط تطبيق</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      <button
                        onClick={() => handleEditClick(proj)}
                        className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-400 border border-slate-800"
                        title="تعديل"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-2 rounded-xl bg-slate-900 hover:bg-red-950 text-red-400 border border-slate-800"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Client Inquiries Inbox */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">صندوق رسائل وطلبات العملاء</h3>
                <p className="text-xs text-slate-400">تواصل مباشر مع العملاء وإدارة عروض الأسعار</p>
              </div>
              <button
                onClick={fetchInquiries}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingInquiries ? 'animate-spin' : ''}`} />
                <span>تحديث الرسائل</span>
              </button>
            </div>

            {inquiries.length === 0 ? (
              <div className="text-center py-16 rounded-3xl bg-[#0e1017] border border-dashed border-slate-800 text-slate-400 space-y-2">
                <MessageSquare className="w-8 h-8 mx-auto text-slate-600" />
                <p>لا توجد طلبات جديدة حالياً. ستظهر هنا فور إرسالها من صفحة تواصل معنا.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-2xl bg-[#0e1017] border border-slate-800 space-y-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <h4 className="font-bold text-white text-sm">{inq.clientName}</h4>
                        <div className="text-xs text-blue-400 font-mono">{inq.contactInfo}</div>
                      </div>
                      
                      {/* Status Selector */}
                      <select
                        value={inq.status}
                        onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value as any)}
                        className={`text-[11px] font-bold px-2 py-1 rounded-lg border outline-none ${
                          inq.status === 'new'
                            ? 'bg-blue-950 text-blue-300 border-blue-800'
                            : inq.status === 'in_review'
                            ? 'bg-amber-950 text-amber-300 border-amber-800'
                            : inq.status === 'contacted'
                            ? 'bg-purple-950 text-purple-300 border-purple-800'
                            : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                        }`}
                      >
                        <option value="new">🆕 طلب جديد</option>
                        <option value="in_review">⏳ قيد المراجعة</option>
                        <option value="contacted">💬 تم التواصل</option>
                        <option value="completed">✅ مكتمل</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-xl bg-slate-900">
                        <span className="text-slate-500 block">الخدمة المطلوبة:</span>
                        <strong className="text-slate-200">{inq.serviceRequired}</strong>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-900">
                        <span className="text-slate-500 block">الميزانية المقترحة:</span>
                        <strong className="text-emerald-400 font-mono">{inq.projectBudget || 'غير محدد'}</strong>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                      {inq.details}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500 font-mono">
                      <span>{new Date(inq.createdAt).toLocaleDateString('ar-EG')}</span>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(`مرحباً ${inq.clientName}، معك سلسبيل بخصوص طلبك لخدمة (${inq.serviceRequired})`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold"
                      >
                        <span>مراسلة عبر واتساب</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
