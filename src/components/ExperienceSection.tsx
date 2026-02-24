import { useProject } from "./ProjectContext";
import type { ExperienceDetail } from "./ProjectContext";
import { HorizontalCarousel } from './HorizontalCarousel';
import { EXPERIENCE_DATA } from '../data/experience';

export function ExperienceSection() {
  const { setCurrentItem, setIsPanelOpen } = useProject();

  // Use centralized data with fallback and sort by start date (descending - most recent first)
  const experiences = [...(EXPERIENCE_DATA || [])].sort((a, b) => {
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return dateB.getTime() - dateA.getTime(); // Descending order
  });

  const handleExperienceClick = (item: any) => {
    const fullExperience = experiences.find(exp => exp.id === item.id);
    
    if (fullExperience) {
      setCurrentItem(fullExperience);
      setIsPanelOpen(true);
    }
  };

  return (
    <div className="bg-black min-h-screen px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <h1 className="text-white text-3xl md:text-5xl font-black mb-3 md:mb-4">
          Work Experience
        </h1>
        <p className="text-gray-400 text-base md:text-lg">
          My professional journey spanning product management, data engineering, and process automation
        </p>
      </div>

      {/* Professional Experience Carousel */}
      <HorizontalCarousel 
        title="Professional Experience" 
        items={experiences.map(exp => ({
          id: exp.id,
          title: exp.position,
          subtitle: exp.company,
          image: exp.logo,
          description: `${exp.period} • ${exp.type || exp.location}`
        }))} 
        showAll={true}
        onItemClick={handleExperienceClick}
      />

    </div>
  );
}