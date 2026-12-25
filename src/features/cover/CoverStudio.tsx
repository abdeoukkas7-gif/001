import { useMemo, useRef, useState } from 'react';
import { Eye, Download, FileDown, Image as ImageIcon, Share2, Printer, Wand2, BookOpen, ChevronDown, ChevronUp, Copy, Check, Plus, Trash2 } from 'lucide-react';
import { GlassCard, GlassSegmentedControl, GlassSlider, GlassBottomSheet, GlassButton } from '@/components/glass/Glass';
import { useAppStore, resolveCoverColors } from '@/store/useAppStore';
import { t } from '@/i18n';
import { COVER_TEMPLATES, COVER_CATEGORIES, INK_PRESETS, PAPER_TINTS, FONTS, DOC_TYPE_PRESETS } from '@/data/catalog';
import { CoverTemplateRenderer } from '@/components/cover/CoverTemplateRenderer';
import { IndexPageRenderer, useIndexPages } from '@/components/index/IndexPreview';
import { exportElementPdf, exportElementPng, exportCombinedPdf, shareElementPng, exportCoverDocx } from '@/services/export';
import { hapticLight, hapticMedium, pickImage, showToast } from '@/services/native';
import { makeId } from '@/data/samples';
import type { CoverInspectorTab, FrameStyle, LogoPosition } from '@/types';

