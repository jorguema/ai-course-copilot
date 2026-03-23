import { useParams } from 'react-router-dom';
import { MainLayout } from '../components/MainLayout';
import { ModuleHeader } from '../components/ModuleHeader';
import { Callout } from '../components/Callout';
import { CodeBlock } from '../components/CodeBlock';
import { PageNav } from '../components/PageNav';
import { modules } from '../data/navigation';

interface NavItem {
  title: string;
  href: string;
}

export default function LessonPage() {
  const { slug } = useParams<{ slug: string }>();

  // Find the lesson by slug
  let currentLesson = null;
  let currentModule = null;
  let lessonIndex = 0;
  let moduleIndex = 0;

  for (let mIdx = 0; mIdx < modules.length; mIdx++) {
    const module = modules[mIdx];
    for (let lIdx = 0; lIdx < module.lessons.length; lIdx++) {
      const lesson = module.lessons[lIdx];
      if (lesson.slug === slug) {
        currentLesson = lesson;
        currentModule = module;
        moduleIndex = mIdx;
        lessonIndex = lIdx;
        break;
      }
    }
    if (currentLesson) break;
  }

  if (!currentLesson || !currentModule) {
    return (
      <MainLayout>
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold text-zinc-50 mb-4">Lesson not found</h1>
          <p className="text-zinc-400">The lesson you're looking for doesn't exist.</p>
        </div>
      </MainLayout>
    );
  }

  // Calculate previous and next lesson
  let previousLesson: NavItem | undefined;
  let nextLesson: NavItem | undefined;

  if (lessonIndex > 0) {
    const prev = currentModule.lessons[lessonIndex - 1];
    previousLesson = { title: prev.title, href: `/lesson/${prev.slug}` };
  } else if (moduleIndex > 0) {
    const prevModule = modules[moduleIndex - 1];
    const prev = prevModule.lessons[prevModule.lessons.length - 1];
    previousLesson = { title: prev.title, href: `/lesson/${prev.slug}` };
  }

  if (lessonIndex < currentModule.lessons.length - 1) {
    const next = currentModule.lessons[lessonIndex + 1];
    nextLesson = { title: next.title, href: `/lesson/${next.slug}` };
  } else if (moduleIndex < modules.length - 1) {
    const nextModule = modules[moduleIndex + 1];
    const next = nextModule.lessons[0];
    nextLesson = { title: next.title, href: `/lesson/${next.slug}` };
  }

  return (
    <MainLayout>
      <ModuleHeader
        title={currentLesson.title}
        description={currentLesson.description}
      />

      {slug === 'selecting-preparing-potatoes' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Why Potato Variety Matters</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The foundation of an excellent tortilla de patata begins with choosing the right potatoes. Not all potatoes are created equal, and understanding the difference between waxy and floury potatoes is crucial to your success.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Waxy potatoes (such as Charlotte, Nicola, or Fingerling varieties) contain less starch and have a creamy texture. They hold their shape beautifully during frying and won't break apart easily. These are your ideal choice for tortilla de patata. Floury potatoes (like Russets or King Edwards) have high starch content and tend to crumble or break down during cooking, resulting in an uneven texture. For this dish, waxy potatoes are essential.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Preparation Steps</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Once you've selected your waxy potatoes, proper preparation is key. Start by washing them thoroughly under cold water to remove any dirt. For a medium tortilla serving 4-6 people, you'll need approximately 1 pound (450g) of potatoes.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Peel the potatoes using a vegetable peeler, working carefully to remove just the skin without wasting too much flesh. Once peeled, slice them into uniform thickness—about 1/8 to 1/4 inch (3-6mm) works well. Some traditional recipes leave the skin on for added texture and nutrition, but peeling is more common.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              If you're not using the potatoes immediately after slicing, submerge them in cold water to prevent oxidation (browning). This also helps remove some excess starch, which contributes to a slightly lighter texture in your final tortilla.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Why Uniformity Is Important</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Consistency in potato slice thickness is not just about appearance—it directly affects cooking quality. Uniform slices ensure even cooking throughout. If some slices are much thinner than others, they'll become mushy while thicker slices remain too firm. This inconsistency undermines the smooth, cohesive texture that makes a true tortilla de patata special.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Take your time when slicing. Using a sharp knife or, better yet, a mandoline slicer helps achieve the consistency you need. A mandoline is particularly helpful because it guarantees uniform thickness across all your potato slices, contributing significantly to cooking success.
            </p>
          </section>

          <Callout
            type="tip"
            title="Potato Variety Selection"
            children={
              <>
                Waxy varieties like Charlotte, Nicola, or Fingerling are ideal for tortilla de patata. They hold their shape and provide the creamy texture you want. Avoid starchy varieties like Russets, which will break down and create a mushy, inconsistent texture. If you're unsure, ask your grocer—they can recommend local waxy varieties.
              </>
            }
          />
        </>
      )}

      {slug === 'frying-process' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Oil Temperature and Why It's Critical</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Temperature control is the single most important factor in successfully frying potatoes for tortilla. Too hot, and the outside burns while the inside remains raw. Too cool, and you'll end up with greasy, soggy potatoes. The perfect range is 280-300°F (140-150°C)—a gentle, slow fry that cooks the potatoes through without creating a crispy exterior.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Use a kitchen thermometer for accuracy. If you don't have one, you can test the temperature by dropping a small potato slice into the oil. It should sizzle gently and bubble softly. If it pops and jumps violently, your oil is too hot. If it sinks and doesn't bubble, it's too cool.
            </p>
          </section>

          <CodeBlock
            language="Temperature Reference"
            code={`Optimal frying temperature: 280-300°F (140-150°C)
Total frying time: 10-15 minutes
Target: Tender, creamy potatoes (not crispy)`}
          />

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Frying Technique and Patience</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Patience is your greatest ally during frying. Add the potato slices to your preheated oil and let them cook low and slow. Stir occasionally with a wooden spoon to prevent sticking and ensure even cooking, but don't over-stir as this can break the potatoes apart.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The frying process will take 10-15 minutes depending on the thickness of your slices and the exact temperature. Initially, the oil may foam slightly as moisture releases from the potatoes. This is normal. Continue cooking until the potatoes are completely tender when pierced with a knife, but still hold their shape and haven't taken on significant color.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Many home cooks rush this stage, frying at too high a temperature. This is the most common mistake. The slower, gentler heat creates the tender, creamy texture that defines an authentic tortilla de patata. Think of it as poaching in oil rather than crisping.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Testing for Doneness</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The potatoes are done when they're completely tender but not falling apart. Pierce several slices with the tip of a knife—they should offer almost no resistance. The slices should be slightly translucent and very soft, but maintain their structural integrity.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              If the potatoes are still firm or have a visible raw center, continue frying. If they're starting to break apart or brown, reduce the temperature slightly. Remember, you're aiming for creamy and tender, not golden and crispy.
            </p>
          </section>

          <Callout
            type="warning"
            title="Temperature Management"
            children={
              <>
                The most common mistake in tortilla-making is frying at too high a temperature. Many home cooks fear raw potatoes and turn up the heat, but this creates a crispy exterior and raw interior. Commit to low, slow frying at 280-300°F, and use a thermometer to stay consistent.
              </>
            }
          />
        </>
      )}

      {slug === 'onions-seasoning' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The Onion Debate</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              One of the most contentious topics among tortilla de patata purists is whether to include onions. In Spain, this varies significantly by region and personal preference. Some traditionalists insist onions are essential for flavor, while others argue a true tortilla ought to showcase the potato alone.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The truth is: both versions are authentic and delicious. A tortilla with onions is called "tortilla de patata con cebolla" and is completely legitimate. If you decide to include them, they should be added during frying and cooked until golden and completely soft, blending seamlessly with the potatoes.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">When and How to Add Onions</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              If using onions (about 1 medium onion for a standard tortilla), slice them thinly and add them to the oil when it reaches temperature, before adding the potatoes. This allows them to soften and become translucent. Alternatively, add them halfway through cooking the potatoes. Either method works.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The onions should cook down completely and dissolve, becoming one with the potatoes rather than remaining as distinct pieces. This typically takes 5-7 minutes. Use the same slow, low-temperature frying technique as you do for the potatoes. The result should be caramelized sweetness, not raw onion flavor.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Proper Seasoning Technique</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Seasoning is done in stages. First, salt the oil at the beginning of frying. This distributes salt evenly among your potatoes. Use good quality sea salt—you'll need about 1-2 teaspoons for a standard tortilla. Add salt gradually and taste as you go.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Season again lightly when you combine the potatoes with eggs, as the eggs will also need seasoning. Finally, taste your finished tortilla and adjust salt if needed. Remember that people will taste this individually, so it should be well-seasoned but not overwhelming.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Some cooks also add a grind of black pepper and sometimes a pinch of paprika for subtle warmth, but these are optional and not traditional in most regions. The beauty of tortilla de patata lies in its simplicity, so resist the urge to add too many seasonings.
            </p>
          </section>

          <Callout
            type="info"
            title="Regional Variations"
            children={
              <>
                Different Spanish regions have their own tortilla traditions. Catalonia often includes more vegetables. In other regions, you'll find variations with peppers or even ham. The basic potato and egg version with or without onions represents the most widespread approach. Feel free to honor your family tradition or region of origin.
              </>
            }
          />
        </>
      )}

      {slug === 'selecting-beating-eggs' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Choosing the Right Eggs</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              For a standard medium tortilla serving 4-6 people, use 4-6 large eggs. The number varies slightly depending on how many potatoes you're using—more potatoes require more eggs to bind them together properly. A good rule of thumb is about one egg per 2-3 ounces (60-85g) of potatoes.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Choose fresh, high-quality eggs. The fresher the eggs, the better your tortilla will be. Look for eggs with clean shells and handle them gently. Room temperature eggs are far superior to cold eggs from the refrigerator, as they incorporate more easily and create a fluffier, more cohesive mixture.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              If your eggs are cold, remove them from the refrigerator at least 20-30 minutes before cooking. Place them in a warm bowl if you need them to reach room temperature faster. The difference this makes in your final tortilla is significant and worth the small amount of planning.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Room Temperature: Why It Matters</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Room temperature eggs mix more smoothly with the potatoes because the proteins in the egg are more flexible and cooperative at warmer temperatures. Cold eggs can create small lumps and don't distribute evenly throughout the potato mixture.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              The temperature also affects the cooking process. Eggs that are closer to the cooking temperature of the pan will cook more evenly and help create a delicate, custard-like texture in the finished tortilla. This is one of many small details that professional cooks obsess over, and it's worth understanding.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The Beating Technique</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Crack your eggs into a bowl and beat them vigor actively. Use a fork or whisk and beat until the yolks and whites are completely combined and no visible white streaks remain. This typically takes about 30-60 seconds of steady beating.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              You want to incorporate air into the egg mixture—this is actually important for a slightly fluffy texture in your tortilla. Some cooks use an electric mixer for efficiency, but a fork works perfectly well. The goal is a smooth, homogeneous egg mixture with very fine bubbles visible throughout.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Why Air Incorporation Matters</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              When you beat eggs vigorously, you incorporate tiny air bubbles. During cooking, these bubbles expand slightly, creating a tender, delicate crumb in your finished tortilla rather than a dense, heavy texture. The difference between a beaten egg mixture and one that's simply stirred is noticeable in the final result.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              This is also why you don't want underbeaten eggs—they won't have enough air incorporation and will produce a heavier, less pleasant texture. The beaten eggs should appear slightly foamy with tiny bubbles visible when you look closely.
            </p>
          </section>

          <Callout
            type="tip"
            title="Beating Eggs Properly"
            children={
              <>
                Don't skimp on egg-beating time. Spend a full 30-60 seconds beating your eggs; use a fork or whisk and really work them until they're completely uniform. You should see a slight foam or bubble formation. This small effort makes a noticeable difference in your tortilla's final texture and fluffiness.
              </>
            }
          />
        </>
      )}

      {slug === 'combining-potatoes-eggs' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Cooling: A Critical Step</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Once your potatoes and onions are finished frying, remove them from the oil using a slotted spoon, reserving the oil for cooking (you'll need about 2-3 tablespoons for the pan). Spread the hot potatoes on a plate or paper towels to cool slightly.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Do not add hot potatoes directly to your beaten eggs. If you do, the residual heat can partially cook the eggs, creating small cooked fragments instead of a smooth, unified mixture. The potatoes should be warm but not steaming hot—touch them carefully with your finger; if you can hold it there for a few moments, they're cool enough.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              This cooling stage typically takes 5-10 minutes. Use this time to salt your beaten eggs lightly and adjust seasoning as needed. You can actually prepare your eggs while the potatoes are frying, as timing works out perfectly this way.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The Folding Technique</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Combine the cooled potatoes with the beaten eggs using a gentle folding motion, not vigorous stirring. Using a spatula or large spoon, fold the potatoes into the eggs, turning the bowl and using an over-and-under motion. The goal is to evenly distribute the potatoes throughout the egg mixture without breaking them apart.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Stir gently until the potatoes are completely coated with egg and there are no dry eggs visible at the bottom of the bowl. The mixture should look creamy and cohesive, with each potato slice surrounded by beaten egg. This usually takes only 2-3 minutes of gentle folding.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Gentle folding, rather than vigorous stirring, preserves the air bubbles you worked so hard to incorporate into the eggs. These bubbles contribute to the tender texture in your final tortilla. Rough treatment releases air and creates a denser, heavier result.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The Rest Period Before Cooking</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Once you've combined the potatoes and eggs, let the mixture rest at room temperature for 5-10 minutes. This allows the potatoes to fully absorb some of the egg, creating better cohesion throughout. The proteins in the eggs relax, and the mixture becomes more unified.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Some cooks let this rest for longer—even up to 30 minutes. The longer you rest, the more integrated the potatoes and eggs become. However, you don't want to wait so long that the mixture becomes cold. Room temperature is ideal.
            </p>
          </section>

          <Callout
            type="warning"
            title="Common Mistakes in Combining"
            children={
              <>
                Two major errors occur at this stage. First, adding hot potatoes directly to eggs, which partially cooks them and creates an uneven texture. Second, vigorously stirring instead of gently folding, which breaks potatoes apart and releases the air bubbles crucial for a light tortilla. Take your time and be gentle.
              </>
            }
          />
        </>
      )}

      {slug === 'cooking-base-bottom-half' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Selecting Your Pan</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Use an 8-10 inch non-stick skillet or well-oiled regular skillet. Non-stick is substantially easier for beginners, making the crucial flip less stressful. If using a regular pan, make sure it's seasoned or heavily oiled—sticking is the enemy of success.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The size of the pan matters considerably. Too large, and your tortilla will be thin and difficult to manage. Too small, and it will be extremely thick and difficult to cook through. An 8-10 inch pan creates the classic tortilla thickness—about 1-1.5 inches when finished.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Make sure your pan has sloped sides that will make flipping easier. Straight-sided pans can make the flip more challenging. Test your pan before your first tortilla to ensure it's appropriate quality and doesn't have hot spots that cook unevenly.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Heat Level and Timing</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Heat 2-3 tablespoons of the reserved frying oil in your pan over medium heat. When the oil is hot but not smoking, pour in the potato-egg mixture. Immediately reduce heat to medium-low and let it cook without disturbing for 3-4 minutes.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The bottom should develop a light golden color but not brown significantly. If it's browning too quickly, reduce heat further. You want gentle cooking that allows the interior to set while the bottom colors slightly. Resisting the urge to stir or move the tortilla is difficult but essential—let it cook undisturbed.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              After a few minutes, you can carefully lift the edge with a spatula to check the color underneath. It should be golden but not dark. If the bottom is still pale, continue cooking a bit longer. The exact timing varies based on heat and pan, so use visual cues rather than relying solely on the clock.
            </p>
          </section>

          <CodeBlock
            language="Cooking Timeline"
            code={`Bottom half cooking: 3-4 minutes over medium-low heat
Target color: Light golden on the bottom
Interior appearance: Outer edges set, center still wet/custard-like`}
          />

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Visual Signs of Readiness</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              About 2-3 minutes into cooking, carefully slip a spatula around the edges to ensure the bottom isn't sticking. The top surface should remain mostly liquid, though the outer edges will begin to set. This is exactly what you want.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              When the bottom has a light golden color and a thin golden crust has formed, but the center is still jiggly when you gently shake the pan, you're ready for the flip. If the center is completely set, you've cooked too long. If the bottom is still pale, cook a bit longer. It's a quick transition from perfect to overdone, so stay focused.
            </p>
          </section>

          <Callout
            type="tip"
            title="Pan Preparation"
            children={
              <>
                Make sure your pan is well-oiled and preheated. A truly non-stick pan makes this stage much easier. If using a regular pan and are concerned about sticking, run a thin spatula around the edge every minute or so to loosen it up. Don't flip too early—a properly set bottom will release from the pan easily.
              </>
            }
          />
        </>
      )}

      {slug === 'flip-transfer-plate' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The Most Dramatic Step</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The flip is the most intimidating moment in tortilla-making for most home cooks. Despite its dramatic appearance, it's actually quite simple—you're just using a plate as an intermediate step to flip the tortilla into the pan.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The key to a successful flip is confidence and proper preparation. A well-cooked bottom that has set properly will release from the pan smoothly. An undercooked one will stick; an overcooked one will crumble. You've already done the hard work cooking the bottom correctly, so trust that preparation.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The Flipping Technique</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Take a plate that's slightly larger than your pan. Hold the pan with one hand and place the plate upside-down (covering the top of the pan) in your other hand. In one smooth, confident motion, flip the pan and plate together, so the tortilla slides onto the plate. The cooked side is now facing up.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Return the (now empty) pan to the heat with a bit more oil if necessary. Carefully slide the tortilla from the plate back into the pan, uncooked side down. This sounds complex, but the motion is elegant and only takes a second or two when executed smoothly.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Practice without food first if you're anxious. Hold a pan and plate together and do the flipping motion a few times. Once you understand the movement, it will feel natural and easy. Most success comes from confidence—hesitation is what causes things to go wrong.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Adjusting Heat After the Flip</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Once the tortilla is flipped in the pan, keep the heat at medium-low. The bottom has already cooked, so the center just needs to set through. At this point, you can slightly increase heat compared to the first side, but still keep it relatively gentle.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The top (which is now the former bottom) should color slightly and finish cooking. This stage is much quicker than the first side—usually only 1-2 minutes. You want to see the edges slightly set and the top beginning to color, but the center should still have a tiny bit of jiggle when shaken.
            </p>
          </section>

          <Callout
            type="tip"
            title="Building Flip Confidence"
            children={
              <>
                The flip is more psychological than technical. A well-prepared tortilla (bottom properly cooked) will flip smoothly. Practice the motion without food. Work confidently and smoothly. If you're extremely nervous, you can also slide the tortilla onto a large spatula, then coax it into the pan using two spatulas, but this is less elegant than the plate method and more prone to crumbling.
              </>
            }
          />
        </>
      )}

      {slug === 'final-cooking-rest' && (
        <>
          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Final Cooking Time</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              After flipping, the tortilla needs only 1-2 minutes of final cooking. This is just enough time for the center to fully set while keeping it creamy rather than completely firm. The top will develop a light golden color to match the bottom.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Keep watching because this stage happens quickly. The center should still feel very slightly soft to the touch—this residual softness will continue to cook slightly as the tortilla rests, resulting in a creamy rather than rubbery texture in the finished dish.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              If you cook too long, the tortilla becomes firm and dense rather than creamy. Many home cooks overcook their tortillas, worrying about runny centers. Resist this urge—undercooking by 30 seconds is far better than overcooking by 30 seconds.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Testing for Doneness</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Gently touch the top of the tortilla with your finger. The outer edges should feel firm, while the very center should feel just slightly soft—not raw egg-like, but still gently yielding. Insert a knife or skewer into the center; it should have just the slightest resistance, showing the center is nearly set but retains its creamy quality.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              If you see liquid egg on the surface, cook another 30 seconds. If the entire surface feels completely firm, you may have gone slightly over, but it will still be delicious. The visual cues matter more than the exact time, as all pans and stovetops vary.
            </p>
          </section>

          <CodeBlock
            language="Final Cook Timing"
            code={`Second side cooking: 1-2 minutes over medium-low heat
Target: Center slightly soft, edges firm
Rest period: 2-3 minutes before serving`}
          />

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">The All-Important Resting Period</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Remove the tortilla from heat and let it rest on a plate for 2-3 minutes. This resting time is crucial but often overlooked. As the tortilla sits, residual heat finishes cooking the very center, and the structure sets completely, becoming easier to slice and serve.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The resting period also allows the eggs to firm up slightly, creating the ideal creamy texture. If you slice immediately, the tortilla may be slightly too soft and fall apart. If you wait 2-3 minutes, it will hold together perfectly while retaining its custard-like interior.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              This resting period is similar to the practice of resting meat after cooking. It's a simple step that makes an enormous difference in the final result.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-xl font-semibold text-zinc-50">Slicing and Serving</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              After resting, run a thin spatula around the edges and slide the tortilla onto a cutting board. Using a sharp knife, slice it into triangular or wedge-shaped pieces—6 to 8 slices per tortilla is standard. For best results, wipe your knife between slices.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Serve at room temperature, which is traditional in Spain. The tortilla can be fresh and warm from the pan, or cooled to room temperature. Many people prefer it cool, as the flavors have had time to meld and the texture is easier to appreciate.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Tortilla de patata keeps well for several days in the refrigerator and is excellent for light lunches, picnics, or served as a tapa with crusty bread and perhaps some alioli or other Spanish condiment.
            </p>
          </section>

          <Callout
            type="info"
            title="Perfect Tortilla Indicators"
            children={
              <>
                A perfect tortilla de patata has a light golden exterior (not dark brown), a creamy interior (not runny or completely firm), and slides together cohesively without breaking apart. The potatoes should be visible as distinct pieces bound together by silky eggs. There should be almost no sticking to the pan.
              </>
            }
          />
        </>
      )}

      <PageNav previousLesson={previousLesson} nextLesson={nextLesson} />
    </MainLayout>
  );
}
