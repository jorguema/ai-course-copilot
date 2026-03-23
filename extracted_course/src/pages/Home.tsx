import { MainLayout } from '../components/MainLayout';
import { ModuleHeader } from '../components/ModuleHeader';
import { LessonCard } from '../components/LessonCard';
import { modules } from '../data/navigation';

export default function Home() {
  return (
    <MainLayout>
      <ModuleHeader
        title="How to make a Tortilla de patata"
        subtitle="Master the traditional Spanish tortilla de patata step by step"
        description="Learn everything you need to know about preparing this iconic Spanish dish, from selecting the perfect potatoes to the final golden flip. This course guides both beginner cooks and culinary enthusiasts through each stage with expert techniques and traditional methods."
      />

      <section className="mb-16">
        <p className="text-zinc-300 leading-relaxed">
          The tortilla de patata, or Spanish potato omelette, is a beloved staple of Spanish cuisine. Despite its simple ingredients—potatoes, eggs, olive oil, and salt—creating a perfect tortilla requires understanding key techniques and having patience. This course breaks down the entire process into manageable modules, helping you master each essential skill.
        </p>
        <p className="mt-4 text-zinc-300 leading-relaxed">
          Whether you're a home cook wanting to impress your family, a culinary student studying Spanish cuisine, or a food enthusiast exploring traditional recipes, you'll find detailed guidance on ingredient selection, cooking techniques, and the subtleties that separate a good tortilla from an exceptional one.
        </p>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-bold text-zinc-50">Course Modules</h2>
        <div className="grid gap-6">
          {modules.map((module) => (
            <div key={module.id}>
              <h3 className="mb-4 text-xl font-semibold text-zinc-100">
                {module.title}
              </h3>
              <div className="space-y-3">
                {module.lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    title={lesson.title}
                    description={lesson.description}
                    href={`/lesson/${lesson.slug}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
