import { forwardRef } from 'react';
import type { CoverData } from '@/types';
import { FONTS } from '@/data/catalog';
import { resolveCoverColors } from '@/store/useAppStore';

interface Props {
  data: CoverData;
  scale?: number;
  showShadow?: boolean;
}

function fontFamily(id: string) {
  return FONTS.find((f) => f.id === id)?.family || "'Amiri', serif";
}

function frameBorder(style: CoverData['frameStyle'], color: string, accent: string) {
  switch (style) {
    case 'hairline': return { border: `1px solid ${color}` };
    case 'double': return { border: `3px double ${color}` };
    case 'topBottom': return { borderTop: `3px solid ${color}`, borderBottom: `3px solid ${color}` };
    case 'dashed': return { border: `1.5px dashed ${accent}` };
    case 'corners': return { border: `1px solid ${color}22` };
    default: return {};
  }
}

function Corners({ color }: { color: string }) {
  const common: React.CSSProperties = { position: 'absolute', width: 28, height: 28, borderColor: color };
  return (
    <>
      <span style={{ ...common, top: 14, insetInlineStart: 14, borderTop: `2px solid ${color}`, borderInlineStart: `2px solid ${color}` }} />
      <span style={{ ...common, top: 14, insetInlineEnd: 14, borderTop: `2px solid ${color}`, borderInlineEnd: `2px solid ${color}` }} />
      <span style={{ ...common, bottom: 14, insetInlineStart: 14, borderBottom: `2px solid ${color}`, borderInlineStart: `2px solid ${color}` }} />
      <span style={{ ...common, bottom: 14, insetInlineEnd: 14, borderBottom: `2px solid ${color}`, borderInlineEnd: `2px solid ${color}` }} />
    </>
  );
}

