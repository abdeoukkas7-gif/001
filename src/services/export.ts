import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak } from 'docx';
import { saveBlobFile, shareBlobFile } from './native';
import type { CoverData, IndexData } from '@/types';

async function waitFonts() {
  try { await (document as any).fonts?.ready; } catch {}
}

async function elementToPngDataUrl(el: HTMLElement, pixelRatio = 3): Promise<string> {
  await waitFonts();
  // ensure fonts/styles settle
  await new Promise((r) => setTimeout(r, 120));
  return toPng(el, {
    pixelRatio,
    cacheBust: true,
    backgroundColor: getComputedStyle(el).backgroundColor || '#ffffff',
    // include width/height to avoid cropping
    width: el.offsetWidth,
    height: el.offsetHeight,
    style: { transform: 'none', margin: '0' },
  });
}

function dataUrlToImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = dataUrl;
  });
}

export async function exportElementPng(el: HTMLElement, filename: string) {
  const dataUrl = await elementToPngDataUrl(el, 3);
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return saveBlobFile({ blob, filename, mimeType: 'image/png' });
}

export async function exportElementPdf(el: HTMLElement, filename: string) {
  const dataUrl = await elementToPngDataUrl(el, 3);
  const img = await dataUrlToImage(dataUrl);
  // A4 in mm
  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
  const pageW = 210;
  const pageH = 297;
  // The element is A4; fit full page
  pdf.addImage(dataUrl, 'PNG', 0, 0, pageW, pageH, undefined, 'FAST');
  const blob = pdf.output('blob');
  return saveBlobFile({ blob, filename, mimeType: 'application/pdf' });
}

export async function exportCombinedPdf(coverEl: HTMLElement, indexEls: HTMLElement[], filename: string) {
  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
  const pageW = 210;
  const pageH = 297;

  const coverUrl = await elementToPngDataUrl(coverEl, 3);
  pdf.addImage(coverUrl, 'PNG', 0, 0, pageW, pageH, undefined, 'FAST');

  for (const el of indexEls) {
    const url = await elementToPngDataUrl(el, 3);
    pdf.addPage('a4', 'p');
    pdf.addImage(url, 'PNG', 0, 0, pageW, pageH, undefined, 'FAST');
  }
  const blob = pdf.output('blob');
  return saveBlobFile({ blob, filename, mimeType: 'application/pdf' });
}

export async function shareElementPng(el: HTMLElement, filename: string, title: string) {
  const dataUrl = await elementToPngDataUrl(el, 2.5);
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return shareBlobFile({ blob, filename, mimeType: 'image/png', title });
}

export async function exportCoverDocx(cover: CoverData, filename: string) {
  const isRtl = cover.direction === 'rtl';
  const align = cover.align === 'center' ? AlignmentType.CENTER : (isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT);
  const children: Paragraph[] = [];

  const add = (text: string, opts: { size?: number; bold?: boolean; color?: string; spaceBefore?: number; spaceAfter?: number; align?: any; italics?: boolean } = {}) => {
    if (!text) return;
    children.push(new Paragraph({
      bidirectional: isRtl,
      alignment: opts.align ?? align,
      spacing: { before: opts.spaceBefore ?? 120, after: opts.spaceAfter ?? 120 },
      children: [new TextRun({ text, bold: opts.bold, italics: opts.italics, size: (opts.size ?? 24), color: (opts.color || '1a2433').replace('#', ''), font: { name: 'Arial' }, rightToLeft: isRtl })],
    }));
  };

  if (cover.showRepublicHeader) {
    add(cover.republicTop, { size: 22, bold: true, align: AlignmentType.CENTER, spaceAfter: 60 });
    add(cover.republicSecond, { size: 22, align: AlignmentType.CENTER, spaceAfter: 200 });
  }
  add(cover.university, { size: 28, bold: true, align: AlignmentType.CENTER });
  add(cover.faculty, { size: 24, align: AlignmentType.CENTER });
  add(cover.department, { size: 22, align: AlignmentType.CENTER, color: '555555', spaceAfter: 300 });
  add(cover.documentType, { size: 24, bold: true, align: AlignmentType.CENTER, color: '8a6a2f', spaceBefore: 200, spaceAfter: 200 });
  add(cover.title, { size: 44, bold: true, align: AlignmentType.CENTER, color: '10243e', spaceBefore: 240, spaceAfter: 200 });
  if (cover.subtitle) add(cover.subtitle, { size: 24, align: AlignmentType.CENTER, color: '666666', spaceAfter: 400 });

  const students = cover.students.filter(s => s.name.trim());
  add(isRtl ? 'إعداد الطلبة:' : 'Prepared by:', { size: 22, bold: true, color: '8a6a2f', spaceBefore: 300, spaceAfter: 80, align: isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT });
  students.forEach(s => add(s.name, { size: 24, bold: true, spaceAfter: 60, align: isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT }));
  add(cover.supervisorLabel + ':', { size: 22, bold: true, color: '8a6a2f', spaceBefore: 200, spaceAfter: 80, align: isRtl ? AlignmentType.LEFT : AlignmentType.RIGHT });
  add(cover.supervisorName, { size: 24, bold: true, spaceAfter: 60, align: isRtl ? AlignmentType.LEFT : AlignmentType.RIGHT });
  add((isRtl ? 'السنة الجامعية: ' : 'Academic Year: ') + cover.academicYear, { size: 24, bold: true, align: AlignmentType.CENTER, spaceBefore: 500 });

  const doc = new Document({
    sections: [{
      properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      children,
    }],
  });
  const blob = await Packer.toBlob(doc);
  return saveBlobFile({ blob, filename, mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

export async function exportIndexDocx(index: IndexData, filename: string) {
  const isRtl = index.direction === 'rtl';
  const children: Paragraph[] = [];
  children.push(new Paragraph({
    bidirectional: isRtl,
    alignment: AlignmentType.CENTER,
    spacing: { after: 300 },
    children: [new TextRun({ text: index.title || (isRtl ? 'فهرس المحتويات' : 'Table of Contents'), bold: true, size: 36, color: '10243e', font: { name: 'Arial' }, rightToLeft: isRtl })],
  }));
  if (index.subtitle) {
    children.push(new Paragraph({ bidirectional: isRtl, alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [new TextRun({ text: index.subtitle, size: 22, color: '666666', font: { name: 'Arial' }, rightToLeft: isRtl })] }));
  }
  for (const item of index.items) {
    const indent = (item.level - 1) * 360;
    const label = [item.prefix, item.title].filter(Boolean).join('  ');
    const line = index.showPageNumbers ? `${label}${leader(item.level)}${item.page || ''}` : label;
    children.push(new Paragraph({
      bidirectional: isRtl,
      alignment: isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT,
      indent: isRtl ? { right: indent } : { left: indent },
      spacing: { after: 100, line: Math.round(index.lineSpacing * 240) },
      children: [new TextRun({ text: line, size: Math.round(index.fontSize * 2), bold: item.level === 1, color: item.level === 1 ? '10243e' : '333333', font: { name: 'Arial' }, rightToLeft: isRtl })],
    }));
  }
  const doc = new Document({ sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children }] });
  const blob = await Packer.toBlob(doc);
  return saveBlobFile({ blob, filename, mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

function leader(level: number) {
  return level === 1 ? '  ...  ' : '  . . .  ';
}
