import { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';

type Page = 'landing' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onNavigateToDashboard={() => setCurrentPage('dashboard')} />
      )}
      {currentPage === 'dashboard' && (
        <Dashboard onNavigateToHome={() => setCurrentPage('landing')} />
      )}
    </>
  );
}

export default App;
