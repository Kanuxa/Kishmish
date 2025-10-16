import { Award, Briefcase } from "lucide-react";
import { useState } from "react";

const ExperienceTab = () => {
  // const ExperienceTab = ({ profileOwner, profileData }) => {

  const [experience] = useState([
    {
      id: 1,
      company: "TechCorp Azerbaijan",
      position: "Senior Full Stack Developer",
      period: "2023 - İndi",
      description:
        "Böyük miqyaslı web tətbiqlərinin inkişafı və texniki liderlik",
    },
    {
      id: 2,
      company: "Digital Solutions",
      position: "Full Stack Developer",
      period: "2021 - 2023",
      description: "React və Node.js əsaslı tətbiqlərin yaradılması",
    },
    {
      id: 3,
      company: "StartupHub",
      position: "Frontend Developer",
      period: "2019 - 2021",
      description: "Startup şirkətləri üçün müasir interfeslərin hazırlanması",
    },
  ]);

  const [education] = useState([
    {
      id: 1,
      institution: "Azərbaycan Dövlət Neft və Sənaye Universiteti",
      degree: "Komputer Mühəndisliyi, Bakalavr",
      period: "2015 - 2019",
    },
    {
      id: 2,
      institution: "Coursera",
      degree: "Full Stack Web Development Sertifikatı",
      period: "2020",
    },
  ]);

  return (
    <div className="space-y-6">
      {/* Work Experience */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          İş Təcrübəsi
        </h3>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="relative">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Briefcase size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {exp.position}
                  </h4>
                  <p className="text-green-500 font-medium mb-2">
                    {exp.company}
                  </p>
                  <p className="text-sm text-gray-500 mb-2">{exp.period}</p>
                  <p className="text-gray-600">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Təhsil</h3>
        <div className="space-y-6">
          {education.map((edu) => (
            <div key={edu.id} className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Award size={20} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900">
                  {edu.degree}
                </h4>
                <p className="text-green-500 font-medium mb-2">
                  {edu.institution}
                </p>
                <p className="text-sm text-gray-500">{edu.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceTab;
