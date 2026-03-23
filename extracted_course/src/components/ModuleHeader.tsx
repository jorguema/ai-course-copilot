import { ReactNode } from 'react';

interface ModuleHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
}

export function ModuleHeader({ title, subtitle, description }: ModuleHeaderProps) {
  return (
    <section className="mb-12">
      <h1 className="text-4xl font-bold text-zinc-50">{title}</h1>
      {subtitle && <p className="mt-2 text-xl text-zinc-400">{subtitle}</p>}
      {description && <p className="mt-4 text-base text-zinc-300">{description}</p>}
    </section>
  );
}
