export type Lang = 'ar' | 'en';
export type DocDirection = 'rtl' | 'ltr';

export type TabId = 'home' | 'covers' | 'index' | 'guide';
export type CoverInspectorTab = 'templates' | 'details' | 'crest' | 'press';
export type IndexInspectorTab = 'templates' | 'headings' | 'press';
export type MobilePane = 'editor' | 'preview';

export type FrameStyle = 'none' | 'hairline' | 'double' | 'topBottom' | 'corners' | 'dashed';
export type LogoPosition = 'left' | 'center' | 'right';
export type LeaderStyle = 'dots' | 'dashes' | 'space';

export interface PaperTint {
  id: string;
  name: string;
  nameAr: string;
  color: string;
}

export interface InkPreset {
  id: string;
  name: string;
  nameAr: string;
  primary: string;
  accent: string;
  text: string;
  muted: string;
}

export interface FontOption {
  id: string;
  name: string;
  nameAr: string;
  family: string;
  css: string;
}

export interface CoverTemplate {
  id: string;
  name: string;
  nameAr: string;
  category: 'classic' | 'institutional' | 'modern' | 'editorial' | 'geometric' | 'minimal';
  description: string;
  descriptionAr: string;
}

export interface IndexTemplate {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
}

export interface Student {
  id: string;
  name: string;
}

export interface CoverData {
  templateId: string;
  direction: DocDirection;
  showRepublicHeader: boolean;
  republicTop: string;
  republicSecond: string;
  university: string;
  faculty: string;
  department: string;
  documentType: string;
  title: string;
  subtitle: string;
  students: Student[];
  supervisorLabel: string;
  supervisorName: string;
  academicYear: string;
  logoDataUrl: string | null;
  logoScale: number;
  logoPosition: LogoPosition;
  logoOffsetX: number;
  logoOffsetY: number;
  inkId: string;
  paperId: string;
  fontId: string;
  customPrimary: string;
  customAccent: string;
  customText: string;
  customPaper: string;
  useCustomColors: boolean;
  titleSize: number;
  bodySize: number;
  margin: number;
  spacing: number;
  align: 'center' | 'right' | 'left';
  frameStyle: FrameStyle;
}

export type IndexLevel = 1 | 2 | 3;

export interface IndexItem {
  id: string;
  level: IndexLevel;
  prefix: string;
  title: string;
  page: string;
}

export interface IndexData {
  templateId: string;
  direction: DocDirection;
  title: string;
  subtitle: string;
  items: IndexItem[];
  leaderStyle: LeaderStyle;
  fontId: string;
  fontSize: number;
  lineSpacing: number;
  margin: number;
  inkId: string;
  paperId: string;
  customPrimary: string;
  customAccent: string;
  customText: string;
  customPaper: string;
  useCustomColors: boolean;
  showColumnHeaders: boolean;
  showPageNumbers: boolean;
}

export interface Edition {
  id: string;
  name: string;
  nameAr: string;
  coverTemplateId: string;
  indexTemplateId: string;
  inkId: string;
  paperId: string;
  fontId: string;
}
