import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavItem {
  title: string;
  href: string;
}

interface PageNavProps {
  previousLesson?: NavItem;
  nextLesson?: NavItem;
}

export function PageNav({ previousLesson, nextLesson }: PageNavProps) {
  if (!previousLesson && !nextLesson) {
    return null;
  }

  return (
    <nav className="mt-12 flex items-center justify-between border-t border-zinc-800 pt-8">
      {previousLesson ? (
        <Link
          to={previousLesson.href}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100 transition-colors"
        >
          <ChevronLeft size={20} />
          <div>
            <div className="text-xs text-zinc-500">Previous</div>
            <div className="font-medium">{previousLesson.title}</div>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {nextLesson ? (
        <Link
          to={nextLesson.href}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100 transition-colors"
        >
          <div className="text-right">
            <div className="text-xs text-zinc-500">Next</div>
            <div className="font-medium">{nextLesson.title}</div>
          </div>
          <ChevronRight size={20} />
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
