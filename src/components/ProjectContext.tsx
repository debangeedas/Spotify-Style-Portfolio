import { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';

interface ProjectDetail {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  longDescription: string;
  techStack: string[];
  skills: string[]; // New field for skills tags
  liveUrl?: string;
  githubUrl?: string;
  notionUrl?: string; // New field for Notion page URLs
  duration: string;
  teamSize: string;
  status: string;
  category: 'project' | 'case-study' | 'breakdown';
}

interface ExperienceDetail {
  id: number;
  company: string;
  position: string;
  period: string;
  startDate: string;
  endDate: string | null;
  location: string;
  duration: string;
  logo: string;
  description: string;
  longDescription: string;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
  skills: string[]; // Maps to key skills for filtering
  teamSize: string;
  companyUrl?: string;
  linkedinUrl?: string;
  notionUrl?: string; // New field for Notion page URLs
  category: 'experience';
}

interface EducationDetail {
  id: number;
  degree: string;
  school: string;
  period: string;
  startDate: string;
  endDate: string | null;
  location: string;
  duration?: string;
  logo: string;
  image?: string;
  description: string;
  longDescription?: string;
  gpa?: string;
  courses: string[];
  activities?: string[];
  achievements?: string[];
  schoolUrl?: string;
  notionUrl?: string;
  category: 'education';
}

interface LeadershipDetail {
  id: number;
  title: string;
  organization: string;
  period: string;
  startDate: string;
  endDate: string | null;
  location: string;
  duration: string;
  logo: string;
  description: string;
  longDescription: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
  teamSize?: string;
  organizationUrl?: string;
  linkedinUrl?: string;
  notionUrl?: string;
  category: 'leadership';
}

type DetailItem = ProjectDetail | ExperienceDetail | EducationDetail | LeadershipDetail;

interface BackgroundSong {
  title: string;
  artist: string;
  album: string;
  image: string;
  duration: string;
  audioUrl: string;
}

interface ProjectContextType {
  currentItem: DetailItem | null;
  setCurrentItem: (item: DetailItem | null) => void;
  currentProject: ProjectDetail | null;
  setCurrentProject: (project: ProjectDetail | null) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  isPanelOpen: boolean;
  setIsPanelOpen: (open: boolean) => void;
  isSkillsPanelOpen: boolean;
  setIsSkillsPanelOpen: (open: boolean) => void;
  selectedSkill: string | null;
  setSelectedSkill: (skill: string | null) => void;
  backgroundSong: BackgroundSong;
  isBackgroundMusicPlaying: boolean;
  setIsBackgroundMusicPlaying: (playing: boolean) => void;
  audioRef: React.RefObject<HTMLAudioElement>;
  currentTime: number;
  setCurrentTime: (time: number) => void;
  volume: number;
  setVolume: (volume: number) => void;
  autoplayBlocked: boolean;
  setAutoplayBlocked: (blocked: boolean) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

const backgroundSong: BackgroundSong = {
  title: "Can't Stop the Feeling!",
  artist: "Justin Timberlake",
  album: "Trolls (Original Motion Picture Soundtrack)",
  image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop",
  duration: "3:56",
  // Using a placeholder audio URL - in a real implementation, this would be the actual song file
  audioUrl: "https://www.dropbox.com/scl/fi/2ul3pe1vcx3tg7cx8wo9s/CAN-T-STOP-THE-FEELING-Justin-Timberlake.wav?rlkey=fpxzawcb1vsbizw7pavfd3ms5&st=8ez14xop&raw=1" // Placeholder
};

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [currentItem, setCurrentItem] = useState<DetailItem | null>(null);
  const [currentProject, setCurrentProject] = useState<ProjectDetail | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPanelOpen, setIsPanelOpenState] = useState(false);
  const [isSkillsPanelOpen, setIsSkillsPanelOpenState] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [isBackgroundMusicPlaying, setIsBackgroundMusicPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  // Custom setters that ensure mutual exclusivity
  const setIsPanelOpen = (open: boolean) => {
    setIsPanelOpenState(open);
    // Close skills panel when detail panel opens
    if (open) {
      setIsSkillsPanelOpenState(false);
      setSelectedSkill(null);
    }
  };

  const setIsSkillsPanelOpen = (open: boolean) => {
    setIsSkillsPanelOpenState(open);
    // Close detail panel when skills panel opens
    if (open) {
      setIsPanelOpenState(false);
    }
  };

  // Sync currentProject with currentItem when it's a project
  useEffect(() => {
    if (currentItem && currentItem.category !== 'experience' && currentItem.category !== 'education' && currentItem.category !== 'leadership') {
      setCurrentProject(currentItem as ProjectDetail);
    } else {
      setCurrentProject(null);
    }
  }, [currentItem]);

  // Auto-play background music when component mounts
  useEffect(() => {
    const tryAutoplay = async () => {
      if (audioRef.current) {
        try {
          audioRef.current.volume = volume;
          audioRef.current.loop = true;
          await audioRef.current.play();
          setIsBackgroundMusicPlaying(true);
          setIsPlaying(true);
        } catch (error) {
          console.log('Autoplay blocked by browser policy');
          setAutoplayBlocked(true);
        }
      }
    };

    // Attempt autoplay after a short delay - only run once on mount
    const timer = setTimeout(tryAutoplay, 1000);
    return () => clearTimeout(timer);
  }, []); // Remove volume dependency to prevent infinite loop

  // Handle user interaction to start music if autoplay was blocked
  useEffect(() => {
    const handleFirstUserInteraction = async () => {
      if (autoplayBlocked && audioRef.current && !isBackgroundMusicPlaying) {
        try {
          await audioRef.current.play();
          setIsBackgroundMusicPlaying(true);
          setIsPlaying(true);
          setAutoplayBlocked(false);
        } catch (error) {
          console.log('Failed to start audio on user interaction');
        }
      }
    };

    if (autoplayBlocked) {
      const cleanup = () => {
        document.removeEventListener('click', handleFirstUserInteraction);
        document.removeEventListener('keydown', handleFirstUserInteraction);
      };

      document.addEventListener('click', handleFirstUserInteraction, { once: true });
      document.addEventListener('keydown', handleFirstUserInteraction, { once: true });

      return cleanup;
    }
  }, [autoplayBlocked, isBackgroundMusicPlaying]);

  // Update current time
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    audio.addEventListener('timeupdate', updateTime);
    return () => audio.removeEventListener('timeupdate', updateTime);
  }, []);

  // Handle play/pause state changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && isBackgroundMusicPlaying) {
      audio.play().catch(console.error);
    } else if (!isBackgroundMusicPlaying) {
      audio.pause();
    }
  }, [isPlaying, isBackgroundMusicPlaying]);

  // Handle volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <ProjectContext.Provider value={{
      currentItem,
      setCurrentItem,
      currentProject,
      setCurrentProject,
      isPlaying,
      setIsPlaying,
      scrollProgress,
      setScrollProgress,
      isPanelOpen,
      setIsPanelOpen,
      isSkillsPanelOpen,
      setIsSkillsPanelOpen,
      selectedSkill,
      setSelectedSkill,
      backgroundSong,
      isBackgroundMusicPlaying,
      setIsBackgroundMusicPlaying,
      audioRef,
      currentTime,
      setCurrentTime,
      volume,
      setVolume,
      autoplayBlocked,
      setAutoplayBlocked
    }}>
      {children}
      {/* Hidden audio element for background music */}
      <audio
        ref={audioRef}
        preload="auto"
        loop
        style={{ display: 'none' }}
      >
        <source src={backgroundSong.audioUrl} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}

export type { ProjectDetail, ExperienceDetail, EducationDetail, LeadershipDetail, DetailItem };