import { X, Play, Pause, Heart, MoreHorizontal, Share, ExternalLink, Github, Calendar, Users, Code, Star, Award, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProject } from './ProjectContext';

interface ProjectDetail {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  longDescription: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  duration: string;
  teamSize: string;
  status: string;
  category: 'project' | 'case-study' | 'breakdown';
}

interface ProjectDetailPanelProps {
  project: ProjectDetail | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetailPanel({ project, isOpen, onClose }: ProjectDetailPanelProps) {
  const { isPlaying, setIsPlaying } = useProject();

  if (!project) return null;

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={`fixed top-0 right-0 h-full w-[400px] bg-gray-950 z-50 transform transition-transform duration-300 ease-in-out overflow-hidden border-l border-gray-800 ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h2 className="text-white text-lg font-medium">Project Details</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
        >
          <X size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="overflow-y-auto h-full pb-20">
        {/* Project Hero */}
        <div className="relative">
          <div className="aspect-square w-full">
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
          
          {/* Project Info Overlay */}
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
          </div>
        </div>
        
        {/* Project Description */}
        <div className="px-6 py-4 border-b border-gray-800">
          <h3 className="text-white font-medium mb-3">About this project</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{project.longDescription}</p>
        </div>

        {/* Project Stats */}
        <div className="px-6 py-4 border-b border-gray-800">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Calendar size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Duration</p>
                <p className="text-white text-sm">{project.duration}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users size={16} className="text-gray-400" />
              <div>
                <p className="text-gray-400 text-xs">Team Size</p>
                <p className="text-white text-sm">{project.teamSize}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="px-6 py-4 border-b border-gray-800">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <Code size={16} className="mr-2" />
            Skills on display
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs transition-colors cursor-pointer"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Spacing for Music Player */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}