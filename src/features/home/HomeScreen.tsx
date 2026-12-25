import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Layers, Printer, Sparkles, Wand2, FileText, ListTree, CheckCircle2 } from 'lucide-react';
import { GlassCard, GlassButton, GlassSegmentedControl, SectionHeading } from '@/components/glass/Glass';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/i18n';
import { COVER_TEMPLATES, EDITIONS, INDEX_TEMPLATES } from '@/data/catalog';
import { CoverTemplateRenderer } from '@/components/cover/CoverTemplateRenderer';
import { IndexPageRenderer, useIndexPages } from '@/components/index/IndexPreview';
import { hapticLight } from '@/services/native';

const HERO_SWATCHES = ['royal-heritage', 'luxury-spine', 'andalusi-manuscript', 'monolith-split', 'editorial-monograph'];

export function HomeScreen() {
  const { lang, cover, index, setTab, updateCover, applyEdition, setCoverInspector } = useAppStore();
  const isAr = lang === 'ar';
  const [heroView, setHeroView] = useState<'cover' | 'index'>('cover');
  const [heroTemplate, setHeroTemplate] = useState(cover.templateId);
  const heroCover = useMemo(() => ({ ...cover, templateId: heroTemplate }), [cover, heroTemplate]);
  const heroEdition = EDITIONS.find((e) => e.coverTemplateId === heroTemplate) || EDITIONS[0];
  const heroIndex = useMemo(() => ({ ...index, templateId: heroEdition.indexTemplateId, inkId: heroCover.inkId, paperId: heroCover.paperId, fontId: heroCover.fontId }), [index, heroEdition.indexTemplateId, heroCover.inkId, heroCover.paperId, heroCover.fontId]);
  const indexPages = useIndexPages(heroIndex);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const stats = [
    { v: '11', l: isAr ? 'قالب غلاف' : 'Cover templates' },
    { v: '10', l: isAr ? 'قالب فهرس' : 'Index templates' },
    { v: 'A4', l: isAr ? 'دقة طباعة' : 'Print-accurate' },
  ];

  const workflow = [
    { n: '01', icon: Layers, title: t(lang, 'step1'), desc: t(lang, 'step1d') },
    { n: '02', icon: FileText, title: t(lang, 'step2'), desc: t(lang, 'step2d') },
    { n: '03', icon: Wand2, title: t(lang, 'step3'), desc: t(lang, 'step3d') },
    { n: '04', icon: Printer, title: t(lang, 'step4'), desc: t(lang, 'step4d') },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Hero */}
      <GlassCard className="overflow-hidden !p-0">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="p-5 md:p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 self-start rounded-full px-3 py-1.5 bg-brass/10 border border-brass/20 text-brass text-xs font-semibold mb-4">
              <Sparkles size={14} />
              <span>{isAr ? 'استوديو أكاديمي محلي' : 'Local-first academic studio'}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-oxford dark:text-ivory leading-[1.2] tracking-tight font-amiri">
              {t(lang, 'heroTitle')}
            </h1>
            <p className="mt-4 text-sm md:text-base text-muted dark:text-white/70 leading-8 max-w-xl">
              {t(lang, 'heroSub')}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {stats.map((s) => (
                <div key={s.l} className="glass-pill rounded-2xl px-4 py-2.5 min-w-[92px]">
                  <div className="text-lg font-bold text-oxford dark:text-brassSoft font-mono">{s.v}</div>
                  <div className="text-[11px] text-muted dark:text-white/60">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <GlassButton variant="primary" onClick={() => { hapticLight(); setTab('covers'); }}>
                <span>{t(lang, 'openStudio')}</span>
                <Arrow size={16} />
              </GlassButton>
              <GlassButton variant="glass" onClick={() => { hapticLight(); setTab('index'); }}>
                <ListTree size={16} className="text-brass" />
                <span>{t(lang, 'buildIndex')}</span>
              </GlassButton>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold text-muted dark:text-white/55 mb-2">{isAr ? 'بدّل القالب السريع' : 'Quick template switch'}</p>
              <div className="flex flex-wrap gap-2">
                {HERO_SWATCHES.map((id) => {
                  const tpl = COVER_TEMPLATES.find((x) => x.id === id)!;
                  const active = heroTemplate === id;
                  return (
                    <button
                      key={id}
                      onClick={() => { hapticLight(); setHeroTemplate(id); }}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-all border ${active ? 'bg-oxford text-ivory border-oxford shadow-sm' : 'bg-white/50 dark:bg-white/5 text-oxford/80 dark:text-white/75 border-oxford/10 dark:border-white/10 hover:bg-white/80'}`}
                    >
                      {isAr ? tpl.nameAr : tpl.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-5 md:p-6 bg-oxford/[0.03] dark:bg-white/[0.02] border-t lg:border-t-0 lg:border-s border-oxford/5 dark:border-white/10">
            <div className="flex items-center justify-between gap-3 mb-4">
              <GlassSegmentedControl
                value={heroView}
                onChange={(v) => { hapticLight(); setHeroView(v as any); }}
                options={[
                  { value: 'cover', label: t(lang, 'coverSheet') },
                  { value: 'index', label: t(lang, 'matchedIndex') },
                ]}
                size="sm"
                className="max-w-[260px]"
              />
              <button
                onClick={() => { hapticLight(); updateCover({ templateId: heroTemplate }); setCoverInspector('templates'); setTab('covers'); }}
                className="text-xs font-semibold text-brass hover:text-brassSoft transition inline-flex items-center gap-1"
              >
                <span>{t(lang, 'useEdition')}</span>
                <Arrow size={13} />
              </button>
            </div>

            <div className="relative mx-auto w-full max-w-[420px] aspect-[210/297] rounded-2xl overflow-hidden bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-glass p-3">
              <div className="absolute inset-3 overflow-hidden rounded-lg bg-[#eef1f4] dark:bg-[#0f1722] flex items-start justify-center">
                <div style={{ transform: 'scale(0.33)', transformOrigin: 'top center', marginTop: 12 }}>
                  {heroView === 'cover' ? (
                    <CoverTemplateRenderer data={heroCover} />
                  ) : (
                    <IndexPageRenderer data={heroIndex} items={indexPages[0] || []} pageNum={1} total={indexPages.length || 1} />
                  )}
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] text-muted dark:text-white/55">
              {isAr ? 'معاينة حيّة مصغّرة — القالب الفعلي يُعدّل داخل الاستوديو' : 'Live miniature preview — edit the real template in the studio'}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Curated Editions */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="section-title">{t(lang, 'curatedEditions')}</h2>
            <p className="mt-1 text-sm text-muted dark:text-white/60">{t(lang, 'curatedSub')}</p>
          </div>
          <button onClick={() => { hapticLight(); setTab('covers'); setCoverInspector('templates'); }} className="text-sm font-semibold text-brass hover:text-brassSoft inline-flex items-center gap-1">
            {t(lang, 'exploreAll')} <Arrow size={14} />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {EDITIONS.map((ed) => {
            const cTpl = COVER_TEMPLATES.find((x) => x.id === ed.coverTemplateId);
            const iTpl = INDEX_TEMPLATES.find((x) => x.id === ed.indexTemplateId);
            const previewCover = { ...cover, templateId: ed.coverTemplateId, inkId: ed.inkId, paperId: ed.paperId, fontId: ed.fontId };
            return (
              <GlassCard key={ed.id} className="!p-3 group">
                <div className="relative aspect-[16/10] rounded-xl bg-[#eef1f4] dark:bg-[#0f1722] overflow-hidden border border-oxford/5 dark:border-white/10">
                  <div style={{ transform: 'scale(0.22)', transformOrigin: 'top center', position: 'absolute', top: 10, left: '50%', marginLeft: '-105mm' }}>
                    <CoverTemplateRenderer data={previewCover} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-oxford/30 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-2 start-2 glass-pill rounded-lg px-2 py-1 text-[10px] font-semibold text-oxford dark:text-ivory">
                    {isAr ? cTpl?.nameAr : cTpl?.name} + {isAr ? iTpl?.nameAr : iTpl?.name}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-bold text-oxford dark:text-ivory text-sm truncate">{isAr ? ed.nameAr : ed.name}</h3>
                    <p className="text-[11px] text-muted dark:text-white/55 truncate">{isAr ? 'غلاف + فهرس متناسق' : 'Matched cover + index'}</p>
                  </div>
                  <button
                    onClick={() => { hapticLight(); applyEdition(ed); }}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3 py-2 bg-oxford text-ivory text-xs font-semibold hover:brightness-110 transition"
                  >
                    {t(lang, 'openEdition')} <Arrow size={13} />
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Studios overview */}
      <section className="grid md:grid-cols-2 gap-4">
        <GlassCard className="!p-5 flex flex-col">
          <div className="w-11 h-11 rounded-2xl bg-oxford/10 dark:bg-white/10 text-oxford dark:text-brassSoft flex items-center justify-center mb-3">
            <BookOpen size={22} />
          </div>
          <h3 className="text-xl font-bold text-oxford dark:text-ivory">{t(lang, 'coverStudio')}</h3>
          <p className="mt-2 text-sm text-muted dark:text-white/65 leading-7 flex-1">{t(lang, 'coverStudioDesc')}</p>
          <div className="mt-4 flex items-center gap-2 text-[11px] text-muted dark:text-white/55">
            <CheckCircle2 size={14} className="text-brass" /> <span>{isAr ? '11 قالب • PDF/PNG/Word • RTL/LTR' : '11 templates • PDF/PNG/Word • RTL/LTR'}</span>
          </div>
          <GlassButton variant="primary" className="mt-4 self-start" onClick={() => { hapticLight(); setTab('covers'); }}>
            {t(lang, 'openStudio')} <Arrow size={15} />
          </GlassButton>
        </GlassCard>
        <GlassCard className="!p-5 flex flex-col">
          <div className="w-11 h-11 rounded-2xl bg-brass/10 text-brass flex items-center justify-center mb-3">
            <ListTree size={22} />
          </div>
          <h3 className="text-xl font-bold text-oxford dark:text-ivory">{t(lang, 'indexStudio')}</h3>
          <p className="mt-2 text-sm text-muted dark:text-white/65 leading-7 flex-1">{t(lang, 'indexStudioDesc')}</p>
          <div className="mt-4 flex items-center gap-2 text-[11px] text-muted dark:text-white/55">
            <CheckCircle2 size={14} className="text-brass" /> <span>{isAr ? '10 قوالب • ترقيم تلقائي • صفحات A4' : '10 templates • Auto-number • A4 pages'}</span>
          </div>
          <GlassButton variant="brass" className="mt-4 self-start" onClick={() => { hapticLight(); setTab('index'); }}>
            {t(lang, 'buildIndex')} <Arrow size={15} />
          </GlassButton>
        </GlassCard>
      </section>

      {/* Workflow */}
      <section>
        <SectionHeading title={t(lang, 'workflow')} subtitle={isAr ? 'من الفكرة إلى ملف جاهز للطباعة في أربع خطوات.' : 'From idea to a print-ready file in four steps.'} />
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {workflow.map((step) => {
            const Icon = step.icon;
            return (
              <GlassCard key={step.n} className="!p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brass/10 text-brass flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <span className="font-mono text-xs text-brass/70 font-bold">{step.n}</span>
                </div>
                <h4 className="mt-3 font-bold text-oxford dark:text-ivory">{step.title}</h4>
                <p className="mt-1.5 text-sm text-muted dark:text-white/65 leading-7">{step.desc}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
