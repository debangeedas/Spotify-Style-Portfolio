import { Play, Calendar, MapPin, Award, BookOpen, Users, Star, Trophy } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { useProject } from './ProjectContext';
import type { EducationDetail } from './ProjectContext';
import { EDUCATION_DATA, CERTIFICATIONS_DATA } from '../data/education.tsx';
import { HorizontalCarousel } from './HorizontalCarousel';

export function EducationSection() {
  const { setCurrentItem, setIsPanelOpen } = useProject();

  // Use centralized data with fallback and sort by start date (descending - most recent first)
  const education = [...(EDUCATION_DATA || [])].sort((a, b) => {
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return dateB.getTime() - dateA.getTime(); // Descending order
  });
  const certifications = CERTIFICATIONS_DATA || [];

  const handleEducationClick = (edu: EducationDetail) => {
    setCurrentItem(edu);
    setIsPanelOpen(true);
  };

  return (
    <div className="bg-black min-h-screen px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <h1 className="text-white text-3xl md:text-5xl font-black mb-3 md:mb-4">Education</h1>
        <p className="text-gray-400 text-base md:text-lg">
          My academic journey from engineering foundations to software management mastery
        </p>
      </div>

      {/* Academic Background Carousel */}
      <div className="mb-8 md:mb-16">
        <HorizontalCarousel 
          title="" 
          items={education.map(edu => ({
            id: edu.id,
            title: edu.school,
            subtitle: edu.degree,
            image: edu.logo,
            description: `${edu.period} • GPA: ${edu.gpa}`
          }))} 
          showAll={true}
          onItemClick={(item) => {
            const fullEdu = education.find(e => e.id === item.id);
            if (fullEdu) handleEducationClick(fullEdu);
          }}
        />
      </div>

      {/* Academic Excellence Summary */}
      <div className="mb-8 md:mb-16">
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-4 md:mb-6">Academic Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors text-center">
            <Trophy size={32} className="text-yellow-400 mx-auto mb-3" />
            <h3 className="text-white font-medium mb-2">Graduate GPA</h3>
            <p className="text-gray-400 text-sm">Carnegie Mellon</p>
            <p className="text-yellow-400 text-2xl font-bold">3.97/4.0</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors text-center">
            <Star size={32} className="text-blue-400 mx-auto mb-3" />
            <h3 className="text-white font-medium mb-2">Undergraduate GPA</h3>
            <p className="text-gray-400 text-sm">Jadavpur University</p>
            <p className="text-blue-400 text-2xl font-bold">9.28/10</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors text-center">
            <BookOpen size={32} className="text-green-400 mx-auto mb-3" />
            <h3 className="text-white font-medium mb-2">Teaching Role</h3>
            <p className="text-gray-400 text-sm">Graduate TA</p>
            <p className="text-green-400 text-lg font-semibold">3 Courses</p>
          </div>
          <div className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors text-center">
            <Users size={32} className="text-purple-400 mx-auto mb-3" />
            <h3 className="text-white font-medium mb-2">Leadership</h3>
            <p className="text-gray-400 text-sm">Student Organizations</p>
            <p className="text-purple-400 text-lg font-semibold">Multiple Roles</p>
          </div>
        </div>
      </div>

    </div>
  );
}