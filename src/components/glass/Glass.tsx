import React from 'react';
import { clsx } from 'clsx';

export function GlassCard({ className, children, onClick, padded = true }: { className?: string; children: React.ReactNode; onClick?: () => void; padded?: boolean }) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'glass rounded-glass transition-all duration-300 ease-spring',
        padded && 'p-4 md:p-5',
        onClick && 'cursor-pointer active:scale-[0.99] hover:shadow-glassLg',
        className
      )}
    >
      {children}
    </div>
  );
}

export function GlassButton({
  children, onClick, className, variant = 'glass', title, disabled, type = 'button',
}: {
  children: React.ReactNode; onClick?: () => void; className?: string; variant?: 'glass' | 'primary' | 'brass' | 'ghost'; title?: string; disabled?: boolean; type?: 'button' | 'submit';
}) {
  const base = {
    glass: 'btn-glass',
    primary: 'btn-primary',
    brass: 'btn-brass',
    ghost: 'inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-oxford/80 hover:bg-white/50 dark:text-white/80 dark:hover:bg-white/10 transition active:scale-[0.98]',
  }[variant];
  return (
    <button type={type} title={title} disabled={disabled} onClick={onClick} className={clsx(base, disabled && 'opacity-50 pointer-events-none', className)}>
      {children}
    </button>
  );
}

export function GlassSegmentedControl<T extends string>({
  value, onChange, options, className, size = 'md',
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: React.ReactNode }[];
  className?: string;
  size?: 'sm' | 'md';
}) {
  const idx = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <div className={clsx('glass-pill relative flex rounded-2xl p-1', className)}>
      <span
        className="absolute top-1 bottom-1 rounded-xl bg-white shadow-sm transition-all duration-300 ease-spring dark:bg-white/15"
        style={{ width: `calc((100% - 8px) / ${options.length})`, insetInlineStart: `calc(4px + ${idx} * ((100% - 8px) / ${options.length}))` }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={clsx(
            'relative z-10 flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl font-medium transition-colors duration-200',
            size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm',
            o.value === value ? 'text-oxford dark:text-white' : 'text-oxford/60 hover:text-oxford dark:text-white/60 dark:hover:text-white'
          )}
        >
          {o.icon}
          <span className="truncate">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export function GlassBottomSheet({
  open, onClose, title, children, wide = false,
}: {
  open: boolean; onClose: () => void; title?: string; children: React.ReactNode; wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sheet-overlay">
      <button className="absolute inset-0 bg-[#0f1a2a]/35 backdrop-blur-[2px]" onClick={onClose} aria-label="close" />
      <div className={clsx('sheet-panel glass-strong relative w-full rounded-t-[28px] border-b-0 max-h-[88vh] overflow-hidden flex flex-col', wide ? 'max-w-5xl' : 'max-w-2xl')}>
        <div className="flex justify-center pt-3 pb-1">
          <span className="h-1.5 w-12 rounded-full bg-oxford/15 dark:bg-white/20" />
        </div>
        {title && (
          <div className="flex items-center justify-between px-5 pb-3 border-b border-oxford/5 dark:border-white/10">
            <h3 className="text-base font-bold text-oxford dark:text-ivory">{title}</h3>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-oxford/5 dark:bg-white/10 text-oxford/70 dark:text-white/70 flex items-center justify-center hover:bg-oxford/10">✕</button>
          </div>
        )}
        <div className="overflow-y-auto px-5 py-4 safe-bottom">{children}</div>
      </div>
    </div>
  );
}

export function GlassSlider({
  label, value, onChange, min, max, step = 1, suffix,
}: {
  label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; suffix?: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1.5">
        <span className="label mb-0">{label}</span>
        <span className="text-[11px] font-mono text-oxford/60 dark:text-white/60 tabular-nums">{value}{suffix || ''}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
    </label>
  );
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted dark:text-white/60">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
