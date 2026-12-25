import type { CoverTemplate, Edition, FontOption, IndexTemplate, InkPreset, PaperTint } from '@/types';

export const INK_PRESETS: InkPreset[] = [
  { id: 'oxford-brass', name: 'Oxford & Brass', nameAr: 'أكسفورد ونحاس', primary: '#10243e', accent: '#b08d3b', text: '#1a2433', muted: '#6f7b8a' },
  { id: 'obsidian-gold', name: 'Obsidian & Gold', nameAr: 'سبج وذهب', primary: '#1a1a1a', accent: '#c9a227', text: '#1f1f1f', muted: '#666666' },
  { id: 'heritage-emerald', name: 'Heritage Emerald', nameAr: 'زمرد تراثي', primary: '#163d34', accent: '#a8874a', text: '#1d2d2a', muted: '#5f6f6a' },
  { id: 'royal-burgundy', name: 'Royal Burgundy', nameAr: 'عنابي ملكي', primary: '#4a1f2e', accent: '#c19a5b', text: '#2a1a20', muted: '#6f5a62' },
  { id: 'deep-indigo', name: 'Deep Indigo', nameAr: 'نيلي عميق', primary: '#24345c', accent: '#b48a54', text: '#1d2538', muted: '#657086' },
  { id: 'slate-copper', name: 'Slate & Copper', nameAr: 'أردوازي ونحاس', primary: '#34424d', accent: '#b87456', text: '#253038', muted: '#6a7680' },
  { id: 'prussian-slate', name: 'Prussian Slate', nameAr: 'بروسي أردوازي', primary: '#1f3a5f', accent: '#9aa6b2', text: '#1d2b3a', muted: '#6d7a88' },
];

export const PAPER_TINTS: PaperTint[] = [
  { id: 'white', name: 'Pure White', nameAr: 'أبيض نقي', color: '#ffffff' },
  { id: 'ivory', name: 'Cotton Ivory', nameAr: 'عاجي قطني', color: '#fdfbf7' },
  { id: 'parchment', name: 'Warm Parchment', nameAr: 'رقّي دافئ', color: '#f6f0e3' },
  { id: 'alabaster', name: 'Soft Alabaster', nameAr: 'مرمري ناعم', color: '#f8f5ef' },
];

export const FONTS: FontOption[] = [
  { id: 'amiri', name: 'Amiri', nameAr: 'أميري', family: "'Amiri', serif", css: 'font-amiri' },
  { id: 'cairo', name: 'Cairo', nameAr: 'كايرو', family: "'Cairo', sans-serif", css: 'font-cairo' },
  { id: 'tajawal', name: 'Tajawal', nameAr: 'تجوال', family: "'Tajawal', sans-serif", css: 'font-tajawal' },
  { id: 'ibm', name: 'IBM Plex Sans Arabic', nameAr: 'IBM Plex', family: "'IBM Plex Sans Arabic', sans-serif", css: 'font-ibm' },
];

