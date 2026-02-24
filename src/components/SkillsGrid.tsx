import { useState } from 'react';
import { Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProject } from './ProjectContext';
import spotifyExampleImage from 'figma:asset/706de6af87d708fd9b3f1dfe7efaaddc746e4bd9.png';

interface SkillItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  description?: string;
  icon?: string;
}

interface SkillsGridProps {
  title: string;
  items: SkillItem[];
  onItemClick?: (item: SkillItem) => void;
}

export function SkillsGrid({ title, items, onItemClick }: SkillsGridProps) {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const handleItemClick = (e: React.MouseEvent, item: SkillItem) => {
    e.stopPropagation();
    if (onItemClick) {
      onItemClick(item);
    }
  };

  const SkillGridItem = ({ item }: { item: SkillItem }) => (
    <div
      className="group flex items-center bg-gray-900/40 hover:bg-gray-800/60 rounded-lg p-3 md:p-4 transition-all duration-200 cursor-pointer backdrop-blur-sm border border-gray-800/30 hover:border-gray-600/50 min-h-[60px]"
      onMouseEnter={() => setHoveredItem(item.id)}
      onMouseLeave={() => setHoveredItem(null)}
      onClick={(e) => handleItemClick(e, item)}
    >
      <div className="relative flex-shrink-0 mr-3 md:mr-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
          {/* Icon overlay on image */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <span className="text-lg md:text-xl drop-shadow-lg">{item.icon || '💼'}</span>
          </div>
          {/* Background image with lower opacity */}
          <ImageWithFallback
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        {hoveredItem === item.id && (
          <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center pointer-events-none">
            <div className="bg-green-500 text-black p-1.5 rounded-full shadow-lg transition-all duration-200 transform">
              <Play size={10} className="md:w-3 md:h-3" fill="currentColor" />
            </div>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="text-white font-medium text-xs md:text-sm leading-tight">{item.title}</h3>
        {/* <p className="text-gray-400 text-xs truncate hidden md:block">{item.subtitle}</p> */}
      </div>
    </div>
  );

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl font-semibold">{title}</h2>
      </div>
      
      <div className="space-y-3">
        {/* Responsive grid that fills full width */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {items.map((item) => (
            <SkillGridItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}