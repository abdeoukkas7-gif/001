import type { CoverData } from '@/types';
import { resolveCoverColors } from '@/store/useAppStore';

type C = ReturnType<typeof resolveCoverColors>;

function Crest({ data, color, size = 90 }: { data: CoverData; color: string; size?: number }) {
  const s = size * (data.logoScale / 100);
  if (!data.logoDataUrl) {
    return <div style={{ width: s, height: s, borderRadius: '50%', border: `1.5px solid ${color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontSize: 10, opacity: 0.7, margin: data.logoPosition === 'center' ? '0 auto' : undefined }}>LOGO</div>;
  }
  return <img src={data.logoDataUrl} alt="logo" style={{ width: s, height: s, objectFit: 'contain', display: 'block', transform: `translate(${data.logoOffsetX}px, ${data.logoOffsetY}px)`, margin: data.logoPosition === 'center' ? '0 auto' : undefined, marginInlineStart: data.logoPosition === 'right' ? 'auto' : data.logoPosition === 'left' ? 0 : undefined, marginInlineEnd: data.logoPosition === 'left' ? 'auto' : data.logoPosition === 'right' ? 0 : undefined }} />;
}

function RH({ data, c }: { data: CoverData; c: C }) {
  if (!data.showRepublicHeader) return null;
  return <div style={{ textAlign: 'center', fontSize: Math.max(10, data.bodySize - 2), lineHeight: 1.8 }}><div style={{ fontWeight: 700 }}>{data.republicTop}</div><div>{data.republicSecond}</div></div>;
}
function Meta({ data, c, align }: { data: CoverData; c: C; align?: any }) {
  const a = align || data.align;
  return <div style={{ textAlign: a, fontSize: data.bodySize, lineHeight: 1.9, color: c.text }}>
    {data.university && <div style={{ fontWeight: 700, fontSize: data.bodySize + 1, color: c.primary }}>{data.university}</div>}
    {data.faculty && <div>{data.faculty}</div>}
    {data.department && <div style={{ color: c.muted }}>{data.department}</div>}
  </div>;
}
function Title({ data, c, align }: { data: CoverData; c: C; align?: any }) {
  const a = align || data.align;
  return <div style={{ textAlign: a, margin: `${data.spacing}px 0` }}>
    <div style={{ display: 'inline-block', padding: '6px 18px', border: `1px solid ${c.accent}88`, color: c.primary, fontSize: Math.max(11, data.bodySize - 1), fontWeight: 700, background: `${c.accent}0D`, marginBottom: data.spacing * 0.6 }}>{data.documentType}</div>
    <h1 style={{ margin: `${data.spacing * 0.5}px 0 0`, fontSize: data.titleSize, lineHeight: 1.45, color: c.primary, fontWeight: 700 }}>{data.title}</h1>
    {data.subtitle && <p style={{ margin: `${data.spacing * 0.5}px 0 0`, fontSize: Math.max(12, data.bodySize + 1), color: c.muted, lineHeight: 1.8 }}>{data.subtitle}</p>}
  </div>;
}
function People({ data, c }: { data: CoverData; c: C }) {
  const students = data.students.filter(s => s.name.trim());
  return <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginTop: data.spacing, fontSize: data.bodySize, color: c.text }}>
    <div style={{ minWidth: 150 }}>
      <div style={{ color: c.accent, fontWeight: 700, marginBottom: 8, fontSize: data.bodySize - 1 }}>{data.direction === 'rtl' ? 'إعداد الطلبة' : 'Prepared by'}</div>
      {students.map(s => <div key={s.id} style={{ marginBottom: 4, fontWeight: 600 }}>{s.name}</div>)}
    </div>
    <div style={{ minWidth: 150, textAlign: data.direction === 'rtl' ? 'left' : 'right' }}>
      <div style={{ color: c.accent, fontWeight: 700, marginBottom: 8, fontSize: data.bodySize - 1 }}>{data.supervisorLabel}</div>
      <div style={{ fontWeight: 600 }}>{data.supervisorName}</div>
    </div>
  </div>;
}
function Year({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ textAlign: 'center', marginTop: data.spacing * 1.2, color: c.primary, fontWeight: 700, fontSize: data.bodySize + 1 }}>
    <span style={{ display: 'inline-block', padding: '6px 18px', borderTop: `1px solid ${c.accent}88`, borderBottom: `1px solid ${c.accent}88` }}>{data.direction === 'rtl' ? `السنة الجامعية: ${data.academicYear}` : `Academic Year: ${data.academicYear}`}</span>
  </div>;
}
function Frame({ data, c }: { data: CoverData; c: C }) {
  if (data.frameStyle === 'none') return null;
  const s: any = { position: 'absolute', inset: '10mm', pointerEvents: 'none' };
  if (data.frameStyle === 'hairline') s.border = `1px solid ${c.primary}`;
  if (data.frameStyle === 'double') s.border = `3px double ${c.primary}`;
  if (data.frameStyle === 'topBottom') { s.borderTop = `3px solid ${c.primary}`; s.borderBottom = `3px solid ${c.primary}`; s.insetInlineStart = '14mm'; s.insetInlineEnd = '14mm'; }
  if (data.frameStyle === 'dashed') s.border = `1.5px dashed ${c.accent}`;
  if (data.frameStyle === 'corners') s.border = `1px solid ${c.primary}18`;
  return <div style={s} />;
}
function Corners({ c }: { c: C }) {
  const b = (x: any) => ({ position: 'absolute', width: 26, height: 26, ...x } as any);
  return <>
    <span style={b({ top: 14, insetInlineStart: 14, borderTop: `2px solid ${c.accent}`, borderInlineStart: `2px solid ${c.accent}` })} />
    <span style={b({ top: 14, insetInlineEnd: 14, borderTop: `2px solid ${c.accent}`, borderInlineEnd: `2px solid ${c.accent}` })} />
    <span style={b({ bottom: 14, insetInlineStart: 14, borderBottom: `2px solid ${c.accent}`, borderInlineStart: `2px solid ${c.accent}` })} />
    <span style={b({ bottom: 14, insetInlineEnd: 14, borderBottom: `2px solid ${c.accent}`, borderInlineEnd: `2px solid ${c.accent}` })} />
  </>;
}

/* Templates */
export function TplRoyalHeritage({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
    <Frame data={{...data, frameStyle: data.frameStyle === 'none' ? 'double' : data.frameStyle}} c={c} />
    {data.frameStyle === 'corners' && <Corners c={c} />}
    <div style={{ position: 'relative' }}>
      <RH data={data} c={c} />
      <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)`, margin: `${data.spacing}px 0` }} />
      <div style={{ marginBottom: data.spacing }}><Crest data={data} color={c.accent} /></div>
      <Meta data={data} c={c} />
    </div>
    <div style={{ position: 'relative' }}><Title data={data} c={c} /></div>
    <div style={{ position: 'relative' }}>
      <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${c.accent}88, transparent)`, marginBottom: data.spacing }} />
      <People data={data} c={c} />
      <Year data={data} c={c} />
    </div>
  </div>;
}

export function TplLuxurySpine({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', display: 'flex', position: 'relative' }}>
    <div style={{ width: 18, background: c.primary, flexShrink: 0, position: 'relative' }}><div style={{ position: 'absolute', top: 0, bottom: 0, insetInlineStart: 5, width: 2, background: c.accent }} /></div>
    <div style={{ flex: 1, padding: `${data.margin}mm`, paddingInlineStart: `calc(${data.margin}mm - 4mm)`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
      <Frame data={data} c={c} />{data.frameStyle === 'corners' && <Corners c={c} />}
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ flex: 1 }}><RH data={data} c={c} /></div>
          <Crest data={data} color={c.accent} size={78} />
        </div>
        <div style={{ marginTop: data.spacing * 1.2 }}><Meta data={data} c={c} /></div>
      </div>
      <div style={{ position: 'relative', paddingInlineStart: 18, borderInlineStart: `4px solid ${c.accent}` }}><Title data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div>
      <div style={{ position: 'relative' }}><People data={data} c={c} /><Year data={data} c={c} /></div>
    </div>
  </div>;
}

export function TplAndalusi({ data, c }: { data: CoverData; c: C }) {
  const pat = `radial-gradient(circle at 12px 12px, ${c.accent}55 2px, transparent 2px)`;
  return <div style={{ height: '100%', padding: `${data.margin}mm`, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div style={{ position: 'absolute', inset: '8mm', border: `1px solid ${c.accent}66` }} />
    <div style={{ position: 'absolute', inset: '12mm', border: `1px solid ${c.primary}44` }} />
    <div style={{ position: 'absolute', top: 18, left: 24, right: 24, height: 24, backgroundImage: pat, backgroundSize: '24px 24px', opacity: 0.25 }} />
    <div style={{ position: 'absolute', bottom: 18, left: 24, right: 24, height: 24, backgroundImage: pat, backgroundSize: '24px 24px', opacity: 0.25 }} />
    <div style={{ position: 'relative' }}>
      <RH data={data} c={c} />
      <div style={{ margin: `${data.spacing}px auto`, width: 140, display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ flex: 1, height: 1, background: c.accent }} /><span style={{ width: 8, height: 8, transform: 'rotate(45deg)', background: c.accent }} /><span style={{ flex: 1, height: 1, background: c.accent }} /></div>
      <div style={{ textAlign: 'center', marginBottom: data.spacing }}><Crest data={data} color={c.accent} /></div>
      <Meta data={data} c={c} />
    </div>
    <div style={{ position: 'relative', padding: `${data.spacing}px 8px`, background: `${c.primary}05`, borderTop: `1px solid ${c.accent}55`, borderBottom: `1px solid ${c.accent}55` }}><Title data={data} c={c} /></div>
    <div style={{ position: 'relative' }}><People data={data} c={c} /><Year data={data} c={c} /></div>
  </div>;
}

export function TplInstitutionalCrest({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 10, background: c.primary }} />
    <div style={{ position: 'absolute', top: 10, left: 0, right: 0, height: 3, background: c.accent }} />
    <Frame data={{...data, frameStyle: data.frameStyle === 'none' ? 'hairline' : data.frameStyle}} c={c} />{data.frameStyle === 'corners' && <Corners c={c} />}
    <div style={{ position: 'relative', paddingTop: 14, textAlign: 'center' }}>
      <RH data={data} c={c} />
      <div style={{ margin: `${data.spacing}px auto` }}><Crest data={data} color={c.accent} size={100} /></div>
      <Meta data={data} c={c} align="center" />
    </div>
    <div style={{ position: 'relative', textAlign: 'center' }}>
      <div style={{ width: 60, height: 3, background: c.accent, margin: `0 auto ${data.spacing}px` }} />
      <Title data={data} c={c} align="center" />
      <div style={{ width: 60, height: 3, background: c.accent, margin: `${data.spacing}px auto 0` }} />
    </div>
    <div style={{ position: 'relative' }}><People data={data} c={c} /><Year data={data} c={c} /></div>
  </div>;
}

export function TplMonolithSplit({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', display: 'grid', gridTemplateColumns: data.direction === 'rtl' ? '1fr 38%' : '38% 1fr', position: 'relative' }}>
    <div style={{ padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', order: data.direction === 'rtl' ? 1 : 2 }}>
      <div><RH data={data} c={c} /><div style={{ marginTop: data.spacing }}><Meta data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div></div>
      <div style={{ paddingInlineStart: 16, borderInlineStart: `5px solid ${c.accent}` }}><Title data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div>
      <div><People data={data} c={c} /><Year data={data} c={c} /></div>
    </div>
    <div style={{ background: c.primary, color: '#f7f3ea', padding: `${data.margin}mm 10mm`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', order: data.direction === 'rtl' ? 2 : 1 }}>
      <div style={{ width: '100%', height: 4, background: c.accent, marginTop: 20 }} />
      <div style={{ textAlign: 'center' }}>
        <Crest data={data} color={c.accent} size={110} />
        <div style={{ marginTop: 24, fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', color: c.accent, fontWeight: 700 }}>{data.documentType}</div>
      </div>
      <div style={{ textAlign: 'center', fontSize: data.bodySize + 2, fontWeight: 700, lineHeight: 1.8 }}>
        <div style={{ width: 40, height: 2, background: c.accent, margin: '0 auto 16px' }} />
        {data.academicYear}
      </div>
    </div>
  </div>;
}

export function TplFacultyDossier({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', position: 'relative' }}>
    <Frame data={{...data, frameStyle: data.frameStyle === 'none' ? 'hairline' : data.frameStyle}} c={c} />{data.frameStyle === 'corners' && <Corners c={c} />}
    <div style={{ position: 'relative', display: 'flex', gap: 16, alignItems: 'flex-start', borderBottom: `2px solid ${c.primary}`, paddingBottom: data.spacing }}>
      <Crest data={data} color={c.accent} size={78} />
      <div style={{ flex: 1 }}>
        <RH data={data} c={c} />
        <div style={{ marginTop: 8 }}><Meta data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div>
      </div>
    </div>
    <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: `${data.spacing * 1.5}px 0` }}>
      <div style={{ background: `${c.primary}06`, borderInlineStart: `6px solid ${c.primary}`, padding: `${data.spacing}px ${data.spacing}px` }}>
        <div style={{ color: c.accent, fontWeight: 700, fontSize: data.bodySize, marginBottom: 8 }}>{data.documentType}</div>
        <h1 style={{ margin: 0, fontSize: data.titleSize, lineHeight: 1.45, color: c.primary, fontWeight: 700 }}>{data.title}</h1>
        {data.subtitle && <p style={{ margin: `${data.spacing * 0.5}px 0 0`, fontSize: data.bodySize + 1, color: c.muted }}>{data.subtitle}</p>}
      </div>
    </div>
    <div style={{ position: 'relative', borderTop: `1px solid ${c.accent}66`, paddingTop: data.spacing }}>
      <People data={data} c={c} />
      <Year data={data} c={c} />
    </div>
  </div>;
}

export function TplPureMinimalist({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin + 4}mm`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
    <div style={{ position: 'relative' }}>
      <div style={{ textAlign: data.align, marginBottom: data.spacing * 2 }}>
        <Crest data={data} color={c.accent} size={72} />
      </div>
      <Meta data={data} c={c} />
    </div>
    <div style={{ position: 'relative', margin: `${data.spacing * 2}px 0` }}>
      <div style={{ fontSize: data.bodySize - 1, color: c.accent, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: data.spacing, textAlign: data.align }}>{data.documentType}</div>
      <h1 style={{ margin: 0, fontSize: data.titleSize + 4, lineHeight: 1.35, color: c.primary, fontWeight: 700, textAlign: data.align, maxWidth: '95%' }}>{data.title}</h1>
      {data.subtitle && <p style={{ margin: `${data.spacing}px 0 0`, fontSize: data.bodySize + 1, color: c.muted, lineHeight: 1.9, textAlign: data.align }}>{data.subtitle}</p>}
    </div>
    <div style={{ position: 'relative' }}>
      <div style={{ width: 40, height: 2, background: c.accent, marginBottom: data.spacing }} />
      <People data={data} c={c} />
      <div style={{ marginTop: data.spacing * 1.5, fontSize: data.bodySize, color: c.muted, fontWeight: 600 }}>{data.academicYear}</div>
    </div>
  </div>;
}