export const COVER_TEMPLATES: CoverTemplate[] = [
  { id: 'royal-heritage', name: 'Royal Heritage', nameAr: 'التراث الملكي', category: 'classic', description: 'A regal framed cover with classic academic balance.', descriptionAr: 'غلاف كلاسيكي بإطار ملكي وتوازن أكاديمي رصين.' },
  { id: 'luxury-spine', name: 'Luxury Spine & Seal', nameAr: 'العمود الفاخر والختم', category: 'classic', description: 'A refined spine accent with a seal-like focal point.', descriptionAr: 'شريط جانبي فاخر مع نقطة ختم مركزية أنيقة.' },
  { id: 'andalusi-manuscript', name: 'Andalusi Manuscript', nameAr: 'المخطوط الأندلسي', category: 'classic', description: 'Ornamental manuscript character with scholarly warmth.', descriptionAr: 'طابع مخطوط زخرفي بدفء علمي أصيل.' },
  { id: 'institutional-crest', name: 'Institutional Crest', nameAr: 'الختم المؤسسي', category: 'institutional', description: 'Formal crest-centered layout for official submissions.', descriptionAr: 'تنسيق رسمي يضع الشعار في الصدارة للاعتمادات.' },
  { id: 'monolith-split', name: 'Monolith Split', nameAr: 'الكتلة الحديثة', category: 'modern', description: 'Bold split composition with modern contrast.', descriptionAr: 'تكوين مقسوم جريء بتباين حديث وواضح.' },
  { id: 'faculty-dossier', name: 'Faculty Dossier', nameAr: 'ملف الكلية', category: 'institutional', description: 'Structured dossier look for faculty submissions.', descriptionAr: 'مظهر ملف مؤسسي منظم لمذكرات الكليات.' },
  { id: 'pure-minimalist', name: 'Pure Minimalist Press', nameAr: 'الحد الأدنى النقي', category: 'minimal', description: 'Quiet typography with generous whitespace.', descriptionAr: 'تايبوغرافيا هادئة ومساحات بيضاء واسعة.' },
  { id: 'editorial-monograph', name: 'Editorial Monograph', nameAr: 'المنوغراف التحريري', category: 'editorial', description: 'Editorial hierarchy inspired by academic monographs.', descriptionAr: 'هرمية تحريرية مستوحاة من المونوغراف الأكاديمي.' },
  { id: 'architectural-atelier', name: 'Architectural Atelier', nameAr: 'الأتيليه المعماري', category: 'geometric', description: 'Geometric lines and atelier-like precision.', descriptionAr: 'خطوط هندسية ودقة تشبه دفاتر الأتيليه.' },
  { id: 'scholarly-broadsheet', name: 'Scholarly Broadsheet', nameAr: 'الصحيفة العلمية', category: 'editorial', description: 'Broadsheet-inspired layout with strong headings.', descriptionAr: 'تنسيق مستلهم من الصحائف العلمية بعناوين قوية.' },
  { id: 'minimal-horizon', name: 'Minimal Horizon', nameAr: 'الأفق البسيط', category: 'minimal', description: 'A calm horizon line and restrained details.', descriptionAr: 'خط أفق هادئ وتفاصيل متزنة بحد أدنى.' },
];

export const INDEX_TEMPLATES: IndexTemplate[] = [
  { id: 'royal-centered', name: 'Royal Centered Folio', nameAr: 'فهرس ملكي متوسط', description: 'Centered classic folio with dignified headings.', descriptionAr: 'فهرس كلاسيكي متوسط بعناوين رصينة.' },
  { id: 'luxury-spine-index', name: 'Luxury Spine Index', nameAr: 'فهرس العمود الفاخر', description: 'A side accent that mirrors the luxury cover.', descriptionAr: 'لمسة جانبية تنسجم مع غلاف العمود الفاخر.' },
  { id: 'boxed-chapter-cards', name: 'Boxed Chapter Cards', nameAr: 'بطاقات فصول مؤطرة', description: 'Chapter blocks with clear boxed structure.', descriptionAr: 'كتل فصول واضحة بإطارات منظمة.' },
  { id: 'structured-ledger', name: 'Structured Ledger', nameAr: 'السجل المنظم', description: 'Ledger-like rows for easy scanning.', descriptionAr: 'صفوف شبيهة بالسجل لقراءة سريعة.' },
  { id: 'hierarchical-tree', name: 'Hierarchical Tree', nameAr: 'الشجرة الهرمية', description: 'Tree indentation that emphasizes hierarchy.', descriptionAr: 'إزاحة هرمية تُبرز مستويات العناوين.' },
  { id: 'chapter-bands', name: 'Chapter Bands', nameAr: 'أشرطة الفصول', description: 'Band-highlighted chapters with calm contrast.', descriptionAr: 'فصول مميزة بأشرطة هادئة وواضحة.' },
  { id: 'numbered-pillars', name: 'Numbered Pillars', nameAr: 'الأعمدة المرقمة', description: 'Strong numbering pillars for formal documents.', descriptionAr: 'أعمدة ترقيم قوية للمستندات الرسمية.' },
  { id: 'classic-dotted', name: 'Classic Heritage Dotted', nameAr: 'كلاسيكي منقط تراثي', description: 'Traditional dotted leaders with heritage feel.', descriptionAr: 'نقاط تقليدية بين العنوان والصفحة بطابع تراثي.' },
  { id: 'double-framed', name: 'Double Framed Broadsheet', nameAr: 'صحيفة بإطار مزدوج', description: 'Double frame with broadsheet authority.', descriptionAr: 'إطار مزدوج يمنح الفهرس هيبة صحيفية.' },
  { id: 'pure-minimal-index', name: 'Pure Minimal Editorial', nameAr: 'تحريري بسيط نقي', description: 'Minimal editorial spacing and light rules.', descriptionAr: 'مسافات تحريرية بسيطة وخطوط خفيفة.' },
];