function Crest({ data, color }: { data: CoverData; color: string }) {
  if (!data.logoDataUrl) {
    return (
      <div style={{ width: 78 * (data.logoScale / 100), height: 78 * (data.logoScale / 100), borderRadius: '50%', border: `1.5px solid ${color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color, fontSize: 10, letterSpacing: 1, opacity: 0.75, margin: '0 auto' }}>
        LOGO
      </div>
    );
  }
  return (
    <img
      src={data.logoDataUrl}
      alt="logo"
      style={{
        width: 90 * (data.logoScale / 100),
        height: 90 * (data.logoScale / 100),
        objectFit: 'contain',
        display: 'block',
        transform: `translate(${data.logoOffsetX}px, ${data.logoOffsetY}px)`,
        margin: data.logoPosition === 'center' ? '0 auto' : undefined,
        marginInlineStart: data.logoPosition === 'right' ? 'auto' : data.logoPosition === 'left' ? 0 : undefined,
        marginInlineEnd: data.logoPosition === 'left' ? 'auto' : data.logoPosition === 'right' ? 0 : undefined,
      }}
    />
  );
}

function RepublicHeader({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  if (!data.showRepublicHeader) return null;
  return (
    <div style={{ textAlign: 'center', color: c.text, fontSize: Math.max(10, data.bodySize - 2), lineHeight: 1.8 }}>
      <div style={{ fontWeight: 700 }}>{data.republicTop}</div>
      <div style={{ fontWeight: 500 }}>{data.republicSecond}</div>
    </div>
  );
}

function MetaBlock({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ textAlign: data.align, color: c.text, fontSize: data.bodySize, lineHeight: 1.9 }}>
      {data.university && <div style={{ fontWeight: 700, fontSize: data.bodySize + 1 }}>{data.university}</div>}
      {data.faculty && <div>{data.faculty}</div>}
      {data.department && <div style={{ color: c.muted }}>{data.department}</div>}
    </div>
  );
}

function TitleBlock({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ textAlign: data.align, margin: `${data.spacing}px 0` }}>
      <div style={{ display: 'inline-block', padding: '6px 18px', border: `1px solid ${c.accent}88`, color: c.primary, fontSize: Math.max(11, data.bodySize - 1), fontWeight: 700, letterSpacing: 0.5, marginBottom: data.spacing, background: `${c.accent}0D` }}>
        {data.documentType}
      </div>
      <h1 style={{ margin: `${data.spacing * 0.6}px 0 0`, fontSize: data.titleSize, lineHeight: 1.45, color: c.primary, fontWeight: 700 }}>
        {data.title}
      </h1>
      {data.subtitle && <p style={{ margin: `${data.spacing * 0.6}px 0 0`, fontSize: Math.max(12, data.bodySize + 1), color: c.muted, lineHeight: 1.8 }}>{data.subtitle}</p>}
    </div>
  );
}

function PeopleBlock({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  const students = data.students.filter((s) => s.name.trim());
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginTop: data.spacing, fontSize: data.bodySize, color: c.text, flexWrap: 'wrap' }}>
      <div style={{ minWidth: 160 }}>
        <div style={{ color: c.accent, fontWeight: 700, marginBottom: 8, fontSize: data.bodySize - 1 }}>{data.direction === 'rtl' ? 'إعداد الطلبة' : 'Prepared by'}</div>
        {students.map((s) => <div key={s.id} style={{ marginBottom: 4, fontWeight: 600 }}>{s.name}</div>)}
      </div>
      <div style={{ minWidth: 160, textAlign: data.direction === 'rtl' ? 'left' : 'right' }}>
        <div style={{ color: c.accent, fontWeight: 700, marginBottom: 8, fontSize: data.bodySize - 1 }}>{data.supervisorLabel}</div>
        <div style={{ fontWeight: 600 }}>{data.supervisorName}</div>
      </div>
    </div>
  );
}

function YearBlock({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ textAlign: 'center', marginTop: data.spacing * 1.2, color: c.primary, fontWeight: 700, fontSize: data.bodySize + 1 }}>
      <span style={{ display: 'inline-block', padding: '6px 18px', borderTop: `1px solid ${c.accent}88`, borderBottom: `1px solid ${c.accent}88` }}>
        {data.direction === 'rtl' ? `السنة الجامعية: ${data.academicYear}` : `Academic Year: ${data.academicYear}`}
      </span>
    </div>
  );
}

/* ---------- Template Layouts ---------- */
function RoyalHeritage({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: '10mm', ...frameBorder(data.frameStyle === 'none' ? 'double' : data.frameStyle, c.primary, c.accent), pointerEvents: 'none' }} />
      {data.frameStyle === 'corners' && <Corners color={c.accent} />}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <RepublicHeader data={data} c={c} />
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)`, margin: `${data.spacing}px 0` }} />
          <div style={{ display: 'flex', justifyContent: data.logoPosition === 'center' ? 'center' : 'flex-start', marginBottom: data.spacing }}>
            <Crest data={data} color={c.accent} />
          </div>
          <MetaBlock data={data} c={c} />
        </div>
        <div style={{ padding: `${data.spacing}px 0` }}>
          <TitleBlock data={data} c={c} />
        </div>
        <div>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${c.accent}88, transparent)`, marginBottom: data.spacing }} />
          <PeopleBlock data={data} c={c} />
          <YearBlock data={data} c={c} />
        </div>
      </div>
    </div>
  );
}

function LuxurySpine({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ height: '100%', display: 'flex', position: 'relative' }}>
      <div style={{ width: 18, background: `linear-gradient(180deg, ${c.primary}, ${c.primary}dd)`, position: 'relative', flexShrink: 0 }}>
        <div style={{ position: 'absolute', top: 0, bottom: 0, insetInlineStart: 5, width: 2, background: c.accent }} />
      </div>
      <div style={{ flex: 1, padding: `${data.margin}mm`, paddingInlineStart: `calc(${data.margin}mm - 4mm)`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: '10mm', insetInlineStart: '6mm', ...frameBorder(data.frameStyle, c.primary, c.accent), pointerEvents: 'none' }} />
        {data.frameStyle === 'corners' && <Corners color={c.accent} />}
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
            <div style={{ flex: 1 }}><RepublicHeader data={data} c={c} /></div>
            <Crest data={data} color={c.accent} />
          </div>
          <div style={{ marginTop: data.spacing * 1.2 }}><MetaBlock data={data} c={c} /></div>
        </div>
        <div style={{ position: 'relative', paddingInlineStart: 18, borderInlineStart: `4px solid ${c.accent}` }}>
          <TitleBlock data={data} c={c} />
        </div>
        <div style={{ position: 'relative' }}>
          <PeopleBlock data={data} c={c} />
          <YearBlock data={data} c={c} />
        </div>
      </div>
    </div>
  );
}

function AndalusiManuscript({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ height: '100%', padding: `${data.margin}mm`, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ position: 'absolute', inset: '8mm', border: `1px solid ${c.accent}66`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: '12mm', border: `1px solid ${c.primary}55`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 16, left: 16, right: 16, height: 24, background: `radial-gradient(circle at 12px 12px, ${c.accent}55 2px, transparent 2px)`, backgroundSize: '24px 24px', opacity: 0.25 }} />
      <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, height: 24, background: `radial-gradient(circle at 12px 12px, ${c.accent}55 2px, transparent 2px)`, backgroundSize: '24px 24px', opacity: 0.25 }} />
      <div style={{ position: 'relative' }}>
        <RepublicHeader data={data} c={c} />
        <div style={{ margin: `${data.spacing}px auto`, width: 120, height: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ flex: 1, height: 1, background: c.accent }} /><span style={{ width: 8, height: 8, transform: 'rotate(45deg)', background: c.accent }} /><span style={{ flex: 1, height: 1, background: c.accent }} />
        </div>
        <div style={{ textAlign: 'center', marginBottom: data.spacing }}><Crest data={data} color={c.accent} /></div>
        <MetaBlock data={data} c={c} />
      </div>
      <div style={{ position: 'relative', padding: `${data.spacing}px ${data.spacing * 0.5}px`, background: `${c.primary}06`, borderTop: `1px solid ${c.accent}55`, borderBottom: `1px solid ${c.accent}55` }}>
        <TitleBlock data={data} c={c} />
      </div>
      <div style={{ position: 'relative' }}>
        <PeopleBlock data={data} c={c} />
        <YearBlock data={data} c={c} />
      </div>
    </div>
  );
}

function InstitutionalCrest({ data, c }: { data: CoverData; c: ReturnType<typeof resolveCoverColors> }) {
  return (
    <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: c.primary }} />
      <div style={{ position: 'absolute', top: 10, left: 0, right: 0, height: 3, background: c.accent }} />
      <div style={{ position: 'absolute', inset: '14mm', top: '18mm', ...frameBorder(data.frameStyle === 'none' ? 'hairline' : data.frameStyle, c.primary, c.accent), pointerEvents: 'none' }} />
      {data.frameStyle === 'corners' && <Corners color={c.accent} />}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: 10 }}>
        <div style={{ textAlign: 'center' }}>
          <RepublicHeader data={data} c={c} />
          <div style={{ margin: `${data.spacing}px auto` }}><Crest data={data} color={c.accent} /></div>
          <MetaBlock data={data} c={c} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 60, height: 3, background: c.accent, margin: `0 auto ${data.spacing}px` }} />
          <TitleBlock data={data} c={c} />
          <div style={{ width: 60, height: 3, background: c.accent, margin: `${data.spacing}px auto 0` }} />
        </div>
        <div>
          <PeopleBlock data={data} c={c} />
          <YearBlock data={data} c={c} />
        </div>
      </div>
    </div>
  );
}
