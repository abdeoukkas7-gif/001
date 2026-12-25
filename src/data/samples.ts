import type { CoverData, IndexItem } from '@/types';

export const makeId = () => Math.random().toString(36).slice(2, 10);

export const ALGIERS_COVER_SAMPLE: Partial<CoverData> = {
  direction: 'rtl',
  showRepublicHeader: true,
  republicTop: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  republicSecond: 'وزارة التعليم العالي والبحث العلمي',
  university: 'جامعة الجزائر 3 – إبراهيم سلطان شيبوط',
  faculty: 'كلية العلوم الاقتصادية والعلوم التجارية وعلوم التسيير',
  department: 'قسم علوم التسيير – تخصص إدارة أعمال',
  documentType: 'مذكرة ماستر',
  title: 'أثر التحول الرقمي على تحسين جودة الخدمات الإدارية في المؤسسات العمومية',
  subtitle: 'دراسة ميدانية على عينة من مؤسسات ولاية الجزائر',
  students: [
    { id: makeId(), name: 'بن يوسف أمينة' },
    { id: makeId(), name: 'كمال محمد رضا' },
  ],
  supervisorLabel: 'إشراف الأستاذ(ة)',
  supervisorName: 'د. سعاد بلقاسم',
  academicYear: '2025 / 2026',
};

export const ENGLISH_COVER_SAMPLE: Partial<CoverData> = {
  direction: 'ltr',
  showRepublicHeader: true,
  republicTop: "People's Democratic Republic of Algeria",
  republicSecond: 'Ministry of Higher Education and Scientific Research',
  university: 'University of Algiers 3 – Ibrahim Sultan Cheibout',
  faculty: 'Faculty of Economics, Commercial Sciences and Management Sciences',
  department: 'Department of Management Sciences – Business Administration',
  documentType: 'Master Thesis',
  title: 'The Impact of Digital Transformation on the Quality of Public Administrative Services',
  subtitle: 'A Field Study on a Sample of Institutions in Algiers',
  students: [
    { id: makeId(), name: 'Amina Benyoussef' },
    { id: makeId(), name: 'Mohamed Reda Kamel' },
  ],
  supervisorLabel: 'Supervised by',
  supervisorName: 'Dr. Souad Belkacem',
  academicYear: '2025 / 2026',
};

export const SAMPLE_INDEX_AR: IndexItem[] = [
  { id: makeId(), level: 1, prefix: '', title: 'شكر وتقدير', page: 'أ' },
  { id: makeId(), level: 1, prefix: '', title: 'إهداء', page: 'ب' },
  { id: makeId(), level: 1, prefix: '', title: 'ملخص', page: 'ج' },
  { id: makeId(), level: 1, prefix: '', title: 'قائمة المحتويات', page: 'د' },
  { id: makeId(), level: 1, prefix: '', title: 'قائمة الجداول والأشكال', page: 'هـ' },
  { id: makeId(), level: 1, prefix: '', title: 'مقدمة عامة', page: '1' },
  { id: makeId(), level: 1, prefix: 'الفصل الأول', title: 'الإطار النظري للتحول الرقمي', page: '7' },
  { id: makeId(), level: 2, prefix: '1-1', title: 'مفهوم التحول الرقمي وأبعاده', page: '9' },
  { id: makeId(), level: 3, prefix: '1-1-1', title: 'تعريف التحول الرقمي', page: '9' },
  { id: makeId(), level: 3, prefix: '1-1-2', title: 'أهداف ومتطلبات التحول الرقمي', page: '14' },
  { id: makeId(), level: 2, prefix: '1-2', title: 'جودة الخدمات الإدارية', page: '22' },
  { id: makeId(), level: 3, prefix: '1-2-1', title: 'مفهوم جودة الخدمة', page: '22' },
  { id: makeId(), level: 3, prefix: '1-2-2', title: 'أبعاد قياس جودة الخدمة', page: '28' },
  { id: makeId(), level: 1, prefix: 'الفصل الثاني', title: 'الدراسة الميدانية', page: '41' },
  { id: makeId(), level: 2, prefix: '2-1', title: 'منهجية الدراسة وأدواتها', page: '43' },
  { id: makeId(), level: 2, prefix: '2-2', title: 'عرض النتائج وتحليلها', page: '55' },
  { id: makeId(), level: 3, prefix: '2-2-1', title: 'تحليل خصائص العينة', page: '55' },
  { id: makeId(), level: 3, prefix: '2-2-2', title: 'اختبار الفرضيات', page: '63' },
  { id: makeId(), level: 1, prefix: '', title: 'خاتمة عامة', page: '78' },
  { id: makeId(), level: 1, prefix: '', title: 'قائمة المصادر والمراجع', page: '82' },
  { id: makeId(), level: 1, prefix: '', title: 'الملاحق', page: '88' },
];

export const SAMPLE_INDEX_EN: IndexItem[] = [
  { id: makeId(), level: 1, prefix: '', title: 'Acknowledgments', page: 'i' },
  { id: makeId(), level: 1, prefix: '', title: 'Abstract', page: 'ii' },
  { id: makeId(), level: 1, prefix: '', title: 'List of Tables & Figures', page: 'iv' },
  { id: makeId(), level: 1, prefix: '', title: 'General Introduction', page: '1' },
  { id: makeId(), level: 1, prefix: 'Chapter 1', title: 'Theoretical Framework of Digital Transformation', page: '7' },
  { id: makeId(), level: 2, prefix: '1.1', title: 'Concept and Dimensions of Digital Transformation', page: '9' },
  { id: makeId(), level: 3, prefix: '1.1.1', title: 'Defining Digital Transformation', page: '9' },
  { id: makeId(), level: 3, prefix: '1.1.2', title: 'Goals and Requirements', page: '14' },
  { id: makeId(), level: 2, prefix: '1.2', title: 'Quality of Administrative Services', page: '22' },
  { id: makeId(), level: 1, prefix: 'Chapter 2', title: 'Field Study', page: '41' },
  { id: makeId(), level: 2, prefix: '2.1', title: 'Methodology and Tools', page: '43' },
  { id: makeId(), level: 2, prefix: '2.2', title: 'Results and Analysis', page: '55' },
  { id: makeId(), level: 1, prefix: '', title: 'General Conclusion', page: '78' },
  { id: makeId(), level: 1, prefix: '', title: 'References', page: '82' },
  { id: makeId(), level: 1, prefix: '', title: 'Appendices', page: '88' },
];
