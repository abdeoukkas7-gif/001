import { Home, FileText, ListTree, Printer } from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/i18n';
import type { TabId } from '@/types';
import { hapticLight } from '@/services/native';

const tabs: { id: TabId; icon: typeof Home; key: 'home' | 'covers' | 'index' | 'guide' }[] = [
  { id: 'home', icon: Home, key: 'home' },
  { id: 'covers', icon: FileText, key: 'covers' },
  { id: 'index', icon: ListTree, key: 'index' },
  { id: 'guide', icon: Printer, key: 'guide' },
];

export function BottomNav() {
  const { lang, activeTab, setTab } = useAppStore();
  const idx = tabs.findIndex((x) => x.id === activeTab);

  return (
    <nav className="no-print fixed bottom-0 inset-x-0 z-50 px-3 pb-[max(10px,env(safe-area-inset-bottom,0px))] pt-2 pointer-events-none">
      <div className="mx-auto max-w-lg glass-strong rounded-[26px] px-2 py-2 pointer-events-auto relative">
        <div className="relative flex">
          <span
            className="absolute top-1 bottom-1 rounded-2xl bg-oxford/[0.08] dark:bg-white/[0.10] border border-brass/20 shadow-sm transition-all duration-300 ease-spring"
            style={{ width: `calc((100% - 0px) / ${tabs.length})`, insetInlineStart: `calc(${idx} * ((100%) / ${tabs.length}))` }}
          />
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { hapticLight(); setTab(tab.id); }}
                className={clsx(
                  'relative z-10 flex-1 flex flex-col items-center gap-1 py-2.5 rounded-2xl transition-colors duration-200 min-w-0',
                  active ? 'text-oxford dark:text-brassSoft' : 'text-oxford/55 dark:text-white/55'
                )}
              >
                <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
                <span className={clsx('text-[10px] leading-none truncate max-w-full px-1', active ? 'font-bold' : 'font-medium')}>
                  {t(lang, tab.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
