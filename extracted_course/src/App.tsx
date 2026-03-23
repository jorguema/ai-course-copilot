import React, { Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

const Home = React.lazy(() => import('./pages/Home'));
const LessonPage = React.lazy(() => import('./pages/LessonPage'));

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-950">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 rounded-full border-4 border-zinc-800 border-t-violet-500 animate-spin"></div>
        <p className="text-zinc-400">Loading lesson...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lesson/:slug" element={<LessonPage />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}

export default App;
