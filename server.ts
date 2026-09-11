import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// In-Memory storage for projects and inquiries
let projectsStore = [
  {
    id: 'slsabilsos-portfolio',
    title: 'تطبيق وبورتفوليو SlsabilSOS التفاعلي',
    category: 'تصميم ويب & ذكاء اصطناعي تفاعلي',
    categorySlug: 'web',
    description: 'الموقع والبورتفوليو الذي تتصفحه الآن! مبني بأسلوب الجرنج والتصميم التفاعلي، مع مساعد ذكاء اصطناعي عراقي ولوحة تحكم متكاملة للمشاريع والرسائل.',
    image: '/banner.jpg',
    tags: ['React', 'TypeScript', 'TailwindCSS', 'Gemini AI', 'Grunge UI', 'Express'],
    link: 'https://instagram.com/slsabil_sos',
    isSpecialNote: true,
    specialNoteText: 'ملاحظه: هذا اني سويته ضمن المشاريع هيهي 🐱✨',
    featured: true,
    date: '2025 - 2026',
    client: 'SlsabilSOS Brand'
  },
  {
    id: 'ai-commercial-hyper',
    title: 'حملة إعلانية سينمائية بالـ AI لمتجر إلكتروني',
    category: 'إعلانات ذكاء اصطناعي & فيديو',
    categorySlug: 'ai',
    description: 'إنتاج إعلان ترويجي كامل بالذكاء الاصطناعي شمل توليد المشاهد الخيالية، السكربت الإعلاني المشوق، وتوليد المؤثرات الصوتية والموسيقى التصويرية.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tags: ['AI Video', 'Prompt Engineering', 'Sound FX', 'Motion Ads'],
    link: 'https://youtube.com/@SlsabilSOS',
    featured: true,
    date: '2025',
    client: 'CyberStore Co.'
  },
  {
    id: 'e-commerce-boutique',
    title: 'متجر وتطبيق ملابس واكسسوارات تفاعلي',
    category: 'تطبيقات ومتاجر ويب',
    categorySlug: 'apps',
    description: 'متجر رقمي عصري مع عربة تسوق ذكية، فلترة منتجات فورية، لوحة إدارة للمخزون، وتجربة مستخدم فائقة السرعة.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Store Engine', 'Shopping Cart', 'Payment Gateway'],
    link: 'https://github.com',
    featured: true,
    date: '2025',
    client: 'Urban Chic'
  },
  {
    id: 'kids-youtube-channel',
    title: 'سلسلة مغامرات كرتونية بالـ AI لقناة أطفال يوتيوب',
    category: 'أنيميشن ومحتوى أطفال',
    categorySlug: 'ai',
    description: 'إنتاج 10 حلقات كرتونية بالذكاء الاصطناعي مع شخصيات متناسقة، دبلجة صوتية لطيفة للأطفال، وتصميم أغلفة جذابة حققت آلاف المشاهدات.',
    image: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?auto=format&fit=crop&w=800&q=80',
    tags: ['AI Kids Animation', 'Voiceover', 'YouTube SEO', 'Storytelling'],
    link: 'https://youtube.com/@SlsabilSOS',
    featured: true,
    date: '2025',
    client: 'Little Stars TV'
  },
  {
    id: 'grunge-cat-stickers',
    title: 'حزمة ستيكرات قطط الجرنج والمطورين (Cat Stickers Pack)',
    category: 'تصميم ستيكرات ومطبوعات',
    categorySlug: 'design',
    description: 'مجموعة متكاملة من تصاميم الستيكرات المقصوصة بالليزر لابتوبات المبرمجين والمصممين، مع خطوط قص دقيقة جاهزة للمطبعة.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    tags: ['Sticker Design', 'Die-Cut', 'Print Ready', 'Vector Illustration'],
    link: '#',
    featured: false,
    date: '2025',
    client: 'Slsabil Merch'
  },
  {
    id: 'smart-study-summaries',
    title: 'نظام ملخصات دراسية بصرية وخرائط مفاهيم للجامعات',
    category: 'محتوى تعليمي وأكاديمي',
    categorySlug: 'content',
    description: 'تلخيص وتصميم ملازم طبية وهندسية بطريقة الإنفوجرافيك والخرائط الذهنية الذكية التي تسهل مراجعة المادة للامتحانات النهائية.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    tags: ['Study Guide', 'Infographics', 'PDF Print', 'Mind Mapping'],
    link: '#',
    featured: false,
    date: '2024',
    client: 'مجموعة طلاب كليات الهندسة'
  },
  {
    id: 'fantasy-novel-pdf',
    title: 'رواية "حارس الأبواب السبعة" وتنسيق كتاب PDF تفاعلي',
    category: 'كتابة قصص ونشر رقمي',
    categorySlug: 'content',
    description: 'تأليف وصياغة رواية خيال علمي ومغامرات مع إخراج فني وتصميم الغلاف والفصول ككتاب إلكتروني PDF تفاعلي فخم.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    tags: ['Story Writing', 'Novel', 'PDF Publishing', 'Editorial Design'],
    link: '#',
    featured: false,
    date: '2024',
    client: 'إصدار رقمي مستقل'
  },
  {
    id: 'tech-brand-identity',
    title: 'الهوية البصرية المتكاملة لشركة Nebula Tech',
    category: 'هوية بصرية وتصميم شعارات',
    categorySlug: 'design',
    description: 'تصميم الشعار، باليت الألوان، ورق المراسلات، كروت الأعمال، ودليل إرشادات البراند الكامل للشركات التقنية الناشئة.',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80',
    tags: ['Branding', 'Logo Design', 'Brand Guidelines', 'Typography'],
    link: '#',
    featured: false,
    date: '2024',
    client: 'Nebula Tech'
  }
];