export function TplEditorialMonograph({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', position: 'relative' }}>
    <div style={{ position: 'absolute', top: `${data.margin}mm`, bottom: `${data.margin}mm`, insetInlineStart: `calc(${data.margin}mm + 10px)`, width: 1, background: `${c.primary}22` }} />
    <div style={{ position: 'relative', paddingInlineStart: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ fontSize: data.bodySize - 1, color: c.muted, lineHeight: 1.8, maxWidth: '70%' }}>
            {data.showRepublicHeader && <><div>{data.republicTop}</div><div>{data.republicSecond}</div></>}
          </div>
          <Crest data={data} color={c.accent} size={68} />
        </div>
        <div style={{ marginTop: data.spacing * 1.5 }}><Meta data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div>
      </div>
      <div>
        <div style={{ fontSize: data.bodySize, color: c.accent, fontWeight: 700, marginBottom: 10 }}>{data.documentType}</div>
        <h1 style={{ margin: 0, fontSize: data.titleSize + 2, lineHeight: 1.3, color: c.primary, fontWeight: 700, maxWidth: '92%' }}>{data.title}</h1>
        {data.subtitle && <p style={{ margin: `${data.spacing}px 0 0`, fontSize: data.bodySize + 2, color: c.text, lineHeight: 1.8, maxWidth: '85%' }}>{data.subtitle}</p>}
      </div>
      <div>
        <div style={{ height: 1, background: c.primary, marginBottom: data.spacing, opacity: 0.25 }} />
        <People data={data} c={c} />
        <div style={{ marginTop: data.spacing, fontSize: data.bodySize, color: c.muted }}>{data.academicYear}</div>
      </div>
    </div>
  </div>;
}

export function TplArchitecturalAtelier({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div style={{ position: 'absolute', top: '12mm', insetInlineEnd: '12mm', width: 120, height: 120, borderTop: `1px solid ${c.accent}`, borderInlineEnd: `1px solid ${c.accent}` }} />
    <div style={{ position: 'absolute', bottom: '12mm', insetInlineStart: '12mm', width: 120, height: 120, borderBottom: `1px solid ${c.accent}`, borderInlineStart: `1px solid ${c.accent}` }} />
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ maxWidth: '72%' }}><RH data={data} c={c} /><div style={{ marginTop: 10 }}><Meta data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div></div>
        <Crest data={data} color={c.accent} size={74} />
      </div>
    </div>
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: data.spacing }}>
        <span style={{ width: 28, height: 1, background: c.accent }} />
        <span style={{ fontSize: data.bodySize - 1, color: c.accent, fontWeight: 700, letterSpacing: 2 }}>{data.documentType}</span>
      </div>
      <h1 style={{ margin: 0, fontSize: data.titleSize, lineHeight: 1.4, color: c.primary, fontWeight: 700, maxWidth: '90%' }}>{data.title}</h1>
      {data.subtitle && <p style={{ margin: `${data.spacing * 0.6}px 0 0`, color: c.muted, fontSize: data.bodySize + 1, lineHeight: 1.8, maxWidth: '80%' }}>{data.subtitle}</p>}
    </div>
    <div style={{ position: 'relative' }}><People data={data} c={c} /><Year data={data} c={c} /></div>
  </div>;
}

