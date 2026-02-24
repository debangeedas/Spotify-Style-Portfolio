import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Play, Shuffle, Heart, MoreHorizontal, Linkedin, Mail, Instagram, FileDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HorizontalCarousel } from './HorizontalCarousel';
import { SkillsGrid } from './SkillsGrid';
import { useProject } from './ProjectContext';
import { SKILLS_FOR_CAROUSEL } from '../data/skills.tsx';
import { PROJECTS_DATA } from '../data/projects.tsx';
import { EXPERIENCE_DATA } from '../data/experience.tsx';

export function HomeSection() {
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const [showHeartModal, setShowHeartModal] = useState(false);
  const [isHeartLiked, setIsHeartLiked] = useState(false);
  
  const { setSelectedSkill, setIsSkillsPanelOpen, setCurrentItem, setIsPlaying, setIsPanelOpen } = useProject();

  // Use centralized data with safety checks
  const skillsForCarousel = SKILLS_FOR_CAROUSEL || [];
  
  // Transform projects data for carousel with safety check
  const portfolioProjects = (PROJECTS_DATA || []).slice(0, 6).map(project => ({
    id: project.id,
    title: project.title,
    subtitle: project.subtitle,
    image: project.image
  }));

  // Find current experience (endDate is null and latest startDate)
  const currentExperience = useMemo(() => {
    const currentJobs = EXPERIENCE_DATA.filter(exp => exp.endDate === null);
    if (currentJobs.length === 0) return null;
    
    // Sort by startDate descending and return the most recent
    return currentJobs.sort((a, b) => 
      new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    )[0];
  }, []);

  // Debug logging
  console.log('Skills data:', skillsForCarousel.length, skillsForCarousel);
  console.log('Projects data:', portfolioProjects.length, portfolioProjects);
  console.log('Current experience:', currentExperience);

  // Handle heart modal auto-dismiss
  useEffect(() => {
    if (showHeartModal) {
      const timer = setTimeout(() => {
        setShowHeartModal(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showHeartModal]);

  // Handler functions for each icon
  const handleHeartClick = () => {
    setIsHeartLiked(!isHeartLiked);
    setShowHeartModal(true);
  };

  const handleLinkedInClick = () => {
    window.open('https://www.linkedin.com/in/debangee-das', '_blank');
  };

  const handleEmailClick = () => {
    window.open('mailto:debangee.das', '_blank');
  };

  const handleCVDownload = () => {
    // Create a temporary anchor element to trigger download
    const link = document.createElement('a');
    link.href = 'https://www.dropbox.com/scl/fi/17vhmpijw2qf6zy79t91c/Debangee_Das_PM-1.pdf?rlkey=08k003kf3p6awsmgovavpkaij&st=oso56liq&dl=1';
    link.download = 'Debangee_Das_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSkillClick = useCallback((skill: any) => {
    console.log('Skill clicked:', skill.title);
    setSelectedSkill(skill.title);
    setIsSkillsPanelOpen(true);
  }, [setSelectedSkill, setIsSkillsPanelOpen]);

  const handleProjectClick = (item: any) => {
    // Find the full project data from PROJECTS_DATA
    const fullProject = PROJECTS_DATA.find(p => p.id === item.id);
    
    if (fullProject) {
      // Use the unified setCurrentItem to set the current project
      setCurrentItem(fullProject);
      // Set as playing so the progress bar responds to scroll
      setIsPlaying(true);
      // Open the side panel
      setIsPanelOpen(true);
    }
  };

  const handleCurrentExperienceClick = () => {
    if (currentExperience) {
      // Set the current experience item
      setCurrentItem(currentExperience);
      // Set as playing so the progress bar responds to scroll
      setIsPlaying(true);
      // Open the side panel
      setIsPanelOpen(true);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Heart Modal */}
      {showHeartModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="animate-slide-in-bounce">
            <div className="bg-gradient-to-br from-pink-400 via-pink-500 to-red-500 text-white px-10 py-8 rounded-3xl shadow-2xl border-4 border-white/20 backdrop-blur-sm">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-100 bg-clip-text">
                    <span className="text-2xl animate-sparkle" style={{ animationDelay: '0ms' }}>✨</span>
                    You are my favorite too!
                    <span className="text-2xl animate-sparkle" style={{ animationDelay: '0ms' }}>✨</span>
                  </h3>
                  <div className="mt-2 text-sm font-medium opacity-90">
                    Thanks for the love! 
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section with Green Gradient */}
      <div className="bg-gradient-to-b from-green-500 to-green-600 px-8 py-12 relative">
        <div className="flex items-end space-x-6">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            <div className="w-60 h-60 rounded-full overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://www.dropbox.com/scl/fi/450p9vg6jt8xg6q3ccaby/picture.jpg?rlkey=2jv1flid25kjgjrs992oyz1q1&st=x5jk3ydi&dl=1"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Profile Info */}
          <div className="text-white pb-8 md:pb-12 lg:pb-16 xl:pb-20">
            <div className="flex items-center space-x-3 mb-3 md:mb-4">
              <div className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm">Verified Product Manager</span>
            </div>
            <h1 className="text-7xl font-black mb-4">Debangee Das</h1>
            <p className="text-lg opacity-90">User Centered Problem Solver, Technically Inclined, Eye for Design </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-gradient-to-b from-green-600 to-black px-4 md:px-8 py-4 md:py-6">
        <div className="flex items-center flex-wrap gap-3 md:gap-6">
          <button className="bg-green-500 hover:bg-green-400 text-black p-3 md:p-4 rounded-full transition-colors">
            <Play className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" />
          </button>
          <button 
            onClick={handleHeartClick}
            className={`transition-all duration-300 hover:scale-110 transform ${
              isHeartLiked ? 'text-red-500 animate-heart-beat' : 'text-gray-400 hover:text-red-400'
            }`}
          >
            <Heart className="w-6 h-6 md:w-8 md:h-8" fill={isHeartLiked ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={handleLinkedInClick}
            className="text-gray-400 hover:text-blue-400 transition-colors"
            title="Connect on LinkedIn"
          >
            <Linkedin className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          <button 
            onClick={handleEmailClick}
            className="text-gray-400 hover:text-white transition-colors"
            title="Send me an email"
          >
            <Mail className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          <button 
            onClick={handleCVDownload}
            className="text-gray-400 hover:text-white transition-colors"
            title="Download CV"
          >
            <FileDown className="w-6 h-6 md:w-8 md:h-8" />
          </button>          
          <button className="border border-gray-400 text-white px-4 md:px-6 py-1.5 md:py-2 rounded-full hover:border-white transition-colors text-sm md:text-base">
            Following
          </button>
        </div>
      </div>

      {/* Skills Section - Custom Skills Grid with Icons */}
      <div className="bg-black px-4 md:px-8 py-6 md:py-8">
        <SkillsGrid 
          title="Key Skills" 
          items={skillsForCarousel} 
          onItemClick={(skill) => handleSkillClick(skill)}
        />

        {/* Currently Working Section - Spotify Style */}
        {currentExperience && (
          <div className="mt-8 md:mt-12 mb-6 md:mb-8">
            <h2 className="text-white text-xl md:text-2xl font-semibold mb-4 md:mb-6">Currently Working As</h2>
            <div 
              onClick={handleCurrentExperienceClick}
              className="flex items-center space-x-4 p-3 hover:bg-gray-800 rounded transition-colors group cursor-pointer"
            >
              <Play size={16} className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" />
              <div className="w-12 h-12 rounded overflow-hidden">
                <ImageWithFallback
                  src={currentExperience.logo}
                  alt={currentExperience.position}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-white">{currentExperience.position}</p>
                <p className="text-gray-400 text-sm">{currentExperience.company} • {currentExperience.description}</p>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
          </div>
        )}

        {/* Portfolio Section - Using Reusable Carousel */}
        <HorizontalCarousel 
          title="Made for You" 
          items={portfolioProjects} 
          showAll={true}
          onItemClick={handleProjectClick}
        />
      </div>
    </div>
  );
}