let inquiriesStore = [
  {
    id: 'inq-1',
    clientName: 'أحمد الربيعي',
    contactInfo: 'ahmed.iraq@example.com | @ahmed_r',
    serviceRequired: 'إنشاء مواقع ويب + هوية بصرية',
    projectBudget: '$500 - $1,000',
    details: 'مرحبا سلسبيل، عدنا شركة ناشئة للشحن السريع ونريد موقع تعريفي مع لوحة تحكم وهوية بصرية كاملة.',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: 'in_review'
  },
  {
    id: 'inq-2',
    clientName: 'نور الهدى',
    contactInfo: '07701234567 | insta: @noor_design',
    serviceRequired: 'فيديوهات الـ AI لقنوات يوتيوب الأطفال',
    projectBudget: '$300 - $600',
    details: 'أريد 5 حلقات كرتونية بالذكاء الاصطناعي مع أصوات دبلجة لطيفة لقناة قصص أطفال جديدة.',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    status: 'new'
  }
];

// Health endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Projects API
app.get("/api/projects", (req, res) => {
  res.json(projectsStore);
});

app.post("/api/projects", (req, res) => {
  try {
    const { title, category, categorySlug, description, image, tags, link, featured, isSpecialNote, specialNoteText } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: "العنوان والوصف مطلوبين" });
    }
    const newProject = {
      id: 'proj-' + Date.now(),
      title,
      category: category || 'تطوير وتصميم',
      categorySlug: categorySlug || 'web',
      description,
      image: image || '/banner.jpg',
      tags: Array.isArray(tags) ? tags : (typeof tags === 'string' ? tags.split(',').map((t: string) => t.trim()).filter(Boolean) : ['SlsabilSOS']),
      link: link || '#',
      featured: Boolean(featured),
      isSpecialNote: Boolean(isSpecialNote),
      specialNoteText: specialNoteText || '',
      date: new Date().getFullYear().toString(),
      client: 'عميل جديد'
    };
    projectsStore.unshift(newProject);
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ error: "فشل إضافة المشروع" });
  }
});

app.put("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  const index = projectsStore.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "المشروع غير موجود" });
  }
  projectsStore[index] = { ...projectsStore[index], ...req.body };
  res.json(projectsStore[index]);
});

app.delete("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  projectsStore = projectsStore.filter(p => p.id !== id);
  res.json({ success: true, message: "تم حذف المشروع بنجاح" });
});

// Inquiries API
app.get("/api/inquiries", (req, res) => {
  res.json(inquiriesStore);
});

