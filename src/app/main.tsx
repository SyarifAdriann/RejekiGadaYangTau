import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { Router, Route, Switch } from 'wouter-preact';
import { useHashLocation } from './router';
import { AppShell } from '../ui/AppShell';
import { getMeta } from '../data/repositories';

// Features
import { HomeScreen } from '../features/home/HomeScreen';
import { OnboardingScreen } from '../features/onboarding/OnboardingScreen';
import { CurriculumOverviewScreen } from '../features/curriculum/CurriculumOverviewScreen';
import { ModuleDetailScreen } from '../features/curriculum/ModuleDetailScreen';
import { TopicReaderScreen } from '../features/curriculum/TopicReaderScreen';
import { MasteryQuizScreen } from '../features/curriculum/MasteryQuizScreen';
import { GuideOverviewScreen } from '../features/guide/GuideOverviewScreen';
import { ChecklistScreen } from '../features/guide/ChecklistScreen';
import { PracticeSetupScreen } from '../features/practice/PracticeSetupScreen';
import { PracticeSessionScreen } from '../features/practice/PracticeSessionScreen';

import '../styles/tokens.css';
import '../styles/global.css';

export function App() {
  const [isFirstRun, setIsFirstRun] = useState<boolean | null>(null);

  useEffect(() => {
    getMeta('first_run_completed', false)
      .then((completed) => {
        setIsFirstRun(!completed);
      })
      .catch(() => {
        setIsFirstRun(false);
      });
  }, []);

  if (isFirstRun === null) {
    return (
      <div className="p-8 text-center">
        <p>Memulai aplikasi...</p>
      </div>
    );
  }

  return (
    <Router hook={useHashLocation}>
      <AppShell>
        <Switch>
          {/* Beranda & Onboarding */}
          <Route path="/" component={isFirstRun ? OnboardingScreen : HomeScreen} />
          <Route path="/mulai" component={OnboardingScreen} />

          {/* Kurikulum & Topik */}
          <Route path="/belajar" component={CurriculumOverviewScreen} />
          <Route path="/belajar/:moduleId/:topicId/kuis">
            {(params) => (
              <MasteryQuizScreen moduleId={params.moduleId} topicId={params.topicId} />
            )}
          </Route>
          <Route path="/belajar/:moduleId/:topicId">
            {(params) => (
              <TopicReaderScreen moduleId={params.moduleId} topicId={params.topicId} />
            )}
          </Route>
          <Route path="/belajar/:moduleId">
            {(params) => <ModuleDetailScreen moduleId={params.moduleId} />}
          </Route>

          {/* Panduan & Checklist */}
          <Route path="/panduan" component={GuideOverviewScreen} />
          <Route path="/panduan/checklist/:checklistId">
            {(params) => <ChecklistScreen checklistId={params.checklistId} />}
          </Route>

          {/* Latihan */}
          <Route path="/latihan" component={PracticeSetupScreen} />
          <Route path="/latihan/:sessionId">
            {(params) => <PracticeSessionScreen sessionId={params.sessionId} />}
          </Route>

          {/* Placeholder Simulasi Lobi (F4) */}
          <Route path="/simulasi">
            <div className="p-8 text-center card space-y-4">
              <h1 className="text-2xl font-bold">Lobi Simulasi CAT SKD</h1>
              <p className="text-muted">
                Engine simulasi CAT dan lobi kapasitas bank akan aktif pada tahap F4.
              </p>
              <div className="flex justify-center gap-3">
                <a href="#/latihan" className="btn btn-primary">Latihan Soal Sekarang</a>
                <a href="#/belajar" className="btn btn-outline">Pelajari Materi</a>
              </div>
            </div>
          </Route>

          {/* Rute 404 */}
          <Route>
            <div className="p-8 text-center card">
              <h1 className="text-2xl font-bold">404 - Halaman Tidak Ditemukan</h1>
              <p className="text-muted mt-2">Halaman yang kamu cari tidak tersedia.</p>
              <a href="#/" className="btn btn-primary mt-4 inline-block">Kembali ke Beranda</a>
            </div>
          </Route>
        </Switch>
      </AppShell>
    </Router>
  );
}

const appEl = document.getElementById('app');
if (appEl) {
  render(<App />, appEl);
}
