/**
 * QALAM — site configuration.
 *
 * Nothing here is invented: contact channels are empty until the studio
 * provides real ones. The contact form adapts honestly to that state.
 *
 * Set them in a local `.env` file (see `.env.example`):
 *   VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx
 *   VITE_CONTACT_EMAIL=hello@example.com
 */
const env = import.meta.env || {};

export const site = {
  nameAr: "قَلَم",
  nameLat: "QALAM",
  tagline: "استوديو الكتابة والتصميم الأكاديمي",
  contactEmail: String(env.VITE_CONTACT_ENDPOINT_EMAIL ?? env.VITE_CONTACT_EMAIL ?? "").trim(),
  contactEndpoint: String(env.VITE_CONTACT_ENDPOINT ?? "").trim(),
};

/** Service catalogue, shared by the services grid and the request form. */
export const services = [
  {
    id: "academic",
    index: "01",
    title: "الكتابة الأكاديمية",
    titleLat: "Academic Writing",
    summary:
      "إعداد وصياغة المحتوى الأكاديمي والبحوث وفق متطلبات العميل، مع الحفاظ على الدقة والوضوح.",
    points: ["بناء الحجة والهيكل", "صياغة وتحرير لغوي", "توثيق المراجع وتنسيقها"],
    art: "academic",
  },
  {
    id: "documents",
    index: "02",
    title: "المستندات والتنسيق",
    titleLat: "Documents & Formatting",
    summary:
      "تنسيق ملفات Word وPDF، تنظيم الصفحات، الجداول، العناوين، والفهارس.",
    points: ["أنماط عناوين موحّدة", "فهارس وجداول تلقائية", "هوامش وشبكة صفحات منظمة"],
    art: "documents",
  },
  {
    id: "presentations",
    index: "03",
    title: "تصميم العروض التقديمية",
    titleLat: "Presentations Design",
    summary:
      "تصميم عروض PowerPoint احترافية، منظمة وجذابة بصرياً.",
    points: ["سرد بصري متسلسل", "نظام شرائح متسق", "مخططات ورسوم واضحة"],
    art: "presentations",
  },
];

export const processSteps = [
  {
    no: "01",
    title: "الفكرة والمتطلبات",
    text: "نبدأ بجلسة قصيرة نفهم فيها الموضوع، الجمهور، المتطلبات، والمراجع. نحدّد ما يحتاجه العمل فعلاً قبل أن نكتب أي سطر.",
  },
  {
    no: "02",
    title: "التخطيط",
    text: "نبني هيكل العمل ونرتّب أفكاره، ثم نتفق على النطاق والخطوات والمواعيد. خطة واضحة تمنع المفاجآت لاحقاً.",
  },
  {
    no: "03",
    title: "التنفيذ والتصميم",
    text: "نكتب وننسّق ونصمّم وفق الخطة، مع قرارات بصرية تخدم المحتوى لا تزاحمه. كل تفصيلة لها سبب.",
  },
  {
    no: "04",
    title: "المراجعة",
    text: "قراءة تحريرية كاملة، تدقيق في التفاصيل، وتعديلات ضمن النطاق المتفق عليه. لا نسلّم شيئاً لم نقرأه بعين القارئ.",
  },
  {
    no: "05",
    title: "التسليم",
    text: "ملفات نهائية منظمة بصيغ قابلة للاستخدام، مع نسخة PDF للمراجعة، وملاحظات مختصرة عن البنية والمصادر.",
  },
];

export const projects = [
  {
    id: "research",
    title: "بنية بحث أكاديمي",
    kicker: "Academic writing",
    serviceId: "academic",
    service: "الكتابة الأكاديمية",
    summary:
      "نموذج استرشادي لبحث أكاديمي: غلاف هادئ، صفحة عنوان، هيكل فصول واضح، وصياغة تحريرية مضبوطة.",
    details: [
      "تسلسل الفصول من المقدمة إلى الخاتمة دون فراغات سردية.",
      "نظام اقتباس موحّد وقائمة مراجع مرتبة ألفبائياً.",
      "هوامش متسقة وشبكة نصية مريحة للقراءة الطويلة.",
    ],
    note: "نموذج توضيحي أُعد داخل الاستوديو لعرض أسلوب العمل، وليس مشروعاً عميلاً.",
    art: "report",
  },
  {
    id: "document",
    title: "مستند منظم",
    kicker: "Documents & formatting",
    serviceId: "documents",
    service: "المستندات والتنسيق",
    summary:
      "نموذج استرشادي لتنسيق مستند: فهرس تلقائي، عناوين هرمية، جداول واضحة، وتذييلات موحّدة.",
    details: [
      "أنماط عناوين متسقة تبني فهرساً تلقائياً قابلاً للتحديث.",
      "جداول بأعمدة محاذاة، هوامش داخلية، وأرقام واضحة.",
      "صفحات مراجعة وملاحق منفصلة عن متن المستند.",
    ],
    note: "نموذج توضيحي أُعد داخل الاستوديو لعرض أسلوب العمل، وليس مشروعاً عميلاً.",
    art: "document",
  },
  {
    id: "deck",
    title: "عرض تقديمي",
    kicker: "Presentation design",
    serviceId: "presentations",
    service: "تصميم العروض التقديمية",
    summary:
      "نموذج استرشادي لعرض من 16:9: سرد بصري متسلسل، شرائح هادئة، ومخططات تُقرأ من النظرة الأولى.",
    details: [
      "شريحة عنوان، شريحة فكرة، وشريحة بيانات بتراتبية بصرية.",
      "شبكة ثابتة وهوامش محفوظة في كل الشرائح.",
      "ألوان Paper & Ink تعمل جيداً على الشاشة والطبع.",
    ],
    note: "نموذج توضيحي أُعد داخل الاستوديو لعرض أسلوب العمل، وليس مشروعاً عميلاً.",
    art: "deck",
  },
];

export const principles = [
  {
    no: "01",
    title: "الدقة في التفاصيل",
    text: "مراجعة سطراً بسطر: اللغة، الأرقام، المحاذاة، والمسافات. التفاصيل الصغيرة هي ما يجعل العمل يبدو مكتملاً.",
  },
  {
    no: "02",
    title: "التنظيم والوضوح",
    text: "بنية تُفهَم قبل أن تُقرأ. عناوين هرمية، تسلسل منطقي، ومساحة بيضاء تعطي الفكرة حقها.",
  },
  {
    no: "03",
    title: "الاهتمام بجودة الإخراج",
    text: "الملف النهائي جزء من العمل. نسلّم مستندات مرتبة، خطوطاً مضبوطة، وتصديراً يفتح كما يجب.",
  },
  {
    no: "04",
    title: "الالتزام بالمتطلبات",
    text: "نعمل ضمن النطاق والمواعيد المتفق عليها، ونوضّح أي تعديل يخرج عنها قبل تنفيذه.",
  },
  {
    no: "05",
    title: "سهولة التواصل",
    text: "قناة واحدة واضحة، تحديثات موجزة، وردود مباشرة. لا نترك العميل يسأل عن الحالة.",
  },
];