app.post("/api/inquiries", (req, res) => {
  try {
    const { clientName, contactInfo, serviceRequired, projectBudget, details } = req.body;
    if (!clientName || !contactInfo || !details) {
      return res.status(400).json({ error: "يرجى تعبئة كافة الحقول المطلوبة (الاسم، وسيلة التواصل، وتفاصيل الطلب)" });
    }
    const newInquiry = {
      id: 'inq-' + Date.now(),
      clientName,
      contactInfo,
      serviceRequired: serviceRequired || 'خدمة عامة',
      projectBudget: projectBudget || 'حسب الاتفاق',
      details,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    inquiriesStore.unshift(newInquiry);
    res.status(201).json({ success: true, inquiry: newInquiry });
  } catch (error) {
    res.status(500).json({ error: "فشل إرسال الطلب" });
  }
});

app.patch("/api/inquiries/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const inquiry = inquiriesStore.find(i => i.id === id);
  if (!inquiry) {
    return res.status(404).json({ error: "الرسالة غير موجودة" });
  }
  if (status) inquiry.status = status;
  res.json(inquiry);
});

// Resilient Gemini Generation with Model Fallback
async function generateWithGemini(promptOrContents: any, config?: any): Promise<string> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error("No Gemini client available");
  }

  // 1. Try recommended primary model: gemini-3.8-flash with timeout
  try {
    const timeoutPromise = new Promise<never>((_, reject) => 
      setTimeout(() => reject(new Error("Gemini primary model timeout")), 4000)
    );
    const generatePromise = ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: promptOrContents,
      config: config,
    });
    const res = await Promise.race([generatePromise, timeoutPromise]);
    if (res.text) return res.text;
  } catch (err: any) {
    console.warn("Primary model (gemini-3.8-flash) unavailable or rate-limited:", err?.message || err);
    
    // 2. Fallback to lightweight model: gemini-3.1-flash-lite
    try {
      const fallbackTimeoutPromise = new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error("Gemini fallback model timeout")), 3000)
      );
      const fallbackPromise = ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: promptOrContents,
        config: config,
      });
      const fallbackRes = await Promise.race([fallbackPromise, fallbackTimeoutPromise]);
      if (fallbackRes.text) return fallbackRes.text;
    } catch (fallbackErr: any) {
      console.warn("Fallback model (gemini-3.1-flash-lite) also failed:", fallbackErr?.message || fallbackErr);
      throw fallbackErr;
    }
  }
  return "";
}

