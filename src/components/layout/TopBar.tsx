import { Moon, Sun, Languages, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { t } from '@/i18n';
import { hapticLight } from '@/services/native';

export function TopBar() {
  const { lang, setLang, darkMode, toggleDark, activeTab, setTab } = useAppStore();
  const isAr = lang === 'ar';

  const toggleLang = async () => {
    await hapticLight();
    setLang(isAr ? 'en' : 'ar');
  };

  const primaryCta = activeTab === 'index'
    ? { label: t(lang, 'openStudio'), tab: 'covers' as const }
    : { label: t(lang, 'buildIndex'), tab: 'index' as const };

  return (
    <header className="no-print fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-[max(8px,env(safe-area-inset-top,0px))]">
      <div className="mx-auto max-w-[1600px] glass-strong rounded-2xl px-3 sm:px-4 py-2.5 flex items-center justify-between gap-3">
        <button onClick={() => setTab('home')} className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-oxford to-[#1e3f63] flex items-center justify-center shadow-sm ring-1 ring-brass/30">
            <span className="text-brassSoft font-bold text-lg font-amiri leading-none">و</span>
          </div>
          <div className="min-w-0 text-start">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-oxford dark:text-ivory text-base leading-none tracking-tight">{t(lang, 'appName')}</span>
              <span className="hidden sm:inline text-[10px] font-mono text-brass/90 tracking-[0.18em] uppercase">Waraqa</span>
            </div>
            <p className="hidden md:block text-[10px] text-muted dark:text-white/55 truncate">{t(lang, 'appTag')}</p>
          </div>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => { hapticLight(); setTab(primaryCta.tab); }}
            className="hidden sm:inline-flex btn-primary !py-2 !px-3.5 !text-xs"
          >
            <Sparkles size={14} />
            <span>{primaryCta.label}</span>
          </button>

          <button
            onClick={toggleLang}
            className="glass-pill h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-oxford dark:text-ivory hover:brightness-105 transition"
            title={isAr ? 'English' : 'العربية'}
          >
            <Languages size={15} className="text-brass" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          <button
            onClick={() => { hapticLight(); toggleDark(); }}
            className="glass-pill w-9 h-9 inline-flex items-center justify-center text-oxford dark:text-ivory hover:brightness-105 transition"
            title={darkMode ? 'Light' : 'Dark'}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
