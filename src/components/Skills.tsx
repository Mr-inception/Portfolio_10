
import React from 'react';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
  

  const developmentSkills = [
    { name: 'HTML/CSS/JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Node.js', level: 75 },
    { name: 'TypeScript', level: 80 },
    { name: 'Database Management', level: 70 },
  ];

  const aiSkills = [
    { name: 'Generative AI Applications', level: 85 },
    { name: 'Prompt Engineering', level: 90 },
    { name: 'AI Integration in Web Apps', level: 75 },
    { name: 'LLM Fine-tuning', level: 65 },
    { name: 'AI-assisted Design', level: 80 },
  ];
  const designSkills = [
    { name: 'UI/UX Design', level: 85 },
    { name: 'Figma', level: 90 },
    { name: 'Adobe Creative Suite', level: 75 },
    { name: 'Prototyping', level: 80 },
    { name: 'Design Systems', level: 70 },
  ];

  return (
    <section id="skills" className="section-padding bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title text-center">My Skills</h2>
        
        <div className="grid md:grid-cols-3 gap-10 mt-10">
         

          {/* Development Skills */}
          <div className="card p-6 cursor-target">
            <h3 className="section-subtitle text-center mb-6">Development</h3>
            <div className="space-y-4">
              {developmentSkills.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-portfolio-darkGray">{skill.name}</span>
                    <span className="text-sm font-medium text-portfolio-blue">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2 bg-gray-200" />
                </div>
              ))}
            </div>
          </div>

          {/* AI Skills */}
          <div className="card p-6 cursor-target">
            <h3 className="section-subtitle text-center mb-6">Generative AI</h3>
            <div className="space-y-4">
              {aiSkills.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-portfolio-darkGray">{skill.name}</span>
                    <span className="text-sm font-medium text-portfolio-blue">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2 bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
           {/* Design Skills */}
           <div className="card p-6 cursor-target">
            <h3 className="section-subtitle text-center mb-6">Design</h3>
            <div className="space-y-4">
              {designSkills.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-portfolio-darkGray">{skill.name}</span>
                    <span className="text-sm font-medium text-portfolio-blue">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2 bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="section-subtitle mb-6">Other Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Git', 'Docker', 'AWS', 'MongoDB', 'Express', 'TailwindCSS', 'Redux', 'Python', 'Jest', 'GraphQL', 'Firebase']
              .map((tech) => (
                <span key={tech} className="px-4 py-2 bg-white rounded-full border border-gray-200 text-sm font-medium text-portfolio-darkGray shadow-sm cursor-target">
                  {tech}
                </span>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