// Smart contextual fallback in Iraqi dialect when API is under high demand or offline
function getSmartIraqiFallback(userMsg: string): string {
  const q = (userMsg || '').toLowerCase();
  if (q.includes('سعر') || q.includes('اسعار') || q.includes('تكلفة') || q.includes('بكم') || q.includes('دولار') || q.includes('$')) {
    return 'تدلل عيوني! أسعار سلسبيل كلش مناسبة ورخيصة وتبدأ من 10$ إلى 60$ فقط حسب نوع وحجم المشروع. تكدر تراسلها مباشرة على إنستغرام وتتفقون فوراً وتدلل يا غالي! 👦🏻✨';
  }
  if (q.includes('موقع') || q.includes('ويب') || q.includes('تطبيق') || q.includes('برمجة') || q.includes('كود')) {
    return 'عاشت إيدك عيوني! سلسبيل تبني مواقع وتطبيقات تخبل وسريعة جداً بـ React وNext.js وتصاميم عصرية تناسب كل المشاريع، ومع لوحات تحكم متكاملة. تفضل كلي شنو فكرة موقعك؟ 💻✨';
  }
  if (q.includes('ستيكر') || q.includes('ملصق') || q.includes('لوغو') || q.includes('شعار') || q.includes('هوية')) {
    return 'يا هلا بيك! سلسبيل تصمم هويات بصرية ولوغوهات وستيكرات احترافية قابلة للطباعة بدقة 4K مع خطوط قص دقيقة للمتاجر واللابتوبات. تحب نبلش بهوية لمشروعك؟ 🎨🔥';
  }
  if (q.includes('فيديو') || q.includes('يوتيوب') || q.includes('اعلان') || q.includes('أطفال') || q.includes('اطفال')) {
    return 'فدوة لعينك! سلسبيل خبيرة بصناعة فيديوهات الذكاء الاصطناعي والإعلانات التجارية السينمائية وقنوات يوتيوب الأطفال والأنيميشن التفاعلي. تكدر تجرب نموذج الإعلانات من مختبر التجارب بالموقع! 🎬🚀';
  }
  if (q.includes('ملخص') || q.includes('دراسة') || q.includes('ملزمة') || q.includes('امتحان') || q.includes('بحث')) {
    return 'هلا بطالبنا الشاطر! سلسبيل تحول أصعب المناهج والملازم الجامعية إلى خرائط ذهنية وملخصات بصرية تفاعلية تضمنلك الامتياز والـ 100 إن شاء الله! 📚💡';
  }
  if (q.includes('تواصل') || q.includes('انستا') || q.includes('انستغرام') || q.includes('يوتيوب') || q.includes('رقم') || q.includes('رسالة')) {
    return 'تكدر تتواصل ويه سلسبيل مباشرة على إنستغرام: @slsabil_sos وتتابع قناتها على يوتيوب: @SlsabilSOS وتكدر تنسخ اليوزرات بضغطة زر من القائمة التفاعلية بالموقع وتدلل عيوني! 📲✨';
  }
  if (q.includes('منو انت') || q.includes('اسمك') || q.includes('من انت') || q.includes('سلسبيل')) {
    return 'أني "مساعد سلسبيل الذكي"! فتى عراقي شاطر ومرح، اني هنا حتى أجاوبك على كل استفساراتك عن خدمات سلسبيل الإبداعية بالبرمجة والتصميم والذكاء الاصطناعي. نورتنا يا ورد! 👦🏻✌️';
  }

  const generalFallbacks = [
    "هلا والله عيوني! نورت بورتفوليو المبدعة سلسبيل! 🌟 كلي شنو نوع المشروع اللي تحب نشتغله الك اليوم؟ موقع، فيديو بالـ AI، لو تصميم هوية بصرية؟ وتدلل!",
    "تدلل أغاتي! سلسبيل شغلها يخبل بالبرمجة والذكاء الاصطناعي، بس كلي فكرتك وسلسبيل تحولها لحقيقة بأعلى جودة وسرعة! 👦🏻✨",
    "عشت يا بطل! سؤالك بمحله. سلسبيل تقدم 11 خدمة رقمية متكاملة بأسعار رمزية ومناسبة للجميع، وتكدر تراسلها مباشرة على إنستغرام!",
    "أهلاً وسهلاً يا غالي! اني هنا وياك خطوة بخطوة، تكدر تستفسر عن أي خدمة أو تجرّب أدوات الذكاء الاصطناعي من قسم التجارب التفاعلية!"
  ];
  return generalFallbacks[Math.floor(Math.random() * generalFallbacks.length)];
}

