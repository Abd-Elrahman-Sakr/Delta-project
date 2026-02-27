import { BrowserRouter, Routes, Route } from 'react-router';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Meetings } from './pages/Meetings';
import { TaskManager } from './pages/TaskManager';
import { AcademicPlan } from './pages/AcademicPlan';
import { Projects } from './pages/Projects';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 min-h-[calc(100vh-4rem)]">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/academic-plan" element={<AcademicPlan />} />
                <Route path="/projects" element={<TaskManager />} />
                <Route path="/meetings" element={<Meetings />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}