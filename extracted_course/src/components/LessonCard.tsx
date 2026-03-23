import { Link } from 'react-router-dom';
import { Target } from 'lucide-react';

interface LessonCardProps {
  title: string;
  description: string;
  href: string;
}

export function LessonCard({ title, description, href }: LessonCardProps) {
  return (
    <Link
      to={href}
      className="flex items-start gap-4 rounded-lg border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-violet-700 hover:bg-zinc-800"
    >
      <div className="mt-1 flex-shrink-0">
        <Target className="h-5 w-5 text-violet-400" />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-zinc-100 hover:text-violet-300">{title}</h3>
        <p className="mt-2 text-sm text-zinc-400">{description}</p>
      </div>
    </Link>
  );
}