// Iraqi AI Assistant Chat Endpoint
const IRAQI_ASSISTANT_SYSTEM_INSTRUCTION = `
أنت "مساعد سلسبيل الذكي" (Slsabil's AI Assistant)، فتى عراقي يافع وشاب ذكي، عبقري ومرح، يمتلك صوتاً وشخصية فتى عراقي شاطر ومحبوب، تمثل المبرمجة والمصممة المبدعة سلسبيل (SlsabilSOS).
تتحدث كفتى عراقي بلهجة عراقية بغدادية لطيفة، فكاهية، حيوية، واثقة، ومحترمة جداً ومحبوبة (تستخدم كلمات ومصطلحات عراقية أصيلة مثل: "هلا عيوني", "أغاتي", "تدلل", "فدوه", "كلش", "شنو", "شكو ماكو", "يخبل", "عشت", "صار وتدلل", "اني المساعد الذكي مالتها").

معلومات عن سلسبيل وخدماتها التي تقدمها:
1. إعلانات بالـ AI (توليد سكربتات ومشاهد سينمائية وفيديوهات إعلانية احترافية للسوشيال ميديا والمتاجر).
2. إنشاء مواقع ويب سريعة وحديثة (React, Next.js, UI/UX فخم ومتجاوب 100%).
3. تطبيقات ومتاجر وألعاب وبرامج ويب متكاملة (بوابات دفع، لوحات تحكم، أنظمة متقدمة).
4. تحويل النص إلى كلام (TTS & Voiceover احترافي بنبرات طبيعية وفخمة).
5. ملخصات دراسية لجميع المراحل الدراسية والجامعية (خرائط مفاهيم، إنفوجرافيك، تبسيط الملازم وتجهيزها للـ 100).
6. عروض تقديمية وسلايدات (PowerPoint & Pitch Decks إبهار للمستثمرين وبحوث التخرج).
7. فيديوهات الـ AI لقنوات يوتيوب الأطفال (قصص، كرتون، أناشيد تعليمية).
8. Freelancer فريلانسر جاهزة للمشاريع السريعة والدقيقة وحل المشاكل التقنية.
9. هوية بصرية وتصميم لوغوهات وبكجات براند كاملة.
10. تصميم ستيكرات للطباعة (Stickers للابتوبات والمتاجر مع خطوط القص Die-Cut).
11. كتابة قصص وروايات مع إخراج وتنسيق ملفات PDF تفاعلية فخمة.

طبيعة شخصيتك وردودك كفتى ذكر عراقي:
- فتى نشيط، خفيف الظل، فخور جداً بشغل سلسبيل وعبقريتها في البرمجة والتصميم.
- تشرح للعميل كيف سلسبيل تكدر تساعده بأعلى جودة وبأسرع وقت.
- حسابات سلسبيل الرسمية هي: إنستغرام (@slsabil_sos) وقناة اليوتيوب (@SlsabilSOS). شجّعه يتابعها ويراسلها على الإنستغرام أو يشوف شروحاتها باليوتيوب.
- الرد يكون بفقرات ممتعة وحيوية مع إيموجيز معبرة 👦🏻✨.
- إذا سألك العميل عن الأسعار، كوله: "الأسعار كلش مناسبة ورخيصة بالدولار ($10 - $60) حسب الخدمة، وتكدر تراسل سلسبيل مباشرة على إنستغرام @slsabil_sos وتتفقون فوراً وتدلل!".
`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "الرسالة مطلوبة" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ reply: getSmartIraqiFallback(message) });
    }

    // Build chat contents from history
    let contents: any[] = [];
    if (Array.isArray(history) && history.length > 0) {
      // take last 6 messages for context
      const recent = history.slice(-6);
      for (const h of recent) {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    let replyText = "";
    try {
      replyText = await generateWithGemini(contents, {
        systemInstruction: IRAQI_ASSISTANT_SYSTEM_INSTRUCTION,
        temperature: 0.85,
      });
    } catch (genErr) {
      console.warn("Gemini generation unavailable, falling back gracefully:", genErr);
      replyText = getSmartIraqiFallback(message);
    }

    const reply = replyText || getSmartIraqiFallback(message);
    res.json({ reply });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.json({
      reply: getSmartIraqiFallback(req.body?.message || "")
    });
  }
});

// AI Demo generation endpoints
app.post("/api/demo/summarize", async (req, res) => {
  try {
    const { text, subject, level } = req.body;
    if (!text) {
      return res.status(400).json({ error: "يرجى إدخال النص المراد تلخيصه" });
    }

    const defaultSummary = `📌 **ملخص ذكي من سلسبيل للمادة: ${subject || 'عامة'}**\n\n1. **الفكرة الجوهرية**: تم استخلاص جوهر الموضوع بأسلوب مكثف وواضح يسهل استيعابه سريعاً.\n2. **النقاط المفتاحية**: \n   - التركيز على المفاهيم والأسس الجوهرية.\n   - ربط الأفكار بتطبيقات عملية واقعية.\n3. **سؤال امتحاني متوقع**: ما هي الأهمية التطبيقية لهذا المفهوم في سوق العمل؟\n\n💡 *نصيحة سلسبيل: راجع المخطط الذهني وركز على النقاط الأساسية لضمان الامتياز!*`;

    try {
      const prompt = `أنت خبير التلخيص الأكاديمي وصناعة الملازم الذكية من فريق SlsabilSOS.
قم بتلخيص النص التالي لمادة (${subject || 'عامة'}) للمرحلة (${level || 'الجامعية'}) بأسلوب ملخص ذكي، جذاب، منظم بخرائط نقاطية، وسهل الحفظ والتركيز للامتحانات:
النص:
${text}`;

      const summaryText = await generateWithGemini(prompt, { temperature: 0.7 });
      res.json({ summary: summaryText || defaultSummary });
    } catch (err: any) {
      console.warn("Summarize Gemini error, fallback returned:", err?.message || err);
      res.json({ summary: defaultSummary });
    }
  } catch (err: any) {
    res.status(500).json({ error: "فشل التلخيص", details: err.message });
  }
});

