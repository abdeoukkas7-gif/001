import { Ruler, FileStack, Palette, ArrowLeft, ArrowRight } from 'lucide-react';
import { GlassCard, GlassButton, SectionHeading } from '@/components/glass/Glass';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/i18n';
import { hapticLight } from '@/services/native';

export function PrintGuide() {
  const { lang, setTab } = useAppStore();
  const isAr = lang === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const cards = [
    {
      n: '01',
      icon: Ruler,
      title: t(lang, 'dimTitle'),
      body: t(lang, 'dimBody'),
      points: isAr
        ? ['A4: 210 × 297 مم (ثابت).', 'هامش آمن: 18–22 مم (داخلي للتجليد).', 'تجنّب وضع نص مهم قرب الحافة أقل من 12 مم.']
        : ['A4: 210 × 297 mm (fixed).', 'Safe margin: 18–22 mm (inner binding).', 'Keep critical text at least 12 mm from edges.'],
    },
    {
      n: '02',
      icon: FileStack,
      title: t(lang, 'paperTitle'),
      body: t(lang, 'paperBody'),
      points: isAr
        ? ['الغلاف: ورق مقوّى 220–250 جم.', 'الفهرس/الداخل: 90–100 جم.', 'الشعار: PNG شفاف أو SVG بدقة عالية.']
        : ['Cover: 220–250 gsm cardstock.', 'Index/inner: 90–100 gsm.', 'Crest: high-res transparent PNG or SVG.'],
    },
    {
      n: '03',
      icon: Palette,
      title: t(lang, 'pairTitle'),
      body: t(lang, 'pairBody'),
      points: isAr
        ? ['استخدم نفس الحبر والخط للغلاف والفهرس.', 'فعّل "افتح فهرسًا مطابقًا" لنقل التنسيق تلقائيًا.', 'ترقيم المقدمة روماني (أ، ب…) والمحتوى عربي (1،2…).']
        : ['Use the same ink and type for cover and index.', 'Use "Open Matched Index" to sync styling automatically.', 'Roman numerals for front matter; Arabic numbers for content.'],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title font-amiri">{t(lang, 'printGuide')}</h1>
        <p className="text-sm text-muted dark:text-white/60 mt-1 max-w-2xl">{t(lang, 'guideSub')}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <GlassCard key={c.n} className="!p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-2xl bg-brass/10 text-brass flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <span className="font-mono text-xs font-bold text-brass/70">{c.n}</span>
              </div>
              <h2 className="mt-4 text-lg font-bold text-oxford dark:text-ivory">{c.title}</h2>
              <p className="mt-2 text-sm text-muted dark:text-white/70 leading-7">{c.body}</p>
              <ul className="mt-4 space-y-2 flex-1">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-oxford/85 dark:text-white/80 leading-6">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brass shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard className="!p-5 md:!p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-oxford dark:text-ivory">{isAr ? 'جاهز للتطبيق؟' : 'Ready to apply?'}</h3>
            <p className="text-sm text-muted dark:text-white/65 mt-1">{isAr ? 'ابدأ بالغلاف ثم افتح الفهرس المطابق بنفس التنسيق.' : 'Start with the cover, then open a matched index with the same styling.'}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <GlassButton variant="primary" onClick={() => { hapticLight(); setTab('covers'); }}>
              {t(lang, 'openCoverStudio')} <Arrow size={15} />
            </GlassButton>
            <GlassButton variant="glass" onClick={() => { hapticLight(); setTab('index'); }}>
              {t(lang, 'openIndexStudio')} <Arrow size={15} />
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      <div className="glass rounded-glass p-4 text-xs text-muted dark:text-white/60 leading-7">
        <span className="font-semibold text-oxford dark:text-ivory">{isAr ? 'ملاحظة:' : 'Note:'} </span>
        {isAr
          ? 'المعاينة داخل التطبيق معزولة بخلفية ورقية ثابتة لضمان دقة التصدير. وضع الداكن يغيّر واجهة التطبيق فقط ولا يؤثر على صفحة A4.'
          : 'The in-app preview is isolated on a fixed paper background to ensure export accuracy. Dark mode affects only the app UI and never the A4 page.'}
      </div>
    </div>
  );
}
