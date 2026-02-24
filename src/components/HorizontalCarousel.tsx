import { useState, useRef, useEffect } from 'react';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CarouselItem {
  id: number;
  title: string;
  subtitle: string;
  image?: string;
  logo?: string;
  description?: string;
  icon?: string;
}

interface HorizontalCarouselProps {
  title: string;
  items: CarouselItem[];
  showAll?: boolean;
  onItemClick?: (item: CarouselItem) => void;
  onPlayClick?: (item: CarouselItem) => void;
}

/**
 * HorizontalCarousel - A reusable carousel component with navigation arrows
 * 
 * Features:
 * - Consistent tile sizing (240px width, square aspect ratio)
 * - Navigation arrows that appear conditionally based on scroll position
 * - Smooth scrolling by 80% of container width
 * - Drag scrolling functionality
 * - Hover effects with play button overlay
 * 
 * Used across: HomeSection (Made for You), ProjectsSection, EducationSection
 */
export function HorizontalCarousel({ title, items, showAll = false, onItemClick, onPlayClick }: HorizontalCarouselProps) {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check scroll position to show/hide arrows
  const checkScrollPosition = () => {
    if (!scrollRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
  };

  // Set up scroll listener and initial check
  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    checkScrollPosition();
    scrollElement.addEventListener('scroll', checkScrollPosition);
    
    // Check on resize as well
    const handleResize = () => {
      setTimeout(checkScrollPosition, 100);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      scrollElement.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', handleResize);
    };
  }, [items]);

  // Arrow navigation functions
  const scrollToLeft = () => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };

  const scrollToRight = () => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleItemClick = (item: CarouselItem) => {
    if (!isDragging && onItemClick) {
      onItemClick(item);
    }
  };

  const handlePlayClick = (e: React.MouseEvent, item: CarouselItem) => {
    e.stopPropagation();
    if (onPlayClick) {
      onPlayClick(item);
    } else if (onItemClick) {
      onItemClick(item);
    }
  };

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl font-semibold">{title}</h2>
        {showAll && (
          <button className="text-gray-400 hover:text-white text-sm transition-colors">
            Show all
          </button>
        )}
      </div>
      
      <div className="relative group">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={scrollToLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={scrollToRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        )}

        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing pb-4"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
        {items.map((item) => (
          <div
            key={item.id}
            className="carousel-tile bg-gray-900 p-3 md:p-4 rounded-lg hover:bg-gray-800 transition-colors group cursor-pointer flex-shrink-0"
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => handleItemClick(item)}
          >
            <div className="relative mb-4">
              <div className="w-full aspect-square rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={item.image || item.logo || ''}
                  alt={item.title}
                  className="carousel-tile-image rounded-lg"
                />
              </div>
              {hoveredItem === item.id && (
                <button
                  className="absolute bottom-2 right-2 bg-green-500 text-black p-2 rounded-full shadow-lg transition-all duration-200 transform translate-y-0 hover:scale-105"
                  onClick={(e) => handlePlayClick(e, item)}
                >
                  <Play size={16} fill="currentColor" />
                </button>
              )}
            </div>
            <div>
              <h3 className="text-white font-medium mb-1 truncate">{item.title}</h3>
              <p className="text-gray-400 text-sm truncate">{item.subtitle}</p>
              {item.description && (
                <p className="text-gray-500 text-xs mt-2 line-clamp-2">{item.description}</p>
              )}
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}