import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoverData, CoverInspectorTab, IndexData, IndexInspectorTab, IndexItem, Lang, MobilePane, TabId } from '@/types';
import { INK_PRESETS, PAPER_TINTS } from '@/data/catalog';
import { ALGIERS_COVER_SAMPLE, ENGLISH_COVER_SAMPLE, SAMPLE_INDEX_AR, SAMPLE_INDEX_EN, makeId } from '@/data/samples';

interface AppState {
  lang: Lang;
  darkMode: boolean;
  activeTab: TabId;
  coverPane: MobilePane;
  indexPane: MobilePane;
  coverInspector: CoverInspectorTab;
  indexInspector: IndexInspectorTab;
  cover: CoverData;
  index: IndexData;
  // UI
  galleryTarget: 'cover' | 'index' | null;
  quickJumpOpen: boolean;
  toast: string | null;

  setLang: (lang: Lang) => void;
  toggleDark: () => void;
  setTab: (tab: TabId) => void;
  setCoverPane: (p: MobilePane) => void;
  setIndexPane: (p: MobilePane) => void;
  setCoverInspector: (t: CoverInspectorTab) => void;
  setIndexInspector: (t: IndexInspectorTab) => void;
  setGalleryTarget: (t: 'cover' | 'index' | null) => void;
  setQuickJumpOpen: (v: boolean) => void;
  showToast: (msg: string) => void;

  updateCover: (patch: Partial<CoverData>) => void;
  resetCoverStyle: () => void;
  loadCoverSample: () => void;
  applyEdition: (ed: { coverTemplateId: string; indexTemplateId: string; inkId: string; paperId: string; fontId: string }) => void;
  syncCoverToIndex: () => void;

  updateIndex: (patch: Partial<IndexData>) => void;
  resetIndexStyle: () => void;
  loadIndexSample: () => void;
  addIndexItem: (preset: 'intro' | 'chapter' | 'section' | 'subsection' | 'subitem' | 'conclusion' | 'references') => void;
  updateIndexItem: (id: string, patch: Partial<IndexItem>) => void;
  removeIndexItem: (id: string) => void;
  moveIndexItem: (id: string, dir: -1 | 1) => void;
  indentIndexItem: (id: string, dir: -1 | 1) => void;
  autoNumberIndex: () => void;
  clearIndex: () => void;
  reorderIndex: (from: number, to: number) => void;
}

const defaultCover = (): CoverData => ({
  templateId: 'royal-heritage',
  direction: 'rtl',
  showRepublicHeader: true,
  republicTop: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  republicSecond: 'وزارة التعليم العالي والبحث العلمي',
  university: 'اسم الجامعة',
  faculty: 'الكلية / المعهد',
  department: 'القسم / التخصص',
  documentType: 'مذكرة ماستر',
  title: 'عنوان البحث أو المذكرة يوضع هنا بشكل واضح',
  subtitle: 'عنوان فرعي اختياري يوضّح نطاق الدراسة',
  students: [{ id: makeId(), name: 'اسم الطالب الأول' }],
  supervisorLabel: 'إشراف الأستاذ(ة)',
  supervisorName: 'اسم المشرف',
  academicYear: '2025 / 2026',
  logoDataUrl: null,
  logoScale: 100,
  logoPosition: 'center',
  logoOffsetX: 0,
  logoOffsetY: 0,
  inkId: 'oxford-brass',
  paperId: 'ivory',
  fontId: 'amiri',
  customPrimary: '#10243e',
  customAccent: '#b08d3b',
  customText: '#1a2433',
  customPaper: '#fdfbf7',
  useCustomColors: false,
  titleSize: 34,
  bodySize: 15,
  margin: 18,
  spacing: 14,
  align: 'center',
  frameStyle: 'double',
});

