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
import { CatLobbyScreen } from '../features/cat/CatLobbyScreen';
import { CatExamScreen } from '../features/cat/CatExamScreen';
import { CatResultScreen } from '../features/cat/CatResultScreen';
import { CatHistoryScreen } from '../features/cat/CatHistoryScreen';
import { CalculatorsScreen } from '../features/calculators/CalculatorsScreen';
import { ExamProfileScreen } from '../features/info/ExamProfileScreen';
import { UncertaintyScreen } from '../features/info/UncertaintyScreen';
import { ReportsScreen } from '../features/reports/ReportsScreen';
import { BackupScreen } from '../features/backup/BackupScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';
import { AboutScreen } from '../features/info/AboutScreen';
import { SkbLobbyScreen } from '../features/skb/SkbLobbyScreen';
import { LabsScreen } from '../features/labs/LabsScreen';
import { LabDetailScreen } from '../features/labs/LabDetailScreen';
import { FormationScreen } from '../features/formation/FormationScreen';
import { SearchScreen } from '../features/search/SearchScreen';
import { GlossaryScreen } from '../features/glossary/GlossaryScreen';
import { AnalyticsDashboard } from '../features/analytics/AnalyticsDashboard';
import { FlashcardScreen } from '../features/flashcards/FlashcardScreen';
import { PlannerScreen } from '../features/planner/PlannerScreen';
import { ErrorBankScreen } from '../features/error-bank/ErrorBankScreen';
import { ErrorBoundary } from '../ui/ErrorBoundary';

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
      <ErrorBoundary>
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

            {/* Simulasi CAT SKD (F4) */}
            <Route path="/simulasi" component={CatLobbyScreen} />
            <Route path="/simulasi/riwayat" component={CatHistoryScreen} />
            <Route path="/simulasi/ujian/:sessionId">
              {(params) => <CatExamScreen sessionId={params.sessionId} />}
            </Route>
            <Route path="/simulasi/hasil/:sessionId">
              {(params) => <CatResultScreen sessionId={params.sessionId} />}
            </Route>

            {/* Kalkulator Seleksi CPNS (F4) */}
            <Route path="/hitung" component={CalculatorsScreen} />

            {/* Info Regulasi & Profil Ujian (F4) */}
            <Route path="/profil" component={ExamProfileScreen} />
            <Route path="/belum-pasti" component={UncertaintyScreen} />
            <Route path="/laporan" component={ReportsScreen} />

            {/* F5: Cadangan, Pengaturan, & Tentang */}
            <Route path="/cadangan" component={BackupScreen} />
            <Route path="/pengaturan" component={SettingsScreen} />
            <Route path="/tentang" component={AboutScreen} />

            {/* F7: SKB IT, Lab Praktik, Formasi, Pencarian, & Glosarium */}
            <Route path="/skb" component={SkbLobbyScreen} />
            <Route path="/labs" component={LabsScreen} />
            <Route path="/labs/:labId">
              {(params) => <LabDetailScreen labId={params.labId} />}
            </Route>
            <Route path="/formasi" component={FormationScreen} />
            <Route path="/pencarian" component={SearchScreen} />
            <Route path="/glosarium" component={GlossaryScreen} />

            {/* F8: Analitik, Flashcard SRS, Rencana Belajar, & Bank Kesalahan */}
            <Route path="/analitik" component={AnalyticsDashboard} />
            <Route path="/flashcard" component={FlashcardScreen} />
            <Route path="/rencana" component={PlannerScreen} />
            <Route path="/bank-kesalahan" component={ErrorBankScreen} />

            {/* Rute 404 */}
            <Route>
              <div className="p-8 text-center card">
                <h1 className="text-2xl font-bold">404 - Halaman Tidak Ditemukan</h1>
                <p className="text-muted mt-2">Halaman yang kamu cari tidak tersedia.</p>
                <a href="#/" className="btn btn-primary mt-4 inline-block">
                  Kembali ke Beranda
                </a>
              </div>
            </Route>
          </Switch>
        </AppShell>
      </ErrorBoundary>
    </Router>
  );
}

const appEl = document.getElementById('app');
if (appEl) {
  render(<App />, appEl);
}
