import { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { HomeSection } from './components/HomeSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { LeadershipSection } from './components/LeadershipSection';
import { EducationSection } from './components/EducationSection';
import { RecommendationsSection } from './components/RecommendationsSection';
import { FunCornerSection } from './components/FunCornerSection';
import { MusicPlayer } from './components/MusicPlayer';
import { ProjectProvider, useProject } from './components/ProjectContext';
import { DetailPanel } from './components/DetailPanel';
import { SkillsPanel } from './components/SkillsPanel';
import { getAllProjects } from './components/ProjectsSection';
import { useIsMobile } from './components/ui/use-mobile';
import { Menu, X } from 'lucide-react';

function AppContent() {
  const [activeSection, setActiveSection] = useState('home');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const isMobile = useIsMobile();
  const { 
    setScrollProgress, 
    isPlaying, 
    currentItem,
    currentProject, 
    isPanelOpen, 
    setIsPanelOpen,
    isSkillsPanelOpen,
    setIsSkillsPanelOpen,
    selectedSkill,
    setSelectedSkill,
    autoplayBlocked,
    isBackgroundMusicPlaying 
  } = useProject();
  const mainRef = useRef<HTMLDivElement>(null);

  // Calculate dynamic margins based on sidebar and panel states
  // On mobile, sidebar is hidden (drawer), so width is 0
  const sidebarWidth = isMobile ? 0 : (isSidebarCollapsed ? 64 : 256); // 16 = w-16, 64 = w-64 in pixels
  // Panels are full width below md breakpoint (768px), 400px fixed width at md and above
  // Panels use w-full md:w-[400px], so margin should be 0 on mobile, 400px on desktop (md and above)
  const detailPanelWidth = isPanelOpen ? (isMobile ? 0 : 400) : 0; // Full width on mobile (<768px), 400px on desktop (>=768px)
  const skillsPanelWidth = isSkillsPanelOpen ? (isMobile ? 0 : 400) : 0; // Full width on mobile (<768px), 400px on desktop (>=768px)
  
  // Only one panel can be open at a time due to mutual exclusivity in context
  const activePanelWidth = detailPanelWidth + skillsPanelWidth;

  // Close mobile sidebar when section changes
  useEffect(() => {
    if (isMobile) {
      setIsMobileSidebarOpen(false);
    }
  }, [activeSection, isMobile]);

  useEffect(() => {
    const handleScroll = () => {
      if (mainRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = mainRef.current;
        const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
        
        // Update scroll progress regardless of playing state
        setScrollProgress(Math.min(progress, 100));
      }
    };

    const mainElement = mainRef.current;
    if (mainElement) {
      mainElement.addEventListener('scroll', handleScroll);
      return () => mainElement.removeEventListener('scroll', handleScroll);
    }
  }, [setScrollProgress]); // Simplified dependencies to prevent infinite loop

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection />;
      case 'about':
        return <AboutSection />;
      case 'projects':
        return <ProjectsSection />;
      case 'experience':
        return <ExperienceSection />;
      case 'leadership':
        return <LeadershipSection />;
      case 'education':
        return <EducationSection />;
      case 'recommendations':
        return <RecommendationsSection />;
      default:
        return <HomeSection />;
    }
  };

  const closeDetailPanel = () => {
    setIsPanelOpen(false);
  };

  const closeSkillsPanel = () => {
    setIsSkillsPanelOpen(false);
    setSelectedSkill(null);
  };

  const handleSidebarToggle = (isCollapsed: boolean) => {
    setIsSidebarCollapsed(isCollapsed);
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white relative">
      {/* Mobile Header with Hamburger Menu */}
      {isMobile && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-gray-800 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="text-white p-2 hover:bg-gray-800 rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h1 className="text-white text-lg font-bold">Portfolio</h1>
          <div className="w-10" /> {/* Spacer for centering */}
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar - Only visible on desktop, hidden on mobile (replaced by hamburger) */}
        {!isMobile && (
          <Sidebar 
            activeSection={activeSection} 
            onSectionChange={setActiveSection}
            onSidebarToggle={handleSidebarToggle}
            isMobile={false}
            isMobileOpen={false}
            onMobileClose={() => {}}
          />
        )}
        
        {/* Mobile Sidebar - Only shown when hamburger is clicked */}
        {isMobile && isMobileSidebarOpen && (
          <>
            {/* Mobile Sidebar Overlay */}
            <div 
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setIsMobileSidebarOpen(false)}
            />
            <Sidebar 
              activeSection={activeSection} 
              onSectionChange={setActiveSection}
              onSidebarToggle={handleSidebarToggle}
              isMobile={true}
              isMobileOpen={isMobileSidebarOpen}
              onMobileClose={() => setIsMobileSidebarOpen(false)}
            />
          </>
        )}
        
        {/* Content Area */}
        <main 
          ref={mainRef} 
          className="flex-1 overflow-y-auto content-transition"
          style={{ 
            marginRight: isMobile ? '0' : `${activePanelWidth}px`,
            marginTop: isMobile ? '56px' : '0'
          }}
        >
          {renderSection()}
        </main>
      </div>
      
      {/* Music Player - Adjusts to sidebar and active panel */}
      <div 
        className="content-transition"
        style={{ 
          marginLeft: isMobile ? '0' : `${sidebarWidth}px`,
          marginRight: isMobile ? '0' : `${activePanelWidth}px`
        }}
      >
        <MusicPlayer />
      </div>

      {/* Skills Panel */}
      <SkillsPanel
        isOpen={isSkillsPanelOpen}
        onClose={closeSkillsPanel}
        skill={selectedSkill}
        projects={getAllProjects()}
      />

      {/* Detail Panel */}
      <DetailPanel
        item={currentItem}
        isOpen={isPanelOpen}
        onClose={closeDetailPanel}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
}