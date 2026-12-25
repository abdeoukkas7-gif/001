import { forwardRef, useMemo } from 'react';
import type { IndexData, IndexItem } from '@/types';
import { FONTS } from '@/data/catalog';
import { resolveIndexColors } from '@/store/useAppStore';

interface Props { data: IndexData; }

function fontFamily(id: string) {
  return FONTS.find((f) => f.id === id)?.family || "'Amiri', serif";
}

function leaderChar(style: IndexData['leaderStyle']) {
  if (style === 'dots') return '.';
  if (style === 'dashes') return '–';
  return ' ';
}

function paginate(items: IndexItem[], data: IndexData): IndexItem[][] {
  // Estimate rows per page. A4 height 297mm, margins top/bottom in mm.
  const pageH = 297 - data.margin * 2;
  const headerH = 28; // mm approx for title block
  const availableFirst = pageH - headerH;
  const availableNext = pageH - 10;
  const lineMm = (data.fontSize * 0.3528) * data.lineSpacing * 1.25; // pt->mm approx
  const rowsFirst = Math.max(6, Math.floor(availableFirst / lineMm));
  const rowsNext = Math.max(8, Math.floor(availableNext / lineMm));

  const pages: IndexItem[][] = [];
  let current: IndexItem[] = [];
  let cap = rowsFirst;
  let used = 0;
  for (const item of items) {
    const weight = item.level === 1 ? 1.35 : 1;
    if (used + weight > cap && current.length > 0) {
      pages.push(current);
      current = [];
      used = 0;
      cap = rowsNext;
    }
    current.push(item);
    used += weight;
  }
  if (current.length > 0 || pages.length === 0) pages.push(current);
  return pages;
}

function Row({ item, data, c }: { item: IndexItem; data: IndexData; c: ReturnType<typeof resolveIndexColors> }) {
  const indent = (item.level - 1) * (data.direction === 'rtl' ? 18 : 18);
  const isChapter = item.level === 1;
  const size = isChapter ? data.fontSize + 1 : item.level === 2 ? data.fontSize : data.fontSize - 0.5;
  const weight = isChapter ? 700 : item.level === 2 ? 600 : 400;
  const leader = leaderChar(data.leaderStyle);
  const showLeader = data.showPageNumbers && data.leaderStyle !== 'space';
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 8,
        paddingInlineStart: indent,
        marginBottom: isChapter ? 8 : 4,
        marginTop: isChapter ? 10 : 0,
        fontSize: size,
        fontWeight: weight,
        color: isChapter ? c.primary : c.text,
      }}
    >
      {item.prefix && <span style={{ minWidth: isChapter ? 72 : 48, color: isChapter ? c.accent : c.muted, fontWeight: 700, flexShrink: 0 }}>{item.prefix}</span>}
      <span style={{ flexShrink: 0, maxWidth: '70%' }}>{item.title}</span>
      {data.showPageNumbers && (
        <>
          <span style={{ flex: 1, borderBottom: showLeader ? `1px ${data.leaderStyle === 'dashes' ? 'dashed' : 'dotted'} ${c.muted}55` : 'none', height: 1, alignSelf: 'center', marginInline: 6, minWidth: 12, transform: showLeader ? 'translateY(2px)' : undefined }} />
          <span style={{ minWidth: 28, textAlign: 'center', color: c.primary, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{item.page}</span>
        </>
      )}
    </div>
  );
}

