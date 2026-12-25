import { forwardRef } from 'react';
import type { CoverData } from '@/types';
import { FONTS } from '@/data/catalog';
import { resolveCoverColors } from '@/store/useAppStore';
import {
  TplRoyalHeritage, TplLuxurySpine, TplAndalusi, TplInstitutionalCrest, TplMonolithSplit,
  TplFacultyDossier, TplPureMinimalist, TplEditorialMonograph, TplArchitecturalAtelier,
  TplScholarlyBroadsheet, TplMinimalHorizon
} from './CoverPreviewTemplates';

export const CoverTemplateRenderer = forwardRef<HTMLDivElement, { data: CoverData; className?: string }>(({ data, className }, ref) => {
  const c = resolveCoverColors(data);
  const font = FONTS.find((f) => f.id === data.fontId)?.family || "'Amiri', serif";
  const common = { width: '210mm', minHeight: '297mm', background: c.paper, color: c.text, fontFamily: font, direction: data.direction } as React.CSSProperties;

  const map: Record<string, React.ReactNode> = {
    'royal-heritage': <TplRoyalHeritage data={data} c={c} />,
    'luxury-spine': <TplLuxurySpine data={data} c={c} />,
    'andalusi-manuscript': <TplAndalusi data={data} c={c} />,
    'institutional-crest': <TplInstitutionalCrest data={data} c={c} />,
    'monolith-split': <TplMonolithSplit data={data} c={c} />,
    'faculty-dossier': <TplFacultyDossier data={data} c={c} />,
    'pure-minimalist': <TplPureMinimalist data={data} c={c} />,
    'editorial-monograph': <TplEditorialMonograph data={data} c={c} />,
    'architectural-atelier': <TplArchitecturalAtelier data={data} c={c} />,
    'scholarly-broadsheet': <TplScholarlyBroadsheet data={data} c={c} />,
    'minimal-horizon': <TplMinimalHorizon data={data} c={c} />,
  };

  return (
    <div ref={ref} className={`a4-sheet ${className || ''}`} style={common} data-a4-sheet="cover">
      {map[data.templateId] || map['royal-heritage']}
    </div>
  );
});
CoverTemplateRenderer.displayName = 'CoverTemplateRenderer';
