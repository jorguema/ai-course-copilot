import { ReactNode } from 'react';
import { Lightbulb, Info, AlertCircle } from 'lucide-react';

interface CalloutProps {
  type: 'info' | 'tip' | 'warning';
  title: string;
  children: ReactNode;
}

export function Callout({ type, title, children }: CalloutProps) {
  const iconMap = {
    info: Info,
    tip: Lightbulb,
    warning: AlertCircle,
  };

  const colorMap = {
    info: { bg: 'bg-violet-900/20', border: 'border-violet-700', icon: 'text-violet-400', title: 'text-violet-200' },
    tip: { bg: 'bg-violet-900/20', border: 'border-violet-700', icon: 'text-violet-400', title: 'text-violet-200' },
    warning: { bg: 'bg-zinc-900', border: 'border-zinc-700', icon: 'text-zinc-400', title: 'text-zinc-200' },
  };

  const Icon = iconMap[type];
  const colors = colorMap[type];

  return (
    <div className={`my-6 rounded-lg border ${colors.border} ${colors.bg} p-4`}>
      <div className="flex items-start gap-3">
        <Icon className={`mt-1 h-5 w-5 flex-shrink-0 ${colors.icon}`} />
        <div className="flex-1">
          <h3 className={`font-semibold ${colors.title}`}>{title}</h3>
          <div className="mt-2 text-sm text-zinc-300">{children}</div>
        </div>
      </div>
    </div>
  );
}
