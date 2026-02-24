import { HorizontalCarousel } from './HorizontalCarousel';
import { useProject, type LeadershipDetail } from './ProjectContext';
import { LEADERSHIP_DATA } from '../data/leadership';

export function LeadershipSection() {
  const { setCurrentItem, setIsPanelOpen } = useProject();

  // Sort leadership data by start date (descending - most recent first)
  const sortedLeadership = [...LEADERSHIP_DATA].sort((a, b) => {
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return dateB.getTime() - dateA.getTime(); // Descending order
  });

  const handleLeadershipClick = (leadership: any) => {
    // Find the original leadership item by id
    const originalItem = sortedLeadership.find(item => item.id === leadership.id);
    if (originalItem) {
      setCurrentItem(originalItem);
      setIsPanelOpen(true);
    }
  };

  // Map leadership data to carousel format
  const carouselItems = sortedLeadership.map(leadership => ({
    id: leadership.id,
    title: leadership.title,
    subtitle: leadership.organization,
    logo: leadership.logo,
    description: leadership.description
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Leadership Experience
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl">
            Driving impact through leadership roles in various organizations, 
            building teams, and creating positive change in communities.
          </p>
        </div>

        {/* Leadership Carousel */}
        <div className="space-y-8">
          <HorizontalCarousel
            title=""
            items={carouselItems}
            onItemClick={handleLeadershipClick}

          />
        </div>
      </div>
    </div>
  );
}

// Export function to get all leadership data for use in other components
export function getAllLeadership(): LeadershipDetail[] {
  return LEADERSHIP_DATA;
}