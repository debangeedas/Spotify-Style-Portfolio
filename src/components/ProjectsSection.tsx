import React from 'react';
import { HorizontalCarousel } from './HorizontalCarousel';
import { useProject } from './ProjectContext';
import type { ProjectDetail } from './ProjectContext';
import { PROJECTS_DATA } from '../data/projects.tsx';

// Filter projects by category from centralized data
const projects: ProjectDetail[] = PROJECTS_DATA.filter(p => p.category === 'project');
const caseStudies: ProjectDetail[] = PROJECTS_DATA.filter(p => p.category === 'case-study');
const productBreakdowns: ProjectDetail[] = PROJECTS_DATA.filter(p => p.category === 'breakdown');

// Function to get all projects - moved outside component
export const getAllProjects = (): ProjectDetail[] => {
  return PROJECTS_DATA;
};

export function ProjectsSection() {
  const { setCurrentItem, setIsPlaying, setIsPanelOpen } = useProject();

  const allProjects = getAllProjects();

  const handleProjectClick = (item: any) => {
    const fullProject = allProjects.find(p => p.id === item.id);
    
    if (fullProject) {
      // Use the unified setCurrentItem instead of setCurrentProject
      setCurrentItem(fullProject);
      // Set as playing so the progress bar responds to scroll
      setIsPlaying(true);
      // Open the side panel
      setIsPanelOpen(true);
    }
  };

  return (
    <div className="bg-black min-h-screen px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <h1 className="text-white text-3xl md:text-5xl font-black mb-3 md:mb-4">My Work</h1>
        <p className="text-gray-400 text-base md:text-lg">
          Explore my projects, case studies, and product breakdowns showcasing different aspects of my work
        </p>
      </div>

      {/* Projects Carousel */}
      <HorizontalCarousel 
        title="Projects" 
        items={projects} 
        showAll={true}
        onItemClick={handleProjectClick}
      />

      {/* Product Breakdowns Carousel */}
      <HorizontalCarousel 
        title="Product Enhancements/Breakdowns" 
        items={productBreakdowns} 
        showAll={true}
        onItemClick={handleProjectClick}
      />

      {/* Case Studies Carousel */}
      <HorizontalCarousel 
        title="Case Studies" 
        items={caseStudies} 
        showAll={true}
        onItemClick={handleProjectClick}
      />
    </div>
  );
}
