import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './hooks/useProgress';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { StudyHubPage } from './pages/StudyHubPage';
import { LessonPage } from './pages/LessonPage';
import { PracticePage } from './pages/PracticePage';

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/study" element={<StudyHubPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ProgressProvider>
  );
}
