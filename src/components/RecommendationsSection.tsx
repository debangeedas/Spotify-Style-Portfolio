import { Star, Quote, Linkedin, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function RecommendationsSection() {
  const recommendations = [
    {
      id: 1,
      name: 'Alok Rathi',
      company: 'Google',
      text: 'I worked with Debangee during my tenure at Goldman Sachs. As a college graduate freshly entering the corporate world, Debangee was always eager to learn and understand the product, its working and the rationale behind it, at product as well as engineering level.\n Along with being a capable engineer, she was also an excellent team player. Working with Debangee was always easy, she would take firm stand on principles, with an open mind with flexibility to change her perspective when presented with relevant information. While she excelled at her individual contribution, she also showed remarkable agility and skills for cross team collaborations. Explaining the product nuiances to sister teams comes naturally to Debangee. She would maintain the high standards of quiality during implementation, while at the same time keeping an eye on the end goals of products by continuously gauging the metric and key results.',
      relationship: 'Worked together at Goldman Sachs, was a senior teammate',
      linkedinUrl: 'https://www.linkedin.com/in/alok-r-55a368b2'
    },
    {
      id: 2,
      name: 'Riya Gupta',
      company: 'Rubrik',
      text: "I've had the pleasure of working closely with Debangee during her time at Goldman Sachs, and I can confidently say she is one of the most promising professionals I've encountered. Her communication skills are truly exceptional, making complex concepts easily understandable for both technical and non-technical team members alike. This clarity of thought extends to her work, where she consistently demonstrates a deep understanding of the concepts at hand. Moreover, Debangee excels in collaboration. She works seamlessly with others, fostering a positive team environment and ensuring that projects move forward smoothly. Whether it's brainstorming in a team meeting or coordinating with cross-functional teams, Debangee always brings a spirit of cooperation and mutual respect. I highly recommend Debangee for any opportunity where communication, clarity, and collaboration are valued. She will undoubtedly be a great asset to any team.",
      relationship: 'Worked together at Goldman Sachs, was a senior teammate',
      linkedinUrl: 'https://www.linkedin.com/in/riya-gupta-433405162'
    },
    {
      id: 3,
      name: 'Gunjan Singh',
      company: 'Microsoft',
      text: "I had the pleasure of working with Debangee at Goldman Sachs, and I can confidently say she's a great person to work with. She has a knack for solving complex problems with ease and always delivers high-quality work. Her attention to detail and dedication to getting things done right made her a key player on our team. What stood out the most was her proactive approach. Debangee didn’t just wait for tasks; she took initiative, identified potential issues before they became problems, and offered innovative solutions. She was also an excellent team player, always willing to help others, share her knowledge, and collaborate effectively across different teams. Any team would be lucky to have her.",
      relationship: 'Worked together at Goldman Sachs, was a senior teammate',
      linkedinUrl: 'https://www.linkedin.com/in/gunnu13'
    },
    {
      id: 4,
      name: 'Punith Rajendran',
      company: 'Goldman Sachs',
      text: 'Debangee is a dedicated and driven professional with a strong passion for software development. Her commitment to delivering high-quality work is evident in her meticulous attention to detail and proactive approach to problem-solving. Throughout her time at the firm, Debangee was instrumental in delivering value to our stakeholders, where her technical skills and creativity made a significant impact. Moreover, she showed a remarkable ability to collaborate with team members and stakeholders, always willing to share knowledge and support others. Her dedication, combined with her strong work ethic and continuous desire to learn, sets a stellar example for others. It was a pleasure to work alongside her, and I look forward to seeing her future accomplishments.',
      relationship: 'Worked together at Goldman Sachs, was a senior teammate',
      linkedinUrl: 'https://www.linkedin.com/in/punith-r'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}
      />
    ));
  };

  return (
    <div className="bg-black min-h-screen px-4 md:px-8 py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-white text-3xl md:text-5xl font-black mb-3 md:mb-4">Recommendations</h1>
        <p className="text-gray-400 text-base md:text-lg">What colleagues say about working with me</p>
      </div>

      {/* Stats */}
      {/* <div className="grid grid-cols-3 gap-6 mb-12">
        <div className="bg-gray-900 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">25+</div>
          <p className="text-gray-400">LinkedIn Recommendations</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-2">4.9</div>
          <div className="flex justify-center mb-2">
            {renderStars(5)}
          </div>
          <p className="text-gray-400">Average Rating</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-purple-400 mb-2">98%</div>
          <p className="text-gray-400">Would Recommend</p>
        </div>
      </div> */}

      {/* Recommendations Grid */}
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors group">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div>
                  <h3 className="text-white font-semibold">{rec.name}</h3>
                  <p className="text-gray-400 text-sm">{rec.position}</p>
                  <p className="text-green-400 text-sm">{rec.company}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={rec.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Quote */}
            <div className="relative mb-4">
              <Quote className="absolute -top-2 -left-2 text-gray-700" size={24} />
              <p className="text-gray-300 text-sm leading-relaxed pl-6 italic">
                "{rec.text}"
              </p>
            </div>

            {/* Relationship */}
            <div className="flex items-center justify-between">
              <p className="text-gray-500 text-xs">{rec.relationship}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}