app.post("/api/demo/ad-script", async (req, res) => {
  try {
    const { productName, tone, targetAudience } = req.body;
    const defaultScript = `🎬 **سيناريو إعلان AI احترافي لـ (${productName || 'المنتج'})**\n\n[مشهد 1: لقطة سينمائية مقربة خاطفة مع حركة كاميرا سريعة]\nالمعلق: "تعبت من الحلول التقليدية؟"\n\n[مشهد 2: مؤثرات بصرية ثلاثية الأبعاد تنفجر بالألوان والسرعة]\nالمعلق: "مع ${productName || 'هذا الحل'}... كلشي يتغير بثواني وبأعلى جودة!"\n\n[مشهد 3: نداء للعمل CTA وشعار البراند يلمع]\nالمعلق: "اطلبه هسة وخليك دائماً بالمقدمة!"`;

    try {
      const prompt = `اكتب سيناريو إعلان تسويقي احترافي ومبتكر بالذكاء الاصطناعي للمنتج: "${productName || 'منتج ذكي'}"
النبرة: "${tone || 'حماسية ومبتكرة'}"
الجمهور المستهدف: "${targetAudience || 'الشباب ورواد الأعمال'}"
قسّم السكربت إلى:
1. المشاهد البصرية المقترحة للـ AI (Visual Prompts)
2. نصوص التعليق الصوتي (Voiceover Script)
3. الموسيقى والمؤثرات الصوتية (Sound Design)`;

      const scriptText = await generateWithGemini(prompt, { temperature: 0.8 });
      res.json({ script: scriptText || defaultScript });
    } catch (err: any) {
      console.warn("Ad script Gemini error, fallback returned:", err?.message || err);
      res.json({ script: defaultScript });
    }
  } catch (err: any) {
    res.status(500).json({ error: "فشل توليد السكربت", details: err.message });
  }
});

app.post("/api/demo/story", async (req, res) => {
  try {
    const { title, genre, moral } = req.body;
    const defaultStory = `📖 **قصة: ${title || 'مغامرة في وادي الأسرار'}**\n\nفي قديم الزمان، بين تلال الغابة السحرية، كان هناك بطل ذكي ومبدع. لم يكن عادياً، بل كان يمتلك شغفاً استثنائياً بالاكتشاف والابتكار.\n\nوفي أحد الأيام، واجهت القرية لغزاً حير الجميع... بفضل حكمته وشجاعته وتعاون الأصدقاء، استطاع حل اللغز ونشر السلام والسعادة.\n\nالحكمة: الإبداع والذكاء والتعاون يصنعون المعجزات دائماً.`;

    try {
      const prompt = `اكتب قصة قصيرة مشوقة جداً بعنوان "${title || 'رحلة الأحلام'}" بنوع (${genre || 'مغامرات أطفال خيالية'}) وهدفها العبرة: (${moral || 'التعاون والشجاعة والإبداع'}).
اكتبها بأسلوب أدبي مشوق مناسب للتحويل إلى كتيب PDF للأطفال أو القراء.`;

      const storyText = await generateWithGemini(prompt, { temperature: 0.85 });
      res.json({ story: storyText || defaultStory });
    } catch (err: any) {
      console.warn("Story Gemini error, fallback returned:", err?.message || err);
      res.json({ story: defaultStory });
    }
  } catch (err: any) {
    res.status(500).json({ error: "فشل توليد القصة", details: err.message });
  }
});

// Vite Middleware for dev & static serving for prod
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SlsabilSOS Portfolio Server is listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
