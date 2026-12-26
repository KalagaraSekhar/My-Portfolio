import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import { resumeConfig } from './config/site.js';
import { usePageChange } from './hooks/usePageChange.js';

const StudyBuddy = lazy(() => import('./pages/projects/StudyBuddy.jsx'));
const ManageResume = lazy(() => import('./pages/ManageResume.jsx'));
const Inginitron = lazy(() => import('./pages/projects/Inginitron.jsx'));

export default function App() {
  usePageChange();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-blue-deep px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Suspense fallback={<p className="min-h-screen px-6 pt-32 text-center text-muted">Loading</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/agentic-study-buddy" element={<StudyBuddy />} />
              <Route path="/projects/inginitron" element={<Inginitron />} />
              <Route path={resumeConfig.managePath} element={<ManageResume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
