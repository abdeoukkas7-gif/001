import { Plus, X, FileText, Palette, ListTree, Settings2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/i18n';
import { hapticLight } from '@/services/native';

export function QuickJump() {
  const { lang, quickJumpOpen, setQuickJumpOpen, setTab, setCoverInspector, setIndexInspector } = useAppStore();
  const items = [
    { icon: FileText, label: t(lang, 'coverDetails'), action: () => { setTab('covers'); setCoverInspector('details'); } },
    { icon: Palette, label: t(lang, 'coverStyling'), action: () => { setTab('covers'); setCoverInspector('press'); } },
    { icon: ListTree, label: t(lang, 'indexHeadings'), action: () => { setTab('index'); setIndexInspector('headings'); } },
    { icon: Settings2, label: t(lang, 'indexStyling'), action: () => { setTab('index'); setIndexInspector('press'); } },
  ];

  return (
    <div className="no-print fixed z-[55] bottom-[92px] end-4 sm:end-6 flex flex-col items-end gap-2">
      {quickJumpOpen && (
        <div className="glass-strong rounded-2xl p-2 mb-1 flex flex-col gap-1 min-w-[190px] animate-in">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <button
                key={it.label}
                onClick={() => { hapticLight(); it.action(); setQuickJumpOpen(false); }}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-oxford dark:text-ivory hover:bg-oxford/5 dark:hover:bg-white/10 transition text-start"
              >
                <span className="w-7 h-7 rounded-lg bg-brass/10 text-brass flex items-center justify-center"><Icon size={15} /></span>
                <span className="font-medium">{it.label}</span>
              </button>
            );
          })}
        </div>
      )}
      <button
        onClick={() => { hapticLight(); setQuickJumpOpen(!quickJumpOpen); }}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-glassLg transition-all duration-300 ease-spring active:scale-95"
        style={{ background: 'linear-gradient(180deg, #caa85a, #b08d3b)', color: '#1a1a14' }}
        aria-label={t(lang, 'quickJump')}
      >
        {quickJumpOpen ? <X size={22} /> : <Plus size={24} />}
      </button>
    </div>
  );
}
