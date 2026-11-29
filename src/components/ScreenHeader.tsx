import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../AppContext';

export function ScreenHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  const { back, t } = useApp();
  return (
    <div className="bg-forest-900 text-white px-5 pt-5 pb-6 rounded-b-3xl sticky top-0 z-20 shadow-soft">
      <div className="flex items-center gap-3">
        <button
          onClick={back}
          aria-label={t.common.back}
          className="p-2 -ml-1 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold leading-tight">{title}</h1>
          {subtitle && <p className="text-xs text-forest-100 leading-snug">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
