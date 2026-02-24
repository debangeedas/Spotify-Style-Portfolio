import { X, Play, ArrowRight, Clock, Award, Zap, TrendingUp, Briefcase } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProject } from './ProjectContext';
import type { ProjectDetail, ExperienceDetail } from './ProjectContext';
import { SKILLS_DATA, type Skill } from '../data/skills';
import { EXPERIENCE_DATA } from '../data/experience';

interface SkillsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  skill: string | null;
  projects: ProjectDetail[];
}

export function SkillsPanel({ isOpen, onClose, skill, projects }: SkillsPanelProps) {
  const { setCurrentItem, setIsPlaying, setIsPanelOpen, setIsSkillsPanelOpen } = useProject();

  if (!skill) return null;

  // Find the full skill data
  const skillData = SKILLS_DATA.find(s => s.title === skill);

  // Filter projects that have the selected skill
  const relatedProjects = projects.filter(project => 
    project.skills.some(projectSkill => 
      projectSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(projectSkill.toLowerCase())
    )
  );

  // Filter experience that has the selected skill
  const relatedExperience = EXPERIENCE_DATA.filter(experience => 
    experience.skills && experience.skills.some(expSkill => 
      expSkill.toLowerCase() === skill.toLowerCase() ||
      expSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(expSkill.toLowerCase())
    )
  );

  const handleProjectClick = (project: ProjectDetail) => {
    // Close skills panel and open detail panel
    setIsSkillsPanelOpen(false);
    setCurrentItem(project);
    setIsPlaying(true);
    setIsPanelOpen(true);
  };

  const handleExperienceClick = (experience: ExperienceDetail) => {
    // Close skills panel and open detail panel
    setIsSkillsPanelOpen(false);
    setCurrentItem(experience);
    setIsPlaying(true);
    setIsPanelOpen(true);
  };

  const getSkillIcon = (skill: string) => {
    const skillLower = skill.toLowerCase();
    if (skillLower.includes('research') || skillLower.includes('analytics')) return '📊';
    if (skillLower.includes('strategy') || skillLower.includes('roadmap')) return '📋';
    if (skillLower.includes('design') || skillLower.includes('ux') || skillLower.includes('prototyping')) return '🎨';
    if (skillLower.includes('agile') || skillLower.includes('scrum') || skillLower.includes('development')) return '👥';
    if (skillLower.includes('data') || skillLower.includes('testing')) return '🔍';
    return '💼';
  };

  const getProficiencyLevel = (proficiency: number) => {
    if (proficiency >= 90) return { label: 'Expert', color: 'text-green-400' };
    if (proficiency >= 80) return { label: 'Advanced', color: 'text-blue-400' };
    if (proficiency >= 70) return { label: 'Proficient', color: 'text-purple-400' };
    if (proficiency >= 60) return { label: 'Intermediate', color: 'text-yellow-400' };
    return { label: 'Beginner', color: 'text-gray-400' };
  };

  // Compact circular progress component
  const CompactCircularProgress = ({ proficiency }: { proficiency: number }) => {
    const radius = 28;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (proficiency / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center">
        <svg className="transform -rotate-90" width="70" height="70">
          {/* Background circle */}
          <circle
            cx="35"
            cy="35"
            r={radius}
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
            className="text-gray-800"
          />
          {/* Progress circle */}
          <circle
            cx="35"
            cy="35"
            r={radius}
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-green-500 transition-all duration-1000 ease-out"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg text-white font-bold">{proficiency}</span>
        </div>
      </div>
    );
  };

  const [panelWidth, setPanelWidth] = useState(window.innerWidth >= 768 ? '400px' : '100%');

  useEffect(() => {
    const handleResize = () => {
      setPanelWidth(window.innerWidth >= 768 ? '400px' : '100%');
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div 
      className={`fixed top-0 right-0 h-full bg-gray-950 z-50 transform transition-transform duration-300 ease-in-out overflow-hidden border-l border-gray-800 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      style={{ width: panelWidth }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h2 className="text-white text-base md:text-lg font-medium">Skill Details</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
        >
          <X size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="overflow-y-auto h-full pb-20">
        {/* Skill Hero Section */}
        <div className="p-4 md:p-6 border-b border-gray-800">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
              <span className="text-2xl">{skillData?.icon || getSkillIcon(skill)}</span>
            </div>
            <div className="flex-1">
              <h1 className="text-white text-xl md:text-2xl font-bold">{skill}</h1>
              <p className="text-gray-400 text-sm">
                {skillData?.subtitle || 'Skill Details'}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        {skillData?.description && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800/50">
              <p className="text-gray-300 text-sm leading-relaxed">
                {skillData.description}
              </p>
            </div>
          </div>
        )}

        {/* Proficiency & Experience - Compact */}
        {/* <div className="px-6 py-3 border-b border-gray-800">
          <div className="flex items-center justify-between gap-3">
            
            {skillData?.proficiency && ( //proficiency
              <div className="flex items-center space-x-3 bg-gray-900/50 rounded-lg px-4 py-2 border border-gray-800/50 flex-1">
                // <CompactCircularProgress proficiency={skillData.proficiency} />
                <div className="flex flex-col">
                  <div className="flex items-center space-x-1.5">
                    <TrendingUp size={14} className="text-green-400" />
                    <span className="text-white font-medium text-sm">Proficiency</span>
                  </div>
                  <span className={`text-xs ${getProficiencyLevel(skillData.proficiency).color}`}>
                    {getProficiencyLevel(skillData.proficiency).label}
                  </span>
                </div>
              </div>
            )}

            {skillData?.experience && ( //experience
              <div className="flex items-center space-x-3 bg-gray-900/50 rounded-lg px-4 py-2 border border-gray-800/50 flex-1">
                <div className="flex items-center justify-center w-[70px]">
                  <div className="text-center">
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center space-x-1.5">
                    <Clock size={14} className="text-blue-400" />
                    <span className="text-white font-medium text-sm">Experience</span>
                  </div>
                  <span className="text-xs text-gray-400">
                    {skillData.experience}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div> */}

        {/* Related Technologies */}
        {/* {skillData?.relatedTechnologies && skillData.relatedTechnologies.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <div className="flex items-center space-x-2 mb-3">
              <Zap size={16} className="text-yellow-400" />
              <h3 className="text-white font-medium">Related Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillData.relatedTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-gray-800/80 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-full transition-all duration-200 border border-gray-700/50 hover:border-gray-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )} */}

        {/* Categories */}
        {/* {skillData?.categories && skillData.categories.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <div className="flex items-center space-x-2 mb-3">
              <Award size={16} className="text-purple-400" />
              <h3 className="text-white font-medium">Categories</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillData.categories.map((category) => (
                <span
                  key={category}
                  className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1.5 rounded-full border border-purple-500/30"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        )} */}

        {/* Related Experience */}
        {relatedExperience.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-4 flex items-center">
              <Briefcase size={16} className="mr-2 text-blue-400" />
              Related Experience ({relatedExperience.length})
            </h3>
            
            <div className="space-y-3">
              {relatedExperience.map((experience) => (
                <div
                  key={experience.id}
                  onClick={() => handleExperienceClick(experience)}
                  className="group bg-gray-900 hover:bg-gray-800 rounded-lg p-4 transition-all duration-200 cursor-pointer border border-gray-800 hover:border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-800 flex items-center justify-center">
                        <ImageWithFallback
                          src={experience.logo}
                          alt={experience.company}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-200 flex items-center justify-center pointer-events-none">
                        <Play size={16} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">{experience.position}</h4>
                      <p className="text-gray-400 text-sm truncate">{experience.company}</p>
                      <p className="text-gray-500 text-xs truncate">{experience.location}</p>
                    </div>

                    <ArrowRight size={16} className="text-gray-500 group-hover:text-gray-300 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Projects */}
        <div className="px-6 py-4 border-b border-gray-800">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <Play size={16} className="mr-2 text-green-400" />
            Related Projects ({relatedProjects.length})
          </h3>
          
          {relatedProjects.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-gray-400 mb-2">No projects found</p>
              <p className="text-gray-500 text-sm">
                This skill might be part of other project descriptions.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className="group bg-gray-900 hover:bg-gray-800 rounded-lg p-4 transition-all duration-200 cursor-pointer border border-gray-800 hover:border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-200 flex items-center justify-center pointer-events-none">
                        <Play size={16} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">{project.title}</h4>
                      <p className="text-gray-400 text-sm truncate">{project.subtitle}</p>
                    </div>

                    <ArrowRight size={16} className="text-gray-500 group-hover:text-gray-300 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Skills */}
        {relatedProjects.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-800">
            <h3 className="text-white font-medium mb-3">Related Skills</h3>
            <div className="flex flex-wrap gap-2">
              {Array.from(new Set(
                relatedProjects.flatMap(project => project.skills)
                  .filter(projectSkill => projectSkill !== skill)
              )).slice(0, 6).map((relatedSkill) => (
                <button
                  key={relatedSkill}
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full transition-colors"
                  onClick={() => {
                    // This would switch to the new skill
                    console.log('Switch to skill:', relatedSkill);
                  }}
                >
                  {relatedSkill}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