export const EDITIONS: Edition[] = [
  { id: 'ed-royal', name: 'Royal Heritage', nameAr: 'إصدار التراث الملكي', coverTemplateId: 'royal-heritage', indexTemplateId: 'royal-centered', inkId: 'oxford-brass', paperId: 'ivory', fontId: 'amiri' },
  { id: 'ed-luxury', name: 'Luxury Spine', nameAr: 'إصدار العمود الفاخر', coverTemplateId: 'luxury-spine', indexTemplateId: 'luxury-spine-index', inkId: 'obsidian-gold', paperId: 'white', fontId: 'cairo' },
  { id: 'ed-andalusi', name: 'Andalusi Manuscript', nameAr: 'إصدار المخطوط الأندلسي', coverTemplateId: 'andalusi-manuscript', indexTemplateId: 'classic-dotted', inkId: 'heritage-emerald', paperId: 'parchment', fontId: 'amiri' },
  { id: 'ed-monolith', name: 'Monolith Split', nameAr: 'إصدار الكتلة الحديثة', coverTemplateId: 'monolith-split', indexTemplateId: 'numbered-pillars', inkId: 'deep-indigo', paperId: 'white', fontId: 'ibm' },
  { id: 'ed-editorial', name: 'Editorial Monograph', nameAr: 'إصدار المنوغراف التحريري', coverTemplateId: 'editorial-monograph', indexTemplateId: 'pure-minimal-index', inkId: 'prussian-slate', paperId: 'alabaster', fontId: 'tajawal' },
  { id: 'ed-atelier', name: 'Architectural Atelier', nameAr: 'إصدار الأتيليه المعماري', coverTemplateId: 'architectural-atelier', indexTemplateId: 'structured-ledger', inkId: 'slate-copper', paperId: 'ivory', fontId: 'cairo' },
];

export const COVER_CATEGORIES = [
  { id: 'all', name: 'All', nameAr: 'الكل' },
  { id: 'classic', name: 'Classic', nameAr: 'كلاسيكي' },
  { id: 'institutional', name: 'Institutional', nameAr: 'مؤسسي' },
  { id: 'modern', name: 'Modern', nameAr: 'حديث' },
  { id: 'editorial', name: 'Editorial', nameAr: 'تحريري' },
  { id: 'geometric', name: 'Geometric', nameAr: 'هندسي' },
  { id: 'minimal', name: 'Minimal', nameAr: 'بسيط' },
] as const;

export const DOC_TYPE_PRESETS = {
  ar: ['مذكرة ماستر', 'مشروع تخرج', 'أطروحة دكتوراه', 'بحث جامعي'],
  en: ['Master Thesis', 'Graduation Project', 'PhD Dissertation', 'Term Paper'],
};
