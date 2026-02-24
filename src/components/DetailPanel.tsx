import { X, Play, Pause, Heart, MoreHorizontal, Share, ExternalLink, Github, Calendar, Users, Code, Star, Award, ArrowRight, MapPin, Building, GraduationCap, BookOpen, Trophy, Linkedin, FileText, Target } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProject } from './ProjectContext';
import type { DetailItem, ProjectDetail, ExperienceDetail, EducationDetail, LeadershipDetail } from './ProjectContext';

interface DetailPanelProps {
  item: DetailItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DetailPanel({ item, isOpen, onClose }: DetailPanelProps) {
  const { isPlaying, setIsPlaying } = useProject();
  const [panelWidth, setPanelWidth] = useState(typeof window !== 'undefined' && window.innerWidth >= 768 ? '400px' : '100%');

  useEffect(() => {
    const handleResize = () => {
      setPanelWidth(window.innerWidth >= 768 ? '400px' : '100%');
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!item) return null;

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleViewFullDetails = () => {
    if (item.notionUrl) {
      // Open Notion page in new tab
      window.open(item.notionUrl, '_blank', 'noopener,noreferrer');
    } else {
      // Fallback if no Notion URL is provided
      console.log(`No Notion page available for: ${getItemTitle(item)}`);
    }
  };

  const getItemTitle = (item: DetailItem): string => {
    switch (item.category) {
      case 'experience':
        return (item as ExperienceDetail).position;
      case 'education':
        return (item as EducationDetail).degree;
      case 'leadership':
        return (item as LeadershipDetail).title;
      default:
        return (item as ProjectDetail).title;
    }
  };

  const getItemSubtitle = (item: DetailItem): string => {
    switch (item.category) {
      case 'experience':
        return (item as ExperienceDetail).company;
      case 'education':
        return (item as EducationDetail).school;
      case 'leadership':
        return (item as LeadershipDetail).organization;
      default:
        return (item as ProjectDetail).subtitle;
    }
  };

  const formatDate = (dateString: string | null): string => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const renderProjectContent = (project: ProjectDetail) => {
    // Provide default values for all arrays to prevent undefined errors
    const techStack = project.techStack || [];
    const liveUrl = project.liveUrl;

    const handleLiveUrlView = () => {
      window.open(liveUrl, '_blank', 'noopener,noreferrer');
    };

    return (
      <>
        {/* View Live URL Button */}
        {liveUrl ? <div className="px-4 md:px-6 py-4 border-b border-gray-800">
          <button
            onClick={handleLiveUrlView}
            className={`w-full font-medium py-3 px-4 rounded-full transition-colors flex items-center justify-center space-x-2 text-sm md:text-base ${
              liveUrl 
                ? 'bg-green-500 hover:bg-green-400 text-black' 
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
            title='Open Live URL'
          >
            <FileText size={16} />
            <span className="truncate">View Live URL</span>
            {liveUrl && <ExternalLink size={16} className="flex-shrink-0" />}
          </button>
        </div> : <></>}
        {/* Tech Stack */}
        {techStack.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Code size={16} className="mr-2" />
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs transition-colors cursor-pointer"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </>
    );
  };

  const renderExperienceContent = (experience: ExperienceDetail) => {
    // Provide default values for all arrays to prevent undefined errors
    const responsibilities = experience.responsibilities || [];
    const achievements = experience.achievements || [];
    const techStack = experience.techStack || [];

    // Check if any action buttons should be shown
    const hasActionButtons = experience.companyUrl || experience.linkedinUrl || experience.notionUrl;

    return (
      <>
        {/* Action Buttons - Only render if at least one URL exists */}
        {hasActionButtons && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <div className="flex space-x-3">
              {experience.companyUrl && (
                <a
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
                >
                  <Building size={14} className="mr-2" />
                  Company Website
                </a>
              )}
              {experience.linkedinUrl && (
                <a
                  href={experience.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
                >
                  <Linkedin size={14} className="mr-2" />
                  LinkedIn
                </a>
              )}
              {experience.notionUrl && (
                <a
                  href={experience.notionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
                >
                  <FileText size={14} className="mr-2" />
                  Details
                </a>
              )}
            </div>
          </div>
        )}

        {/* Experience Stats */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Calendar size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Period</p>
                <p className="text-white text-sm">
                  {formatDate(experience.startDate)} - {formatDate(experience.endDate)}
                </p>
              </div>
            </div>
            {experience.location && (
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs">Location</p>
                  <p className="text-white text-sm">{experience.location}</p>
                </div>
              </div>
            )}
            {experience.teamSize && (
              <div className="flex items-center space-x-3">
                <Users size={16} className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs">Team Size</p>
                  <p className="text-white text-sm">{experience.teamSize}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Technologies */}
        {techStack.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Code size={16} className="mr-2" />
              Skills Developed
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs transition-colors cursor-pointer"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Key Responsibilities */}
        {responsibilities.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3">Key Responsibilities</h3>
            <div className="space-y-2">
              {responsibilities.slice(0, 5).map((responsibility, idx) => (
                <div key={`responsibility-${idx}`} className="flex items-start space-x-2">
                  <Star size={12} className="text-blue-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{responsibility}</p>
                </div>
              ))}
            </div>
            {responsibilities.length > 5 && experience.notionUrl && (
              <a
                href={experience.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-sm mt-2 transition-colors inline-flex items-center space-x-1"
              >
                <span>View all responsibilities</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Award size={16} className="mr-2" />
              Key Achievements
            </h3>
            <div className="space-y-2">
              {achievements.slice(0, 3).map((achievement, idx) => (
                <div key={`achievement-${idx}`} className="flex items-start space-x-2">
                  <Trophy size={12} className="text-yellow-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{achievement}</p>
                </div>
              ))}
            </div>
            {achievements.length > 3 && experience.notionUrl && (
              <a
                href={experience.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 text-sm mt-2 transition-colors inline-flex items-center space-x-1"
              >
                <span>View all achievements</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </>
    );
  };

  const renderEducationContent = (education: EducationDetail) => {
    // Provide default values for all arrays to prevent undefined errors
    const courses = education.courses || [];
    const achievements = education.achievements || [];
    const activities = education.activities || [];

    return (
      <>
        {/* Action Buttons */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="flex space-x-3">
            {education.schoolUrl && (
              <a
                href={education.schoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
              >
                <ExternalLink size={14} className="mr-2" />
                School Website
              </a>
            )}
          </div>
        </div>

        {/* Education Stats */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Calendar size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Duration</p>
                <p className="text-white text-sm">{education.duration || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Location</p>
                <p className="text-white text-sm">{education.location || 'N/A'}</p>
              </div>
            </div>
            {education.gpa && (
              <div className="flex items-center space-x-3">
                <GraduationCap size={16} className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs">GPA</p>
                  <p className="text-white text-sm">{education.gpa}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Relevant Courses */}
        {courses.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <BookOpen size={16} className="mr-2" />
              Relevant Courses
            </h3>
            <div className="flex flex-wrap gap-2">
              {courses.map((course, index) => (
                <span
                  key={`${course}-${index}`}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs transition-colors cursor-pointer"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Academic Achievements */}
        {achievements.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Award size={16} className="mr-2" />
              Academic Achievements
            </h3>
            <div className="space-y-2">
              {achievements.slice(0, 5).map((achievement, idx) => (
                <div key={`achievement-${idx}`} className="flex items-start space-x-2">
                  <Trophy size={12} className="text-purple-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{achievement}</p>
                </div>
              ))}
            </div>
            {achievements.length > 5 && education.notionUrl && (
              <a
                href={education.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 text-sm mt-2 transition-colors inline-flex items-center space-x-1"
              >
                <span>View all achievements</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}

        {/* Activities & Organizations */}
        {activities.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3">Activities & Organizations</h3>
            <div className="space-y-2">
              {activities.slice(0, 5).map((activity, idx) => (
                <div key={`activity-${idx}`} className="flex items-start space-x-2">
                  <Star size={12} className="text-green-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{activity}</p>
                </div>
              ))}
            </div>
            {activities.length > 5 && education.notionUrl && (
              <a
                href={education.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 text-sm mt-2 transition-colors inline-flex items-center space-x-1"
              >
                <span>View all activities</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </>
    );
  };

  const renderLeadershipContent = (leadership: LeadershipDetail) => {
    // Provide default values for all arrays to prevent undefined errors
    const responsibilities = leadership.responsibilities || [];
    const skills = leadership.skills || [];
    const achievements = leadership.achievements || [];

    return (
      <>
        {/* Action Buttons */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="flex space-x-3">
            {leadership.organizationUrl && (
              <a
                href={leadership.organizationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
              >
                <Building size={14} className="mr-2" />
                Organization Website
              </a>
            )}
            {leadership.linkedinUrl && (
              <a
                href={leadership.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
              >
                <Linkedin size={14} className="mr-2" />
                LinkedIn
              </a>
            )}
            {leadership.notionUrl && (
              <a
                href={leadership.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition-colors text-sm"
              >
                <FileText size={14} className="mr-2" />
                Details
              </a>
            )}
          </div>
        </div>

        {/* Leadership Stats */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Calendar size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Period</p>
                <p className="text-white text-sm">
                  {formatDate(leadership.startDate)} - {formatDate(leadership.endDate)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Location</p>
                <p className="text-white text-sm">{leadership.location || 'N/A'}</p>
              </div>
            </div>
            {leadership.teamSize && (
              <div className="flex items-center space-x-3">
                <Users size={16} className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-xs">Team Size</p>
                  <p className="text-white text-sm">{leadership.teamSize}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Target size={16} className="mr-2" />
              Skills Developed
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs transition-colors cursor-pointer"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Key Responsibilities */}
        {responsibilities.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3">Key Responsibilities</h3>
            <div className="space-y-2">
              {responsibilities.slice(0, 5).map((responsibility, idx) => (
                <div key={`responsibility-${idx}`} className="flex items-start space-x-2">
                  <Star size={12} className="text-green-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{responsibility}</p>
                </div>
              ))}
            </div>
            {responsibilities.length > 5 && leadership.notionUrl && (
              <a
                href={leadership.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 text-sm mt-2 transition-colors inline-flex items-center space-x-1"
              >
                <span>View all responsibilities</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Award size={16} className="mr-2" />
              Key Achievements
            </h3>
            <div className="space-y-2">
              {achievements.slice(0, 3).map((achievement, idx) => (
                <div key={`achievement-${idx}`} className="flex items-start space-x-2">
                  <Trophy size={12} className="text-yellow-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{achievement}</p>
                </div>
              ))}
            </div>
            {achievements.length > 3 && leadership.notionUrl && (
              <a
                href={leadership.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 text-sm mt-2 transition-colors inline-flex items-center space-x-1"
              >
                <span>View all achievements</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </>
    );
  };

  return (
    <div 
      className={`fixed top-0 right-0 h-full bg-gray-950 z-50 transform transition-transform duration-300 ease-in-out overflow-hidden border-l border-gray-800 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      style={{ width: panelWidth }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h2 className="text-white text-base md:text-lg font-medium">
          {item.category === 'experience' ? 'Experience Details' : 
           item.category === 'education' ? 'Education Details' :
           item.category === 'leadership' ? 'Leadership Details' : 
           'Project Details'}
        </h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
          aria-label="Close panel"
        >
          <X size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="overflow-y-auto h-full pb-20">
        {/* Hero Section */}
        <div className="relative">
          <div className="aspect-square w-full">
            <ImageWithFallback
              src={item.logo || item.image}
              alt={getItemTitle(item)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
          
          {/* Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center space-x-4 mb-4">
              <button
                onClick={handlePlayPause}
                className="bg-green-500 hover:bg-green-400 text-black p-3 rounded-full transition-all duration-200 hover:scale-105"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Heart size={24} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Share size={24} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <MoreHorizontal size={24} />
              </button>
            </div>
            
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{getItemTitle(item)}</h1>
              <p className="text-gray-300 text-base md:text-lg mb-2">{getItemSubtitle(item)}</p>
            </div>
          </div>
        </div>

        {/* View Full Details Button - Only show if Notion URL exists */}
        {item.notionUrl && (
          <div className="px-4 md:px-6 py-4 border-b border-gray-800">
            <button
              onClick={handleViewFullDetails}
              className="w-full font-medium py-3 px-4 rounded-full transition-colors flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-400 text-black text-sm md:text-base"
              title="Open detailed documentation in Notion"
            >
              <FileText size={16} />
              <span className="truncate">View Full Details</span>
              <ExternalLink size={16} className="flex-shrink-0" />
            </button>
          </div>
        )}

        {/* Description */}
        <div className="px-4 md:px-6 py-4 border-b border-gray-800">
          <h3 className="text-white font-medium mb-3 text-sm md:text-base">About</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{item.longDescription || item.description || 'No description available.'}</p>
        </div>

        {/* Dynamic Content Based on Type */}
        {item.category === 'experience' && renderExperienceContent(item as ExperienceDetail)}
        {item.category === 'education' && renderEducationContent(item as EducationDetail)}
        {item.category === 'leadership' && renderLeadershipContent(item as LeadershipDetail)}
        {item.category !== 'experience' && item.category !== 'education' && item.category !== 'leadership' && renderProjectContent(item as ProjectDetail)}

        {/* Bottom Spacing for Music Player */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}