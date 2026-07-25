import React, { useEffect, useState } from 'react';
import { NavSectionId } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { TechDecisionsPage } from './pages/TechDecisionsPage';
import { FailureAnalysisPage } from './pages/FailureAnalysisPage';
import { ObservabilityPage } from './pages/ObservabilityPage';
import { RollbackPage } from './pages/RollbackPage';
import { ApiOverviewPage } from './pages/ApiOverviewPage';
import { DeploymentPage } from './pages/DeploymentPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Sync section with URL hash
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as NavSectionId;
    const validSections: NavSectionId[] = [
      'home',
      'architecture',
      'tech-decisions',
      'failure-analysis',
      'observability',
      'rollback',
      'api-overview',
      'deployment',
      'about',
    ];
    if (validSections.includes(hash)) {
      setActiveSection(hash);
    }
  }, []);

  const handleNavigate = (sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    window.location.hash = sectionId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'architecture':
        return <ArchitecturePage />;
      case 'tech-decisions':
        return <TechDecisionsPage />;
      case 'failure-analysis':
        return <FailureAnalysisPage />;
      case 'observability':
        return <ObservabilityPage />;
      case 'rollback':
        return <RollbackPage />;
      case 'api-overview':
        return <ApiOverviewPage />;
      case 'deployment':
        return <DeploymentPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#070a11] text-slate-100 flex flex-col font-sans selection:bg-sky-500/30 selection:text-sky-200">
      {/* Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
      />

      {/* Main Body Layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto">
        {/* Mobile Navigation Drawer (Only renders when mobile drawer open) */}
        <Sidebar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          isOpenMobile={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Main Content View Container */}
        <main className="w-full min-w-0 p-4 sm:p-8 lg:p-10 pb-20">
          {renderActivePage()}
        </main>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Persistent Footer */}
      <Footer />
    </div>
  );
}