export function CoverStudio() {
  const { lang, cover, index, coverPane, setCoverPane, coverInspector, setCoverInspector, updateCover, resetCoverStyle, loadCoverSample, syncCoverToIndex, showToast: toast, galleryTarget, setGalleryTarget } = useAppStore();
  const isAr = lang === 'ar';
  const [zoom, setZoom] = useState(0.62);
  const [busy, setBusy] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const indexExportRef = useRef<HTMLDivElement>(null);
  const [logoPromptOpen, setLogoPromptOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const indexPages = useIndexPages({ ...index, direction: cover.direction, inkId: cover.inkId, paperId: cover.paperId, fontId: cover.fontId, customPrimary: cover.customPrimary, customAccent: cover.customAccent, customText: cover.customText, customPaper: cover.customPaper, useCustomColors: cover.useCustomColors, margin: cover.margin });

  const cats = COVER_CATEGORIES;
  const [cat, setCat] = useState<string>('all');
  const filtered = useMemo(() => cat === 'all' ? COVER_TEMPLATES : COVER_TEMPLATES.filter(c => c.category === cat), [cat]);

  const filenameBase = (cover.title || (isAr ? 'غلاف' : 'cover')).slice(0, 40).replace(/[\\/:*?"<>|]/g, '-').trim() || 'waraqa-cover';

  const runExport = async (kind: string, fn: () => Promise<any>) => {
    try { setBusy(kind); await fn(); toast(t(lang, 'exportReady')); } catch (e) { console.error(e); toast(t(lang, 'exportFailed')); } finally { setBusy(null); }
  };

  const doPdf = () => runExport('pdf', async () => { await hapticMedium(); if (exportRef.current) await exportElementPdf(exportRef.current, `${filenameBase}.pdf`); });
  const doPng = () => runExport('png', async () => { await hapticMedium(); if (exportRef.current) await exportElementPng(exportRef.current, `${filenameBase}.png`); });
  const doDocx = () => runExport('docx', async () => { await hapticMedium(); await exportCoverDocx(cover, `${filenameBase}.docx`); });
  const doShare = () => runExport('share', async () => { await hapticLight(); if (exportRef.current) await shareElementPng(exportRef.current, `${filenameBase}.png`, cover.title || 'Waraqa'); });
  const doCombined = () => runExport('combined', async () => {
    await hapticMedium();
    // render index pages into hidden export container is already present
    if (!exportRef.current) return;
    const nodes = Array.from(document.querySelectorAll('[data-export-index-page]')) as HTMLElement[];
    await exportCombinedPdf(exportRef.current, nodes, `${filenameBase}-cover-index.pdf`);
  });
  const doPrint = async () => { await hapticLight(); window.print(); };

  const onPickLogo = async () => {
    const data = await pickImage();
    if (data) updateCover({ logoDataUrl: data });
  };

  const logoPrompt = isAr
    ? `أريد تنظيف شعار جامعة للاستخدام على غلاف أكاديمي رسمي. أزل الخلفية تمامًا، وحافظ على دقة الحواف والتفاصيل، وأعد إخراجه كملف PNG شفاف عالي الدقة بدون ظلال أو تشويه.`
    : `Clean this university crest for an official academic cover. Remove the background completely, preserve edge/detail fidelity, and export a high-resolution transparent PNG with no shadows or distortion.`;

  const copyPrompt = async () => {
    try { await navigator.clipboard.writeText(logoPrompt); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  const frameOptions: { v: FrameStyle; label: string }[] = [
    { v: 'none', label: t(lang, 'noBorder') },
    { v: 'hairline', label: t(lang, 'hairline') },
    { v: 'double', label: t(lang, 'double') },
    { v: 'topBottom', label: t(lang, 'topBottom') },
    { v: 'corners', label: t(lang, 'corners') },
    { v: 'dashed', label: t(lang, 'dashed') },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h1 className="section-title font-amiri">{t(lang, 'coverStudio')}</h1>
          <p className="text-sm text-muted dark:text-white/60 mt-1">{isAr ? 'ابنِ غلافًا أكاديميًا دقيقًا جاهزًا للطباعة.' : 'Build a precise, print-ready academic cover.'}</p>
        </div>
        <div className="flex flex-wrap gap-2 no-print">
          <button onClick={() => { hapticLight(); syncCoverToIndex(); }} className="btn-glass !py-2 !px-3 text-xs"><BookOpen size={14} className="text-brass" />{t(lang, 'openMatchedIndex')}</button>
        </div>
      </div>

      {/* Mobile switcher */}
      <div className="lg:hidden no-print">
        <GlassSegmentedControl
          value={coverPane}
          onChange={(v) => { hapticLight(); setCoverPane(v); }}
          options={[
            { value: 'editor', label: t(lang, 'designDetails') },
            { value: 'preview', label: t(lang, 'livePreview') },
          ]}
        />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-4 items-start">
        {/* Editor */}
        <div className={`${coverPane === 'preview' ? 'hidden lg:block' : 'block'} no-print`}>
          <GlassCard className="!p-3 md:!p-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1 mb-4">
              {(['templates', 'details', 'crest', 'press'] as CoverInspectorTab[]).map((tab) => (
                <button key={tab} onClick={() => { hapticLight(); setCoverInspector(tab); }} className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition ${coverInspector === tab ? 'bg-oxford text-ivory shadow-sm' : 'bg-white/50 dark:bg-white/5 text-oxford/70 dark:text-white/70 hover:bg-white/80'}`}>
                  {t(lang, tab)}
                </button>
              ))}
            </div>

            {coverInspector === 'templates' && (
              <div className="space-y-4">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {cats.map((c) => (
                    <button key={c.id} onClick={() => setCat(c.id)} className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition ${cat === c.id ? 'bg-brass/15 border-brass/40 text-oxford dark:text-brassSoft' : 'bg-white/40 dark:bg-white/5 border-oxford/10 dark:border-white/10 text-muted dark:text-white/60'}`}>
                      {isAr ? c.nameAr : c.name}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[58vh] overflow-auto pr-1">
                  {filtered.map((tpl) => {
                    const active = cover.templateId === tpl.id;
                    return (
                      <button key={tpl.id} onClick={() => { hapticLight(); updateCover({ templateId: tpl.id }); }} className={`text-start rounded-2xl p-2 border transition ${active ? 'border-brass/60 bg-brass/10 shadow-sm' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5 hover:bg-white/70'}`}>
                        <div className="aspect-[210/297] rounded-lg bg-[#eef1f4] dark:bg-[#0f1722] overflow-hidden relative border border-oxford/5 dark:border-white/10">
                          <div style={{ transform: 'scale(0.16)', transformOrigin: 'top center', position: 'absolute', top: 6, left: '50%', marginLeft: '-105mm' }}>
                            <CoverTemplateRenderer data={{ ...cover, templateId: tpl.id }} />
                          </div>
                        </div>
                        <div className="mt-2 px-1">
                          <div className="text-xs font-bold text-oxford dark:text-ivory truncate">{isAr ? tpl.nameAr : tpl.name}</div>
                          <div className="text-[10px] text-muted dark:text-white/55 line-clamp-2 mt-0.5 leading-4">{isAr ? tpl.descriptionAr : tpl.description}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <button onClick={() => setGalleryTarget('cover')} className="text-sm font-semibold text-brass hover:underline">{t(lang, 'fullGallery')}</button>
              </div>
            )}

            {coverInspector === 'details' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <GlassButton variant="glass" className="!py-2 !px-3 text-xs" onClick={() => { hapticLight(); loadCoverSample(); toast(t(lang, 'sampleLoaded')); }}><Wand2 size={14} className="text-brass" />{t(lang, 'loadSample')}</GlassButton>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="label">{t(lang, 'documentLang')}</span>
                    <div className="flex gap-2">
                      <button onClick={() => updateCover({ direction: 'rtl' })} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border ${cover.direction === 'rtl' ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{t(lang, 'arabicRTL')}</button>
                      <button onClick={() => updateCover({ direction: 'ltr' })} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border ${cover.direction === 'ltr' ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{t(lang, 'englishLTR')}</button>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 self-end pb-2">
                    <input type="checkbox" checked={cover.showRepublicHeader} onChange={(e) => updateCover({ showRepublicHeader: e.target.checked })} className="w-4 h-4 accent-[#b08d3b]" />
                    <span className="text-sm font-medium text-oxford dark:text-ivory">{t(lang, 'republicHeader')}</span>
                  </label>
                </div>

                {cover.showRepublicHeader && (
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="block"><span className="label">{isAr ? 'سطر الجمهورية' : 'Republic line'}</span><input className="glass-input" value={cover.republicTop} onChange={(e) => updateCover({ republicTop: e.target.value })} /></label>
                    <label className="block"><span className="label">{isAr ? 'سطر الوزارة' : 'Ministry line'}</span><input className="glass-input" value={cover.republicSecond} onChange={(e) => updateCover({ republicSecond: e.target.value })} /></label>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block"><span className="label">{t(lang, 'university')}</span><input className="glass-input" value={cover.university} onChange={(e) => updateCover({ university: e.target.value })} /></label>
                  <label className="block"><span className="label">{t(lang, 'faculty')}</span><input className="glass-input" value={cover.faculty} onChange={(e) => updateCover({ faculty: e.target.value })} /></label>
                  <label className="block sm:col-span-2"><span className="label">{t(lang, 'department')}</span><input className="glass-input" value={cover.department} onChange={(e) => updateCover({ department: e.target.value })} /></label>
                </div>

                <div>
                  <label className="block"><span className="label">{t(lang, 'docType')}</span><input className="glass-input" value={cover.documentType} onChange={(e) => updateCover({ documentType: e.target.value })} /></label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {DOC_TYPE_PRESETS[isAr ? 'ar' : 'en'].map((p) => (
                      <button key={p} onClick={() => updateCover({ documentType: p })} className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-brass/10 text-brass hover:bg-brass/20 transition">{p}</button>
                    ))}
                  </div>
                </div>

                <label className="block"><span className="label">{t(lang, 'researchTitle')}</span><textarea className="glass-input min-h-[90px] resize-y" value={cover.title} onChange={(e) => updateCover({ title: e.target.value })} /></label>
                <label className="block"><span className="label">{t(lang, 'subtitle')}</span><textarea className="glass-input min-h-[70px] resize-y" value={cover.subtitle} onChange={(e) => updateCover({ subtitle: e.target.value })} /></label>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="label mb-0">{t(lang, 'students')}</span>
                    <button onClick={() => updateCover({ students: [...cover.students, { id: makeId(), name: '' }] })} className="text-xs font-semibold text-brass inline-flex items-center gap-1"><Plus size={14} />{t(lang, 'addStudent')}</button>
                  </div>
                  <div className="space-y-2">
                    {cover.students.map((s, i) => (
                      <div key={s.id} className="flex gap-2">
                        <input className="glass-input" value={s.name} placeholder={`${isAr ? 'طالب' : 'Student'} ${i + 1}`} onChange={(e) => updateCover({ students: cover.students.map((x) => x.id === s.id ? { ...x, name: e.target.value } : x) })} />
                        {cover.students.length > 1 && <button onClick={() => updateCover({ students: cover.students.filter((x) => x.id !== s.id) })} className="w-10 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center hover:bg-red-500/15"><Trash2 size={16} /></button>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block"><span className="label">{t(lang, 'supervisorLabel')}</span><input className="glass-input" value={cover.supervisorLabel} onChange={(e) => updateCover({ supervisorLabel: e.target.value })} /></label>
                  <label className="block"><span className="label">{t(lang, 'supervisorName')}</span><input className="glass-input" value={cover.supervisorName} onChange={(e) => updateCover({ supervisorName: e.target.value })} /></label>
                  <label className="block sm:col-span-2"><span className="label">{t(lang, 'academicYear')}</span><input className="glass-input" value={cover.academicYear} onChange={(e) => updateCover({ academicYear: e.target.value })} /></label>
                </div>
              </div>
            )}

            {coverInspector === 'crest' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <GlassButton variant="primary" className="!py-2.5 !px-4 text-sm" onClick={onPickLogo}><ImageIcon size={16} />{t(lang, 'uploadLogo')}</GlassButton>
                  {cover.logoDataUrl && <GlassButton variant="glass" className="!py-2.5 !px-4 text-sm" onClick={() => updateCover({ logoDataUrl: null })}>{t(lang, 'removeLogo')}</GlassButton>}
                </div>
                {cover.logoDataUrl && (
                  <div className="glass rounded-2xl p-4 flex items-center justify-center bg-white/60 dark:bg-white/5">
                    <img src={cover.logoDataUrl} alt="logo" style={{ width: 120 * (cover.logoScale / 100), height: 120 * (cover.logoScale / 100), objectFit: 'contain' }} />
                  </div>
                )}
                <GlassSlider label={t(lang, 'logoScale')} value={cover.logoScale} min={40} max={180} onChange={(v) => updateCover({ logoScale: v })} suffix="%" />
                <div>
                  <span className="label">{t(lang, 'logoPosition')}</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['left', 'center', 'right'] as LogoPosition[]).map((p) => (
                      <button key={p} onClick={() => updateCover({ logoPosition: p })} className={`py-2.5 rounded-xl text-sm font-semibold border ${cover.logoPosition === p ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{t(lang, p)}</button>
                    ))}
                  </div>
                </div>
                <GlassSlider label={t(lang, 'logoOffsetX')} value={cover.logoOffsetX} min={-60} max={60} onChange={(v) => updateCover({ logoOffsetX: v })} suffix="px" />
                <GlassSlider label={t(lang, 'logoOffsetY')} value={cover.logoOffsetY} min={-60} max={60} onChange={(v) => updateCover({ logoOffsetY: v })} suffix="px" />

                <div className="glass rounded-2xl overflow-hidden">
                  <button onClick={() => setLogoPromptOpen(!logoPromptOpen)} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-oxford dark:text-ivory">
                    <span>{t(lang, 'logoCleanup')}</span>
                    {logoPromptOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {logoPromptOpen && (
                    <div className="px-4 pb-4">
                      <p className="text-sm text-muted dark:text-white/70 leading-7 bg-white/50 dark:bg-white/5 rounded-xl p-3 border border-oxford/5 dark:border-white/10">{logoPrompt}</p>
                      <button onClick={copyPrompt} className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brass hover:underline">
                        {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? t(lang, 'copied') : (isAr ? 'نسخ النص' : 'Copy prompt')}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {coverInspector === 'press' && (
              <div className="space-y-5">
                <div>
                  <span className="label">{t(lang, 'inkPreset')}</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {INK_PRESETS.map((ink) => (
                      <button key={ink.id} onClick={() => updateCover({ inkId: ink.id, useCustomColors: false })} className={`flex items-center gap-2 p-2.5 rounded-xl border text-start transition ${cover.inkId === ink.id && !cover.useCustomColors ? 'border-brass/60 bg-brass/10' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5'}`}>
                        <span className="w-5 h-5 rounded-full border border-black/10" style={{ background: ink.primary }} />
                        <span className="w-5 h-5 rounded-full border border-black/10 -ms-1" style={{ background: ink.accent }} />
                        <span className="text-[11px] font-semibold text-oxford dark:text-ivory truncate">{isAr ? ink.nameAr : ink.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="label">{t(lang, 'paperTint')}</span>
                  <div className="grid grid-cols-4 gap-2">
                    {PAPER_TINTS.map((p) => (
                      <button key={p.id} onClick={() => updateCover({ paperId: p.id, useCustomColors: false })} className={`rounded-xl border p-2 text-center transition ${cover.paperId === p.id && !cover.useCustomColors ? 'border-brass/60 ring-1 ring-brass/30' : 'border-oxford/10 dark:border-white/10'}`}>
                        <span className="block w-full h-8 rounded-lg border border-black/10 mb-1.5" style={{ background: p.color }} />
                        <span className="text-[10px] font-semibold text-oxford dark:text-ivory">{isAr ? p.nameAr : p.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 mb-2">
                    <input type="checkbox" checked={cover.useCustomColors} onChange={(e) => updateCover({ useCustomColors: e.target.checked })} className="accent-[#b08d3b]" />
                    <span className="label mb-0">{t(lang, 'customColors')}</span>
                  </label>
                  {cover.useCustomColors && (
                    <div className="grid grid-cols-4 gap-2">
                      {([['customPrimary', t(lang, 'primary')], ['customAccent', t(lang, 'accent')], ['customText', t(lang, 'text')], ['customPaper', t(lang, 'paper')]] as const).map(([k, label]) => (
                        <label key={k} className="glass rounded-xl p-2 text-center">
                          <input type="color" value={(cover as any)[k]} onChange={(e) => updateCover({ [k]: e.target.value } as any)} className="w-full h-9 rounded-lg border-0 bg-transparent p-0" />
                          <span className="text-[10px] text-muted dark:text-white/60">{label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <span className="label">{t(lang, 'typeface')}</span>
                  <div className="grid grid-cols-2 gap-2">
                    {FONTS.map((f) => (
                      <button key={f.id} onClick={() => updateCover({ fontId: f.id })} className={`px-3 py-2.5 rounded-xl border text-sm font-semibold transition ${cover.fontId === f.id ? 'border-brass/60 bg-brass/10 text-oxford dark:text-brassSoft' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5 text-oxford/80 dark:text-white/75'}`} style={{ fontFamily: f.family }}>
                        {isAr ? f.nameAr : f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <GlassSlider label={t(lang, 'titleSize')} value={cover.titleSize} min={22} max={52} onChange={(v) => updateCover({ titleSize: v })} />
                  <GlassSlider label={t(lang, 'bodySize')} value={cover.bodySize} min={11} max={20} onChange={(v) => updateCover({ bodySize: v })} />
                  <GlassSlider label={t(lang, 'margins')} value={cover.margin} min={10} max={30} onChange={(v) => updateCover({ margin: v })} suffix="mm" />
                  <GlassSlider label={t(lang, 'spacing')} value={cover.spacing} min={6} max={28} onChange={(v) => updateCover({ spacing: v })} />
                </div>

                <div>
                  <span className="label">{t(lang, 'alignment')}</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['right', 'center', 'left'] as const).map((a) => (
                      <button key={a} onClick={() => updateCover({ align: a })} className={`py-2.5 rounded-xl text-sm font-semibold border ${cover.align === a ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{t(lang, a === 'right' ? 'right' : a === 'center' ? 'center' : 'left')}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="label">{t(lang, 'frame')}</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {frameOptions.map((f) => (
                      <button key={f.v} onClick={() => updateCover({ frameStyle: f.v })} className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition ${cover.frameStyle === f.v ? 'border-brass/60 bg-brass/10 text-oxford dark:text-brassSoft' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5 text-oxford/80 dark:text-white/70'}`}>{f.label}</button>
                    ))}
                  </div>
                </div>

                <button onClick={() => { hapticLight(); resetCoverStyle(); }} className="text-sm font-semibold text-brass hover:underline">{t(lang, 'resetDefaults')}</button>
              </div>
            )}
          </GlassCard>
        </div>

        {/* Preview */}
        <div className={`${coverPane === 'editor' ? 'hidden lg:block' : 'block'}`}>
          <GlassCard className="!p-3 md:!p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 no-print">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-oxford dark:text-ivory">{t(lang, 'livePreview')}</span>
                <span className="text-[10px] px-2 py-1 rounded-full bg-brass/10 text-brass font-semibold">A4</span>
              </div>
              <div className="flex items-center gap-1.5">
                {[{ l: t(lang, 'fit'), v: 0.52 }, { l: '50%', v: 0.5 }, { l: '70%', v: 0.7 }, { l: '90%', v: 0.9 }].map((z) => (
                  <button key={z.l} onClick={() => setZoom(z.v)} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${Math.abs(zoom - z.v) < 0.02 ? 'bg-oxford text-ivory' : 'bg-white/60 dark:bg-white/5 text-oxford/70 dark:text-white/70'}`}>{z.l}</button>
                ))}
              </div>
            </div>

            <div className="overflow-auto rounded-2xl bg-[#e9edf2] dark:bg-[#0c121a] border border-oxford/10 dark:border-white/10 p-3 md:p-5 max-h-[78vh]" ref={previewRef}>
              <div className="a4-preview-wrap mx-auto" style={{ width: 210 * 3.7795 * zoom, height: 297 * 3.7795 * zoom }}>
                <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left', width: '210mm' }}>
                  <CoverTemplateRenderer data={cover} />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 no-print">
              <button disabled={!!busy} onClick={doPdf} className="btn-primary !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><Download size={14} />{busy==='pdf'?'...':t(lang,'exportPdf')}</button>
              <button disabled={!!busy} onClick={doCombined} className="btn-brass !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><FileDown size={14} />{busy==='combined'?'...':t(lang,'exportCombined')}</button>
              <button disabled={!!busy} onClick={doPng} className="btn-glass !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><ImageIcon size={14} />PNG</button>
              <button disabled={!!busy} onClick={doDocx} className="btn-glass !py-2.5 !px-3.5 !text-xs disabled:opacity-60">Word</button>
              <button disabled={!!busy} onClick={doShare} className="btn-glass !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><Share2 size={14} />{t(lang,'share')}</button>
              <button onClick={doPrint} className="btn-glass !py-2.5 !px-3.5 !text-xs"><Printer size={14} />{t(lang,'print')}</button>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Hidden export render (full size, no transform) */}
      <div style={{ position: 'fixed', left: -99999, top: 0, pointerEvents: 'none', opacity: 0 }} aria-hidden>
        <CoverTemplateRenderer ref={exportRef} data={cover} />
        <div ref={indexExportRef}>
          {indexPages.map((items, i) => (
            <IndexPageRenderer key={i} data={{ ...index, direction: cover.direction, inkId: cover.inkId, paperId: cover.paperId, fontId: cover.fontId, customPrimary: cover.customPrimary, customAccent: cover.customAccent, customText: cover.customText, customPaper: cover.customPaper, useCustomColors: cover.useCustomColors, margin: cover.margin }} items={items} pageNum={i + 1} total={indexPages.length} className="" />
          ))}
        </div>
      </div>
      {/* Hidden but real index pages for combined PDF capture (must be in layout for html-to-image) */}
      <div style={{ position: 'absolute', left: -99999, top: 0, pointerEvents: 'none' }} aria-hidden>
        {indexPages.map((items, i) => (
          <div key={`exp-${i}`} data-export-index-page>
            <IndexPageRenderer data={{ ...index, direction: cover.direction, inkId: cover.inkId, paperId: cover.paperId, fontId: cover.fontId, customPrimary: cover.customPrimary, customAccent: cover.customAccent, customText: cover.customText, customPaper: cover.customPaper, useCustomColors: cover.useCustomColors, margin: cover.margin }} items={items} pageNum={i + 1} total={indexPages.length} />
          </div>
        ))}
      </div>

      {/* Gallery sheet */}
      <GlassBottomSheet open={galleryTarget === 'cover'} onClose={() => setGalleryTarget(null)} title={t(lang, 'fullGallery')} wide>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {COVER_TEMPLATES.map((tpl) => (
            <button key={tpl.id} onClick={() => { updateCover({ templateId: tpl.id }); setGalleryTarget(null); hapticLight(); }} className={`text-start rounded-2xl p-2 border ${cover.templateId === tpl.id ? 'border-brass/60 bg-brass/10' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5'}`}>
              <div className="aspect-[210/297] rounded-lg bg-[#eef1f4] overflow-hidden relative">
                <div style={{ transform: 'scale(0.16)', transformOrigin: 'top center', position: 'absolute', top: 6, left: '50%', marginLeft: '-105mm' }}>
                  <CoverTemplateRenderer data={{ ...cover, templateId: tpl.id }} />
                </div>
              </div>
              <div className="mt-2 text-xs font-bold text-oxford dark:text-ivory">{isAr ? tpl.nameAr : tpl.name}</div>
            </button>
          ))}
        </div>
      </GlassBottomSheet>

      {/* Print-only */}
      <div className="print-only">
        <CoverTemplateRenderer data={cover} />
      </div>
    </div>
  );
}
