import { useMemo, useRef, useState } from 'react';
import { Download, FileDown, Image as ImageIcon, Share2, Printer, Plus, Trash2, ArrowUp, ArrowDown, IndentIncrease, IndentDecrease, GripVertical, Wand2 } from 'lucide-react';
import { GlassCard, GlassSegmentedControl, GlassSlider, GlassBottomSheet, GlassButton } from '@/components/glass/Glass';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/i18n';
import { INDEX_TEMPLATES, INK_PRESETS, PAPER_TINTS, FONTS } from '@/data/catalog';
import { IndexPageRenderer, useIndexPages } from '@/components/index/IndexPreview';
import { exportElementPdf, exportElementPng, exportCombinedPdf, shareElementPng, exportIndexDocx } from '@/services/export';
import { hapticLight, hapticMedium } from '@/services/native';
import type { IndexInspectorTab } from '@/types';

export function IndexStudio() {
  const { lang, cover, index, indexPane, setIndexPane, indexInspector, setIndexInspector, updateIndex, resetIndexStyle, loadIndexSample, addIndexItem, updateIndexItem, removeIndexItem, moveIndexItem, indentIndexItem, autoNumberIndex, clearIndex, reorderIndex, showToast: toast, galleryTarget, setGalleryTarget } = useAppStore();
  const isAr = lang === 'ar';
  const [zoom, setZoom] = useState(0.58);
  const [busy, setBusy] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const pages = useIndexPages(index);
  const filenameBase = (index.title || (isAr ? 'فهرس' : 'index')).slice(0, 40).replace(/[\\/:*?"<>|]/g, '-').trim() || 'waraqa-index';

  const run = async (kind: string, fn: () => Promise<any>) => {
    try { setBusy(kind); await fn(); toast(t(lang, 'exportReady')); } catch (e) { console.error(e); toast(t(lang, 'exportFailed')); } finally { setBusy(null); }
  };

  const getIndexExportNodes = () => Array.from(document.querySelectorAll('[data-export-index-only]')) as HTMLElement[];

  const doPdf = () => run('pdf', async () => {
    await hapticMedium();
    const nodes = getIndexExportNodes();
    if (nodes.length === 0) return;
    if (nodes.length === 1) await exportElementPdf(nodes[0], `${filenameBase}.pdf`);
    else {
      // export as combined multi-page pdf using cover-like helper
      const { default: jsPDF } = await import('jspdf');
      const { toPng } = await import('html-to-image');
      await (document as any).fonts?.ready;
      const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
      for (let i = 0; i < nodes.length; i++) {
        const url = await toPng(nodes[i], { pixelRatio: 3, cacheBust: true, backgroundColor: getComputedStyle(nodes[i]).backgroundColor || '#fff', width: nodes[i].offsetWidth, height: nodes[i].offsetHeight, style: { transform: 'none', margin: '0' } });
        if (i > 0) pdf.addPage('a4', 'p');
        pdf.addImage(url, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
      }
      const blob = pdf.output('blob');
      const { saveBlobFile } = await import('@/services/native');
      await saveBlobFile({ blob, filename: `${filenameBase}.pdf`, mimeType: 'application/pdf' });
    }
  });

  const doPng = () => run('png', async () => {
    await hapticMedium();
    const nodes = getIndexExportNodes();
    if (nodes[0]) await exportElementPng(nodes[0], `${filenameBase}.png`);
  });

  const doDocx = () => run('docx', async () => { await hapticMedium(); await exportIndexDocx(index, `${filenameBase}.docx`); });
  const doShare = () => run('share', async () => { await hapticLight(); const nodes = getIndexExportNodes(); if (nodes[0]) await shareElementPng(nodes[0], `${filenameBase}.png`, index.title || 'Waraqa Index'); });
  const doPrint = async () => { await hapticLight(); window.print(); };

  const onDragStart = (id: string) => setDragId(id);
  const onDragOver = (e: React.DragEvent, overId: string) => {
    e.preventDefault();
    if (!dragId || dragId === overId) return;
    const from = index.items.findIndex((i) => i.id === dragId);
    const to = index.items.findIndex((i) => i.id === overId);
    if (from < 0 || to < 0) return;
    reorderIndex(from, to);
  };

  const presets: { key: any; label: string }[] = [
    { key: 'intro', label: t(lang, 'addIntro') },
    { key: 'chapter', label: t(lang, 'addChapter') },
    { key: 'section', label: t(lang, 'addSection') },
    { key: 'subsection', label: t(lang, 'addSubsection') },
    { key: 'subitem', label: t(lang, 'addSubItem') },
    { key: 'conclusion', label: t(lang, 'addConclusion') },
    { key: 'references', label: t(lang, 'addReferences') },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h1 className="section-title font-amiri">{t(lang, 'indexStudio')}</h1>
          <p className="text-sm text-muted dark:text-white/60 mt-1">{isAr ? 'ابنِ فهرسًا أكاديميًا منسقًا مع ترقيم تلقائي وتقسيم صفحات.' : 'Build a structured academic index with auto-numbering and pagination.'}</p>
        </div>
        <div className="glass-pill rounded-2xl px-4 py-2 text-xs text-muted dark:text-white/65 self-start">
          <span className="font-semibold text-oxford dark:text-ivory">{index.items.length}</span> {isAr ? 'عنصر' : 'items'} · <span className="font-semibold text-oxford dark:text-ivory">{pages.length}</span> {t(lang, 'pages')}
        </div>
      </div>

      <div className="lg:hidden no-print">
        <GlassSegmentedControl
          value={indexPane}
          onChange={(v) => { hapticLight(); setIndexPane(v); }}
          options={[
            { value: 'editor', label: t(lang, 'designDetails') },
            { value: 'preview', label: t(lang, 'livePreview') },
          ]}
        />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-4 items-start">
        {/* Editor */}
        <div className={`${indexPane === 'preview' ? 'hidden lg:block' : 'block'} no-print`}>
          <GlassCard className="!p-3 md:!p-4">
            <div className="flex gap-1.5 overflow-x-auto pb-1 mb-4">
              {(['templates', 'headings', 'press'] as IndexInspectorTab[]).map((tab) => (
                <button key={tab} onClick={() => { hapticLight(); setIndexInspector(tab); }} className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition ${indexInspector === tab ? 'bg-oxford text-ivory shadow-sm' : 'bg-white/50 dark:bg-white/5 text-oxford/70 dark:text-white/70 hover:bg-white/80'}`}>
                  {t(lang, tab)}
                </button>
              ))}
            </div>

            {indexInspector === 'templates' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[60vh] overflow-auto pr-1">
                  {INDEX_TEMPLATES.map((tpl) => {
                    const active = index.templateId === tpl.id;
                    return (
                      <button key={tpl.id} onClick={() => { hapticLight(); updateIndex({ templateId: tpl.id }); }} className={`text-start rounded-2xl p-2 border transition ${active ? 'border-brass/60 bg-brass/10 shadow-sm' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5 hover:bg-white/70'}`}>
                        <div className="aspect-[210/297] rounded-lg bg-[#eef1f4] dark:bg-[#0f1722] overflow-hidden relative border border-oxford/5 dark:border-white/10">
                          <div style={{ transform: 'scale(0.16)', transformOrigin: 'top center', position: 'absolute', top: 6, left: '50%', marginLeft: '-105mm' }}>
                            <IndexPageRenderer data={{ ...index, templateId: tpl.id }} items={index.items.slice(0, 10)} pageNum={1} total={1} />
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
                <button onClick={() => setGalleryTarget('index')} className="text-sm font-semibold text-brass hover:underline">{t(lang, 'fullGallery')}</button>
              </div>
            )}

            {indexInspector === 'headings' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <GlassButton variant="glass" className="!py-2 !px-3 text-xs" onClick={() => { hapticLight(); loadIndexSample(); toast(t(lang, 'sampleLoaded')); }}><Wand2 size={14} className="text-brass" />{t(lang, 'loadIndexSample')}</GlassButton>
                  <GlassButton variant="glass" className="!py-2 !px-3 text-xs" onClick={() => { hapticLight(); autoNumberIndex(); }}># {t(lang, 'autoNumber')}</GlassButton>
                  <GlassButton variant="glass" className="!py-2 !px-3 text-xs !text-red-700 dark:!text-red-300" onClick={() => { hapticLight(); clearIndex(); }}><Trash2 size={14} />{t(lang, 'clearAll')}</GlassButton>
                </div>

                <div className="flex flex-wrap gap-2">
                  {presets.map((p) => (
                    <button key={p.key} onClick={() => { hapticLight(); addIndexItem(p.key); }} className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-brass/10 text-brass hover:bg-brass/20 transition">
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 max-h-[52vh] overflow-auto pr-1">
                  {index.items.map((item, idx) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={() => onDragStart(item.id)}
                      onDragOver={(e) => onDragOver(e, item.id)}
                      onDragEnd={() => setDragId(null)}
                      className={`rounded-2xl border p-2.5 bg-white/55 dark:bg-white/5 ${dragId === item.id ? 'border-brass/60 shadow-sm' : 'border-oxford/10 dark:border-white/10'}`}
                      style={{ marginInlineStart: (item.level - 1) * 14 }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="cursor-grab text-oxford/35 dark:text-white/30 touch-none" title={t(lang, 'drag')}><GripVertical size={16} /></span>
                        <select
                          value={item.level}
                          onChange={(e) => updateIndexItem(item.id, { level: Number(e.target.value) as 1|2|3 })}
                          className="glass-input !w-[74px] !py-2 !px-2 text-xs"
                        >
                          <option value={1}>{isAr ? 'رئيسي' : 'L1'}</option>
                          <option value={2}>{isAr ? 'فرعي' : 'L2'}</option>
                          <option value={3}>{isAr ? 'فرع فرعي' : 'L3'}</option>
                        </select>
                        <input className="glass-input !w-[92px] !py-2 text-xs" value={item.prefix} placeholder={isAr ? 'الرمز' : 'Prefix'} onChange={(e) => updateIndexItem(item.id, { prefix: e.target.value })} />
                        <input className="glass-input flex-1 !py-2 text-sm min-w-0" value={item.title} placeholder={isAr ? 'عنوان...' : 'Title...'} onChange={(e) => updateIndexItem(item.id, { title: e.target.value })} />
                        <input className="glass-input !w-[72px] !py-2 text-xs text-center" value={item.page} placeholder={t(lang, 'page')} onChange={(e) => updateIndexItem(item.id, { page: e.target.value })} />
                      </div>
                      <div className="mt-2 flex items-center gap-1.5 justify-end">
                        <button onClick={() => indentIndexItem(item.id, -1)} className="w-8 h-8 rounded-lg bg-oxford/5 dark:bg-white/10 text-oxford/70 dark:text-white/70 flex items-center justify-center" title={t(lang, 'outdent')}><IndentDecrease size={14} /></button>
                        <button onClick={() => indentIndexItem(item.id, 1)} className="w-8 h-8 rounded-lg bg-oxford/5 dark:bg-white/10 text-oxford/70 dark:text-white/70 flex items-center justify-center" title={t(lang, 'indent')}><IndentIncrease size={14} /></button>
                        <button onClick={() => moveIndexItem(item.id, -1)} className="w-8 h-8 rounded-lg bg-oxford/5 dark:bg-white/10 text-oxford/70 dark:text-white/70 flex items-center justify-center"><ArrowUp size={14} /></button>
                        <button onClick={() => moveIndexItem(item.id, 1)} className="w-8 h-8 rounded-lg bg-oxford/5 dark:bg-white/10 text-oxford/70 dark:text-white/70 flex items-center justify-center"><ArrowDown size={14} /></button>
                        <button onClick={() => removeIndexItem(item.id)} className="w-8 h-8 rounded-lg bg-red-500/10 text-red-600 flex items-center justify-center"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                  {index.items.length === 0 && (
                    <div className="text-center py-10 text-sm text-muted dark:text-white/55 border border-dashed border-oxford/15 dark:border-white/15 rounded-2xl">
                      {isAr ? 'لا توجد عناصر. استخدم أزرار الإضافة أعلاه.' : 'No items yet. Use the add buttons above.'}
                    </div>
                  )}
                </div>
              </div>
            )}

            {indexInspector === 'press' && (
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="label">{t(lang, 'documentLang')}</span>
                    <div className="flex gap-2">
                      <button onClick={() => updateIndex({ direction: 'rtl' })} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border ${index.direction === 'rtl' ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{t(lang, 'arabicRTL')}</button>
                      <button onClick={() => updateIndex({ direction: 'ltr' })} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border ${index.direction === 'ltr' ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{t(lang, 'englishLTR')}</button>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 self-end pb-2">
                    <input type="checkbox" checked={index.showColumnHeaders} onChange={(e) => updateIndex({ showColumnHeaders: e.target.checked })} className="w-4 h-4 accent-[#b08d3b]" />
                    <span className="text-sm font-medium text-oxford dark:text-ivory">{t(lang, 'showHeaders')}</span>
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block"><span className="label">{t(lang, 'indexTitle')}</span><input className="glass-input" value={index.title} onChange={(e) => updateIndex({ title: e.target.value })} /></label>
                  <label className="block"><span className="label">{t(lang, 'indexSubtitle')}</span><input className="glass-input" value={index.subtitle} onChange={(e) => updateIndex({ subtitle: e.target.value })} /></label>
                </div>

                <div>
                  <span className="label">{t(lang, 'leaderStyle')}</span>
                  <div className="grid grid-cols-3 gap-2">
                    {([['dots', t(lang,'dots')], ['dashes', t(lang,'dashes')], ['space', t(lang,'space')]] as const).map(([v, label]) => (
                      <button key={v} onClick={() => updateIndex({ leaderStyle: v })} className={`py-2.5 rounded-xl text-sm font-semibold border ${index.leaderStyle === v ? 'bg-oxford text-ivory border-oxford' : 'bg-white/50 dark:bg-white/5 border-oxford/10 dark:border-white/10'}`}>{label}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="label">{t(lang, 'typeface')}</span>
                  <div className="grid grid-cols-2 gap-2">
                    {FONTS.map((f) => (
                      <button key={f.id} onClick={() => updateIndex({ fontId: f.id })} className={`px-3 py-2.5 rounded-xl border text-sm font-semibold transition ${index.fontId === f.id ? 'border-brass/60 bg-brass/10 text-oxford dark:text-brassSoft' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5 text-oxford/80 dark:text-white/75'}`} style={{ fontFamily: f.family }}>
                        {isAr ? f.nameAr : f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <GlassSlider label={t(lang, 'fontSize')} value={index.fontSize} min={11} max={20} onChange={(v) => updateIndex({ fontSize: v })} />
                  <GlassSlider label={t(lang, 'lineSpacing')} value={index.lineSpacing} min={1.2} max={2.4} step={0.1} onChange={(v) => updateIndex({ lineSpacing: v })} />
                  <GlassSlider label={t(lang, 'margins')} value={index.margin} min={10} max={30} onChange={(v) => updateIndex({ margin: v })} suffix="mm" />
                </div>

                <div>
                  <span className="label">{t(lang, 'inkPreset')}</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {INK_PRESETS.map((ink) => (
                      <button key={ink.id} onClick={() => updateIndex({ inkId: ink.id, useCustomColors: false })} className={`flex items-center gap-2 p-2.5 rounded-xl border text-start transition ${index.inkId === ink.id && !index.useCustomColors ? 'border-brass/60 bg-brass/10' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5'}`}>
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
                      <button key={p.id} onClick={() => updateIndex({ paperId: p.id, useCustomColors: false })} className={`rounded-xl border p-2 text-center transition ${index.paperId === p.id && !index.useCustomColors ? 'border-brass/60 ring-1 ring-brass/30' : 'border-oxford/10 dark:border-white/10'}`}>
                        <span className="block w-full h-8 rounded-lg border border-black/10 mb-1.5" style={{ background: p.color }} />
                        <span className="text-[10px] font-semibold text-oxford dark:text-ivory">{isAr ? p.nameAr : p.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 mb-2">
                    <input type="checkbox" checked={index.useCustomColors} onChange={(e) => updateIndex({ useCustomColors: e.target.checked })} className="accent-[#b08d3b]" />
                    <span className="label mb-0">{t(lang, 'customColors')}</span>
                  </label>
                  {index.useCustomColors && (
                    <div className="grid grid-cols-4 gap-2">
                      {([['customPrimary', t(lang, 'primary')], ['customAccent', t(lang, 'accent')], ['customText', t(lang, 'text')], ['customPaper', t(lang, 'paper')]] as const).map(([k, label]) => (
                        <label key={k} className="glass rounded-xl p-2 text-center">
                          <input type="color" value={(index as any)[k]} onChange={(e) => updateIndex({ [k]: e.target.value } as any)} className="w-full h-9 rounded-lg border-0 bg-transparent p-0" />
                          <span className="text-[10px] text-muted dark:text-white/60">{label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                <button onClick={() => { hapticLight(); resetIndexStyle(); }} className="text-sm font-semibold text-brass hover:underline">{t(lang, 'resetDefaults')}</button>
              </div>
            )}
          </GlassCard>
        </div>

        {/* Preview */}
        <div className={`${indexPane === 'editor' ? 'hidden lg:block' : 'block'}`}>
          <GlassCard className="!p-3 md:!p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 no-print">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-oxford dark:text-ivory">{t(lang, 'livePreview')}</span>
                <span className="text-[10px] px-2 py-1 rounded-full bg-brass/10 text-brass font-semibold">A4 · {pages.length} {t(lang, 'pages')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {[{ l: t(lang, 'fit'), v: 0.48 }, { l: '60%', v: 0.6 }, { l: '80%', v: 0.8 }].map((z) => (
                  <button key={z.l} onClick={() => setZoom(z.v)} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${Math.abs(zoom - z.v) < 0.02 ? 'bg-oxford text-ivory' : 'bg-white/60 dark:bg-white/5 text-oxford/70 dark:text-white/70'}`}>{z.l}</button>
                ))}
              </div>
            </div>

            <div className="overflow-auto rounded-2xl bg-[#e9edf2] dark:bg-[#0c121a] border border-oxford/10 dark:border-white/10 p-3 md:p-5 max-h-[78vh]">
              <div className="flex flex-col items-center gap-6">
                {pages.map((items, i) => (
                  <div key={i} className="a4-preview-wrap" style={{ width: 210 * 3.7795 * zoom, height: 297 * 3.7795 * zoom }}>
                    <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left', width: '210mm' }}>
                      <IndexPageRenderer data={index} items={items} pageNum={i + 1} total={pages.length} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 no-print">
              <button disabled={!!busy} onClick={doPdf} className="btn-primary !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><Download size={14} />{busy==='pdf'?'...':t(lang,'exportPdf')}</button>
              <button disabled={!!busy} onClick={doPng} className="btn-glass !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><ImageIcon size={14} />PNG</button>
              <button disabled={!!busy} onClick={doDocx} className="btn-glass !py-2.5 !px-3.5 !text-xs disabled:opacity-60">Word</button>
              <button disabled={!!busy} onClick={doShare} className="btn-glass !py-2.5 !px-3.5 !text-xs disabled:opacity-60"><Share2 size={14} />{t(lang,'share')}</button>
              <button onClick={doPrint} className="btn-glass !py-2.5 !px-3.5 !text-xs"><Printer size={14} />{t(lang,'print')}</button>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Hidden export pages */}
      <div style={{ position: 'absolute', left: -99999, top: 0, pointerEvents: 'none' }} aria-hidden>
        {pages.map((items, i) => (
          <div key={`ix-${i}`} data-export-index-only>
            <IndexPageRenderer data={index} items={items} pageNum={i + 1} total={pages.length} />
          </div>
        ))}
      </div>

      <GlassBottomSheet open={galleryTarget === 'index'} onClose={() => setGalleryTarget(null)} title={t(lang, 'fullGallery')} wide>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {INDEX_TEMPLATES.map((tpl) => (
            <button key={tpl.id} onClick={() => { updateIndex({ templateId: tpl.id }); setGalleryTarget(null); hapticLight(); }} className={`text-start rounded-2xl p-2 border ${index.templateId === tpl.id ? 'border-brass/60 bg-brass/10' : 'border-oxford/10 dark:border-white/10 bg-white/40 dark:bg-white/5'}`}>
              <div className="aspect-[210/297] rounded-lg bg-[#eef1f4] overflow-hidden relative">
                <div style={{ transform: 'scale(0.16)', transformOrigin: 'top center', position: 'absolute', top: 6, left: '50%', marginLeft: '-105mm' }}>
                  <IndexPageRenderer data={{ ...index, templateId: tpl.id }} items={index.items.slice(0, 10)} pageNum={1} total={1} />
                </div>
              </div>
              <div className="mt-2 text-xs font-bold text-oxford dark:text-ivory">{isAr ? tpl.nameAr : tpl.name}</div>
            </button>
          ))}
        </div>
      </GlassBottomSheet>

      <div className="print-only">
        {pages.map((items, i) => (
          <IndexPageRenderer key={i} data={index} items={items} pageNum={i + 1} total={pages.length} />
        ))}
      </div>
    </div>
  );
}