const defaultIndex = (): IndexData => ({
  templateId: 'royal-centered',
  direction: 'rtl',
  title: 'فهرس المحتويات',
  subtitle: '',
  items: SAMPLE_INDEX_AR,
  leaderStyle: 'dots',
  fontId: 'amiri',
  fontSize: 14,
  lineSpacing: 1.7,
  margin: 18,
  inkId: 'oxford-brass',
  paperId: 'ivory',
  customPrimary: '#10243e',
  customAccent: '#b08d3b',
  customText: '#1a2433',
  customPaper: '#fdfbf7',
  useCustomColors: false,
  showColumnHeaders: true,
  showPageNumbers: true,
});

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      lang: 'ar',
      darkMode: false,
      activeTab: 'home',
      coverPane: 'editor',
      indexPane: 'editor',
      coverInspector: 'templates',
      indexInspector: 'templates',
      cover: defaultCover(),
      index: defaultIndex(),
      galleryTarget: null,
      quickJumpOpen: false,
      toast: null,

      setLang: (lang) => {
        set({ lang });
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      },
      toggleDark: () => set((s) => {
        const next = !s.darkMode;
        document.documentElement.classList.toggle('dark', next);
        return { darkMode: next };
      }),
      setTab: (tab) => set({ activeTab: tab, quickJumpOpen: false }),
      setCoverPane: (p) => set({ coverPane: p }),
      setIndexPane: (p) => set({ indexPane: p }),
      setCoverInspector: (t) => set({ coverInspector: t }),
      setIndexInspector: (t) => set({ indexInspector: t }),
      setGalleryTarget: (t) => set({ galleryTarget: t }),
      setQuickJumpOpen: (v) => set({ quickJumpOpen: v }),
      showToast: (msg) => {
        set({ toast: msg });
        window.setTimeout(() => set((s) => (s.toast === msg ? { toast: null } : s)), 2200);
      },

      updateCover: (patch) => set((s) => ({ cover: { ...s.cover, ...patch } })),
      resetCoverStyle: () => set((s) => ({
        cover: {
          ...s.cover,
          inkId: 'oxford-brass', paperId: 'ivory', fontId: 'amiri',
          customPrimary: '#10243e', customAccent: '#b08d3b', customText: '#1a2433', customPaper: '#fdfbf7',
          useCustomColors: false, titleSize: 34, bodySize: 15, margin: 18, spacing: 14, align: 'center', frameStyle: 'double',
        },
      })),
      loadCoverSample: () => {
        const s = get();
        const sample = s.cover.direction === 'rtl' ? ALGIERS_COVER_SAMPLE : ENGLISH_COVER_SAMPLE;
        set({ cover: { ...s.cover, ...sample } });
      },
      applyEdition: (ed) => set((s) => ({
        cover: { ...s.cover, templateId: ed.coverTemplateId, inkId: ed.inkId, paperId: ed.paperId, fontId: ed.fontId },
        index: { ...s.index, templateId: ed.indexTemplateId, inkId: ed.inkId, paperId: ed.paperId, fontId: ed.fontId },
        activeTab: 'covers',
      })),
      syncCoverToIndex: () => set((s) => ({
        index: {
          ...s.index,
          direction: s.cover.direction,
          inkId: s.cover.inkId,
          paperId: s.cover.paperId,
          fontId: s.cover.fontId,
          customPrimary: s.cover.customPrimary,
          customAccent: s.cover.customAccent,
          customText: s.cover.customText,
          customPaper: s.cover.customPaper,
          useCustomColors: s.cover.useCustomColors,
          margin: s.cover.margin,
        },
        activeTab: 'index',
      })),

      updateIndex: (patch) => set((s) => ({ index: { ...s.index, ...patch } })),
      resetIndexStyle: () => set((s) => ({
        index: { ...s.index, inkId: 'oxford-brass', paperId: 'ivory', fontId: 'amiri', fontSize: 14, lineSpacing: 1.7, margin: 18, leaderStyle: 'dots', customPrimary: '#10243e', customAccent: '#b08d3b', customText: '#1a2433', customPaper: '#fdfbf7', useCustomColors: false, showColumnHeaders: true },
      })),
      loadIndexSample: () => set((s) => ({
        index: { ...s.index, items: s.index.direction === 'rtl' ? SAMPLE_INDEX_AR.map(i => ({...i, id: makeId()})) : SAMPLE_INDEX_EN.map(i => ({...i, id: makeId()})), title: s.index.direction === 'rtl' ? 'فهرس المحتويات' : 'Table of Contents' },
      })),
      addIndexItem: (preset) => set((s) => {
        const rtl = s.index.direction === 'rtl';
        const map: Record<string, Partial<IndexItem>> = {
          intro: { level: 1, prefix: '', title: rtl ? 'مقدمة عامة' : 'General Introduction', page: '' },
          chapter: { level: 1, prefix: rtl ? 'الفصل الأول' : 'Chapter 1', title: rtl ? 'عنوان الفصل' : 'Chapter Title', page: '' },
          section: { level: 2, prefix: '1-1', title: rtl ? 'عنوان المبحث' : 'Section Title', page: '' },
          subsection: { level: 3, prefix: '1-1-1', title: rtl ? 'عنوان المطلب' : 'Subsection Title', page: '' },
          subitem: { level: 3, prefix: '', title: rtl ? 'عنصر فرعي' : 'Sub-item', page: '' },
          conclusion: { level: 1, prefix: '', title: rtl ? 'خاتمة عامة' : 'General Conclusion', page: '' },
          references: { level: 1, prefix: '', title: rtl ? 'قائمة المصادر والمراجع' : 'References', page: '' },
        };
        const base = map[preset];
        return { index: { ...s.index, items: [...s.index.items, { id: makeId(), level: 1, prefix: '', title: '', page: '', ...base } as IndexItem] } };
      }),
      updateIndexItem: (id, patch) => set((s) => ({ index: { ...s.index, items: s.index.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) } })),
      removeIndexItem: (id) => set((s) => ({ index: { ...s.index, items: s.index.items.filter((it) => it.id !== id) } })),
      moveIndexItem: (id, dir) => set((s) => {
        const items = [...s.index.items];
        const i = items.findIndex((x) => x.id === id);
        const j = i + dir;
        if (i < 0 || j < 0 || j >= items.length) return s;
        [items[i], items[j]] = [items[j], items[i]];
        return { index: { ...s.index, items } };
      }),
      indentIndexItem: (id, dir) => set((s) => ({
        index: { ...s.index, items: s.index.items.map((it) => it.id === id ? { ...it, level: Math.min(3, Math.max(1, it.level + dir)) as 1 | 2 | 3 } : it) },
      })),
      autoNumberIndex: () => set((s) => {
        let ch = 0, sec = 0, sub = 0;
        const rtl = s.index.direction === 'rtl';
        const items = s.index.items.map((it) => {
          if (it.level === 1 && (it.prefix.startsWith('الفصل') || it.prefix.toLowerCase().startsWith('chapter') || /^第/.test(it.prefix) || /^\d+$/.test(it.prefix))) {
            ch++; sec = 0; sub = 0;
            return { ...it, prefix: rtl ? `الفصل ${toArabicIndic(ch)}` : `Chapter ${ch}` };
          }
          if (it.level === 1) { sec = 0; sub = 0; return it; }
          if (it.level === 2) {
            if (ch === 0) ch = 1;
            sec++; sub = 0;
            return { ...it, prefix: rtl ? `${toArabicIndic(ch)}-${toArabicIndic(sec)}` : `${ch}.${sec}` };
          }
          if (it.level === 3) {
            if (ch === 0) ch = 1;
            if (sec === 0) sec = 1;
            sub++;
            return { ...it, prefix: rtl ? `${toArabicIndic(ch)}-${toArabicIndic(sec)}-${toArabicIndic(sub)}` : `${ch}.${sec}.${sub}` };
          }
          return it;
        });
        return { index: { ...s.index, items } };
      }),
      clearIndex: () => set((s) => ({ index: { ...s.index, items: [] } })),
      reorderIndex: (from, to) => set((s) => {
        const items = [...s.index.items];
        if (from < 0 || from >= items.length || to < 0 || to >= items.length) return s;
        const [m] = items.splice(from, 1);
        items.splice(to, 0, m);
        return { index: { ...s.index, items } };
      }),
    }),
    {
      name: 'waraqa-store-v1',
      partialize: (s) => ({ lang: s.lang, darkMode: s.darkMode, cover: s.cover, index: s.index }),
    }
  )
);

function toArabicIndic(n: number): string {
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(n).split('').map((d) => map[+d] ?? d).join('');
}

export function resolveCoverColors(c: CoverData) {
  if (c.useCustomColors) return { primary: c.customPrimary, accent: c.customAccent, text: c.customText, paper: c.customPaper, muted: '#6f7b8a' };
  const ink = INK_PRESETS.find((i) => i.id === c.inkId) || INK_PRESETS[0];
  const paper = PAPER_TINTS.find((p) => p.id === c.paperId) || PAPER_TINTS[1];
  return { primary: ink.primary, accent: ink.accent, text: ink.text, muted: ink.muted, paper: paper.color };
}

export function resolveIndexColors(d: IndexData) {
  if (d.useCustomColors) return { primary: d.customPrimary, accent: d.customAccent, text: d.customText, paper: d.customPaper, muted: '#6f7b8a' };
  const ink = INK_PRESETS.find((i) => i.id === d.inkId) || INK_PRESETS[0];
  const paper = PAPER_TINTS.find((p) => p.id === d.paperId) || PAPER_TINTS[1];
  return { primary: ink.primary, accent: ink.accent, text: ink.text, muted: ink.muted, paper: paper.color };
}
