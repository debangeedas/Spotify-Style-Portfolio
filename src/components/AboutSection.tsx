import React from 'react';
import { MapPin, Calendar, Building, GraduationCap, Award, ExternalLink, Mail, Phone, FileText } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {

  const technicalSkills = [
    'Java', 'JavaScript', 'TypeScript', 'React', 'Redux', 'Node.js', 'Python', 'SQL', 'MongoDB', 'Neo4j', 
    'Spark', 'Hadoop', 'AI/ML', 'GenAI', 'Agentic AI', 'BPMN', 'Kubernetes', 'Docker', 'Kafka', 'AWS', 'Git'
  ];

  const productSkills = [
    'User Research', 'Product Strategy', 'PRD', 'Product Roadmap', 'Feature Prioritization', 'UX Design', 'Prototyping',
    'Human-Computer Interaction', 'A/B Testing', 'Figma', 'Wireframing', 'Market Research', 'Stakeholder Management', 
    'Data Analytics', 'Financial Analysis', 'Presentation', 'Written and Verbal Communication' 
  ];

  const projectSkills = [
    'Agile Development', 'Scrum', 'Kanban', 'SDLC', 'CI/CD', 'Asana', 'Jira', 'Confluence', 'MS-Excel', 
    'Stakeholder Management', 'Risk Management', 'Presentation', 'Documentation', 'Written and Verbal Communication' 
  ];

  return (
    <div className="bg-black min-h-screen px-4 md:px-8 py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-white text-3xl md:text-5xl font-black mb-3 md:mb-4">About Me</h1>
        <p className="text-gray-400 text-base md:text-lg">Get to know more about my background, skills, and journey</p>
      </div>

      {/* Bio Section */}
      <div className="mb-8 md:mb-12 bg-gray-900 rounded-lg p-4 md:p-8">
        <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0 mx-auto md:mx-0">
            <ImageWithFallback
              src="https://www.dropbox.com/scl/fi/450p9vg6jt8xg6q3ccaby/picture.jpg?rlkey=2jv1flid25kjgjrs992oyz1q1&st=kr1fsyuj&raw=1"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-white text-xl md:text-2xl font-semibold mb-3 md:mb-4">Hello, I'm Debangee!</h2>
            <p className="text-gray-300 text-base md:text-lg mb-3 md:mb-4">
              A graduate student at Carnegie Mellon University, pursuing a Master's in Software Management.
              Over nearly three years at GS, I worked across full-stack development, big data infrastructure, 
              and data analysis — building systems that were scalable and cross-functional by design.
            </p>
            <h2 className="text-white text-xl md:text-2xl font-semibold mb-3 md:mb-4">Why Product?</h2>
            <p className="text-gray-300 text-base md:text-lg mb-3 md:mb-4">
              While I loved solving technical problems, what truly energized me was engaging with users, uncovering pain points, 
              aligning stakeholders, and driving outcomes beyond code. I've taken ownership of features end-to-end, 
              but the parts that stuck with me most were centered around user empathy, interaction design, and product thinking.
            </p>
          </div>
        </div>
      </div>

      {/* Skills Section - Chip Style */}
      <div className="bg-gray-900 rounded-lg p-6 gap-8 mb-12">
        <h3 className="text-white text-xl font-semibold mb-4 flex items-center">
          <span className="mr-2">💻</span>
          Product Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {productSkills.map((skill) => (
            <span
              key={skill}
              className="bg-gray-800 text-green-400 px-3 py-1 rounded-full text-sm border border-gray-700 hover:border-green-400 transition-colors cursor-pointer"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-white text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">💻</span>
            Technical Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {technicalSkills.map((skill) => (
              <span
                key={skill}
                className="bg-gray-800 text-yellow-400 px-3 py-1 rounded-full text-sm border border-gray-700 hover:border-yellow-400 transition-colors cursor-pointer"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-white text-xl font-semibold mb-4 flex items-center">
            <span className="mr-2">📊</span>
            Project Management Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {projectSkills.map((skill) => (
              <span
                key={skill}
                className="bg-gray-800 text-blue-400 px-3 py-1 rounded-full text-sm border border-gray-700 hover:border-blue-400 transition-colors cursor-pointer"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Resume Section */}
      <div className="mb-12 bg-gray-900 rounded-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-3xl font-semibold flex items-center">
            <FileText className="mr-3 text-green-500" size={32} />
            My Resume
          </h2>
          <a 
            href="https://www.dropbox.com/scl/fi/wcpuxah6jb7giigpuenly/Debangee_Das_PM_Fin.pdf?rlkey=bizbennf3g3enfe2o8llntb0b&st=2ygd1big&dl=1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-black px-6 py-3 rounded-full flex items-center space-x-2 transition-colors"
          >
            <ExternalLink size={20} />
            <span>Download PDF</span>
          </a>
        </div>
        
        {/* Resume Embed Area */}
        <div className="bg-gray-800 rounded-lg overflow-hidden" style={{ height: '800px' }}>
          <iframe
            src="https://www.dropbox.com/scl/fi/wcpuxah6jb7giigpuenly/Debangee_Das_PM_Fin.pdf?rlkey=bizbennf3g3enfe2o8llntb0b&st=2ygd1big&raw=1"
            className="w-full h-full"
            title="Resume"
            style={{ border: 'none' }}
          />
        </div>
      </div>

      {/* Contact Section */}
      <div className="mb-12">
        <h2 className="text-white text-4xl font-semibold mb-8">Get In Touch</h2>
        
        <div>
          <h3 className="text-white text-2xl font-semibold mb-6">Let's Connect</h3>
          <p className="text-gray-400 mb-8">
            I'm always open to discussing new opportunities, interesting projects, 
            or just having a chat about technology and development.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="text-black" size={20} />
              </div>
              <div>
                <p className="text-gray-400">Email</p>
                <a href="mailto:debangee.das@outlook.com" className="text-white hover:text-green-400 transition-colors">
                  debangee.das@outlook.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="text-black" size={20} />
              </div>
              <div>
                <p className="text-gray-400">Phone</p>
                <a href="tel:+16502209982" className="text-white hover:text-green-400 transition-colors">
                  +1 (650) 220-9982
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="text-black" size={20} />
              </div>
              <div>
                <p className="text-gray-400">Location</p>
                <p className="text-white">Mountain View, CA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
