# Course Build Tasks: How to make a Tortilla de patata

> Auto-generated build plan. Track progress as we build the course.

## Course Configuration
- **Title**: How to make a Tortilla de patata
- **Topic**: Learn the step-by-step process of making a traditional Spanish tortilla de patata.
- **Target Audience**: beginner home cooks, culinary students, food enthusiasts.
- **Modules**: 3 (How to fry potatoes, How to prepare the eggs, How to assemble and cook the tortilla)
- **Lessons**: 8 total (3, 2, 3 per module)

## Build Phases

### Phase 1: Project Scaffolding
- [x] Create package.json with React 18, TypeScript, Vite 5, Tailwind CSS 3, react-router-dom, lucide-react
- [x] Create vite.config.ts
- [x] Create tsconfig.json and tsconfig.node.json
- [x] Create tailwind.config.js with zinc + violet color system
- [x] Create postcss.config.js
- [x] Create index.html with Google Fonts (Inter + JetBrains Mono)
- [x] Create src/index.css with Tailwind directives
- [x] Create src/main.tsx entry point
- [x] Run npm install

### Phase 2: Shared Components
- [x] Layout: MainLayout component
- [x] Content Components: ModuleHeader, CodeBlock, Callout, PageNav, RoleTags, LessonCard
- [x] Verify Tailwind classes use only zinc + violet colors

### Phase 3: Navigation & Routing
- [x] Create src/data/navigation.ts with full module/lesson hierarchy
- [x] Create src/App.tsx with HashRouter and all routes
- [x] Verify routing structure matches lesson plan

### Phase 4: Content Pages
- [x] Create Home/Introduction page with course overview
- [x] Module 1 - Lesson 1.1: Selecting and Preparing Your Potatoes
- [x] Module 1 - Lesson 1.2: The Frying Process
- [x] Module 1 - Lesson 1.3: Adding Onions and Final Seasoning
- [x] Module 2 - Lesson 2.1: Selecting and Beating Eggs
- [x] Module 2 - Lesson 2.2: Combining Potatoes and Eggs
- [x] Module 3 - Lesson 3.1: Cooking the Base and Bottom Half
- [x] Module 3 - Lesson 3.2: The Flip: Transferring with a Plate
- [x] Module 3 - Lesson 3.3: Final Cooking and Rest

### Phase 5: Verification & Testing
- [x] Verify npm run build succeeds
- [x] Check TypeScript compilation errors
- [x] Verify color system (zinc + violet only, no banned colors)
- [x] Test navigation and routing
- [x] Review all content pages for quality and accuracy

## Build Status: ✅ COMPLETED