export function TplScholarlyBroadsheet({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', position: 'relative' }}>
    <div style={{ borderBottom: `4px double ${c.primary}`, paddingBottom: data.spacing, marginBottom: data.spacing }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
        <div style={{ flex: 1 }}><Meta data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div>
        <div style={{ textAlign: 'center' }}><Crest data={data} color={c.accent} size={70} /></div>
      </div>
      {data.showRepublicHeader && <div style={{ marginTop: 10, fontSize: data.bodySize - 2, color: c.muted, textAlign: 'center' }}>{data.republicTop} — {data.republicSecond}</div>}
    </div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center', padding: `${data.spacing}px 0` }}>
      <div style={{ fontSize: data.bodySize, fontWeight: 700, color: c.accent, marginBottom: data.spacing, textTransform: 'uppercase', letterSpacing: 2 }}>{data.documentType}</div>
      <h1 style={{ margin: 0, fontSize: data.titleSize + 2, lineHeight: 1.35, color: c.primary, fontWeight: 800 }}>{data.title}</h1>
      {data.subtitle && <p style={{ margin: `${data.spacing}px auto 0`, maxWidth: '85%', fontSize: data.bodySize + 1, color: c.muted, lineHeight: 1.8 }}>{data.subtitle}</p>}
    </div>
    <div style={{ borderTop: `4px double ${c.primary}`, paddingTop: data.spacing }}>
      <People data={data} c={c} />
      <Year data={data} c={c} />
    </div>
  </div>;
}

export function TplMinimalHorizon({ data, c }: { data: CoverData; c: C }) {
  return <div style={{ height: '100%', padding: `${data.margin}mm`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
        <div><RH data={data} c={c} /></div>
        <Crest data={data} color={c.accent} size={64} />
      </div>
      <div style={{ marginTop: data.spacing * 1.5 }}><Meta data={data} c={c} align={data.direction === 'rtl' ? 'right' : 'left'} /></div>
    </div>
    <div style={{ position: 'relative' }}>
      <div style={{ height: 1, background: `linear-gradient(90deg, ${c.accent}, ${c.accent}22)`, marginBottom: data.spacing * 1.5, width: '100%' }} />
      <div style={{ fontSize: data.bodySize - 1, color: c.accent, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>{data.documentType}</div>
      <h1 style={{ margin: 0, fontSize: data.titleSize, lineHeight: 1.45, color: c.primary, fontWeight: 700, maxWidth: '92%' }}>{data.title}</h1>
      {data.subtitle && <p style={{ margin: `${data.spacing * 0.6}px 0 0`, fontSize: data.bodySize + 1, color: c.muted, lineHeight: 1.8 }}>{data.subtitle}</p>}
    </div>
    <div style={{ position: 'relative' }}>
      <div style={{ height: 1, background: `linear-gradient(90deg, ${c.accent}22, ${c.accent})`, marginBottom: data.spacing * 1.2, width: '100%' }} />
      <People data={data} c={c} />
      <Year data={data} c={c} />
    </div>
  </div>;
}
