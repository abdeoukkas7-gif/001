import { useAppStore } from '@/store/useAppStore';

export function ToastHost() {
  const toast = useAppStore((s) => s.toast);
  if (!toast) return null;
  return (
    <div className="no-print fixed z-[90] bottom-28 left-1/2 -translate-x-1/2 pointer-events-none">
      <div className="glass-strong rounded-2xl px-4 py-2.5 text-sm font-medium text-oxford dark:text-ivory shadow-glassLg animate-in">
        {toast}
      </div>
    </div>
  );
}