function TemplateFrame({ data, c, children, pageNum, total }: { data: IndexData; c: ReturnType<typeof resolveIndexColors>; children: React.ReactNode; pageNum: number; total: number }) {
  const t = data.templateId;
  const pad = `${data.margin}mm`;
  const base: React.CSSProperties = { height: '100%', padding: pad, position: 'relative', display: 'flex', flexDirection: 'column' };

  const Header = () => (
    <div style={{ marginBottom: 18, paddingBottom: 10, borderBottom: `1px solid ${c.accent}55` }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ textAlign: t === 'royal-centered' || t === 'double-framed' ? 'center' : (data.direction === 'rtl' ? 'right' : 'left'), flex: 1 }}>
          {t === 'luxury-spine-index' && <div style={{ width: 40, height: 3, background: c.accent, marginBottom: 10 }} />}
          <h1 style={{ margin: 0, fontSize: data.fontSize + 12, color: c.primary, fontWeight: 800, letterSpacing: 0.2 }}>{data.title || (data.direction === 'rtl' ? 'فهرس المحتويات' : 'Table of Contents')}</h1>
          {data.subtitle && <div style={{ marginTop: 6, fontSize: data.fontSize - 1, color: c.muted }}>{data.subtitle}</div>}
        </div>
        {total > 1 && <div style={{ fontSize: data.fontSize - 2, color: c.muted, fontWeight: 600 }}>{pageNum}/{total}</div>}
      </div>
      {data.showColumnHeaders && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: data.fontSize - 2, color: c.accent, fontWeight: 700 }}>
          <span>{data.direction === 'rtl' ? 'الموضوع' : 'Subject'}</span>
          {data.showPageNumbers && <span>{data.direction === 'rtl' ? 'الصفحة' : 'Page'}</span>}
        </div>
      )}
    </div>
  );

  const outer = { ...base } as React.CSSProperties;
  let innerStyle: React.CSSProperties = { position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' };
  let decorations: React.ReactNode = null;

  if (t === 'royal-centered') {
    outer.textAlign = 'initial';
    decorations = <div style={{ position: 'absolute', inset: '10mm', border: `1.5px double ${c.primary}55`, pointerEvents: 'none' }} />;
  } else if (t === 'double-framed') {
    decorations = <>
      <div style={{ position: 'absolute', inset: '8mm', border: `2px solid ${c.primary}55`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: '11mm', border: `1px solid ${c.accent}66`, pointerEvents: 'none' }} />
    </>;
  } else if (t === 'luxury-spine-index') {
    outer.paddingInlineStart = `calc(${data.margin}mm + 8mm)`;
    decorations = <div style={{ position: 'absolute', top: 0, bottom: 0, insetInlineStart: 0, width: 14, background: c.primary }}><div style={{ position: 'absolute', top: 0, bottom: 0, insetInlineStart: 4, width: 2, background: c.accent }} /></div>;
  } else if (t === 'boxed-chapter-cards') {
    innerStyle = { ...innerStyle, gap: 0 };
  } else if (t === 'chapter-bands') {
    // handled in rows
  } else if (t === 'numbered-pillars') {
    decorations = <div style={{ position: 'absolute', top: `${data.margin}mm`, bottom: `${data.margin}mm`, insetInlineStart: `calc(${data.margin}mm + 26px)`, width: 2, background: `${c.accent}33` }} />;
  } else if (t === 'structured-ledger') {
    decorations = <div style={{ position: 'absolute', inset: '10mm', border: `1px solid ${c.primary}22`, pointerEvents: 'none' }} />;
  }

  return (
    <div style={outer}>
      {decorations}
      <div style={innerStyle}>
        <Header />
        <div style={{ flex: 1 }}>{children}</div>
        <div style={{ marginTop: 14, paddingTop: 8, borderTop: `1px solid ${c.accent}33`, display: 'flex', justifyContent: 'space-between', fontSize: data.fontSize - 2, color: c.muted }}>
          <span>{data.direction === 'rtl' ? 'ورقة' : 'Waraqa'}</span>
          <span>{pageNum}</span>
        </div>
      </div>
    </div>
  );
}

export const IndexPageRenderer = forwardRef<HTMLDivElement, { data: IndexData; items: IndexItem[]; pageNum: number; total: number; className?: string }>(
  ({ data, items, pageNum, total, className }, ref) => {
    const c = resolveIndexColors(data);
    const font = fontFamily(data.fontId);
    const t = data.templateId;

    return (
      <div ref={ref} className={`a4-sheet ${className || ''}`} style={{ width: '210mm', minHeight: '297mm', background: c.paper, color: c.text, fontFamily: font, direction: data.direction }} data-a4-sheet="index">
        <TemplateFrame data={data} c={c} pageNum={pageNum} total={total}>
          <div>
            {items.map((item) => {
              if (t === 'boxed-chapter-cards' && item.level === 1) {
                return (
                  <div key={item.id} style={{ border: `1px solid ${c.primary}22`, borderInlineStart: `4px solid ${c.accent}`, padding: '8px 10px', marginBottom: 8, background: `${c.primary}03`, borderRadius: 4 }}>
                    <Row item={item} data={data} c={c} />
                  </div>
                );
              }
              if (t === 'chapter-bands' && item.level === 1) {
                return (
                  <div key={item.id} style={{ background: `${c.primary}08`, padding: '6px 10px', marginBottom: 6, borderRadius: 4 }}>
                    <Row item={item} data={{ ...data }} c={c} />
                  </div>
                );
              }
              if (t === 'hierarchical-tree') {
                return (
                  <div key={item.id} style={{ borderInlineStart: item.level > 1 ? `1px solid ${c.accent}44` : 'none', marginInlineStart: item.level > 1 ? (item.level - 1) * 10 : 0, paddingInlineStart: item.level > 1 ? 10 : 0 }}>
                    <Row item={item} data={{ ...data }} c={c} />
                  </div>
                );
              }
              if (t === 'structured-ledger') {
                return (
                  <div key={item.id} style={{ borderBottom: `1px solid ${c.primary}10`, padding: '2px 0' }}>
                    <Row item={item} data={data} c={c} />
                  </div>
                );
              }
              return <Row key={item.id} item={item} data={data} c={c} />;
            })}
            {items.length === 0 && (
              <div style={{ padding: '30mm 0', textAlign: 'center', color: c.muted, fontSize: data.fontSize }}>
                {data.direction === 'rtl' ? 'أضف عناوين الفهرس من لوحة التحرير.' : 'Add index headings from the editor panel.'}
              </div>
            )}
          </div>
        </TemplateFrame>
      </div>
    );
  }
);
IndexPageRenderer.displayName = 'IndexPageRenderer';

export const IndexPreview = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const pages = useMemo(() => paginate(data.items, data), [data]);
  return (
    <div ref={ref} className="flex flex-col gap-8">
      {pages.map((items, i) => (
        <IndexPageRenderer key={i} data={data} items={items} pageNum={i + 1} total={pages.length} />
      ))}
    </div>
  );
});
IndexPreview.displayName = 'IndexPreview';

export function useIndexPages(data: IndexData) {
  return useMemo(() => paginate(data.items, data), [data]);
}
