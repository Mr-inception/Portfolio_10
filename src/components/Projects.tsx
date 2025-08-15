import React from 'react';
import { ExternalLink, Github, Code, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Sangrah - AI-Powered Credit Default Prediction System ",
      description: "A comprehensive credit risk modeling system that uses machine learning to predict credit defaults based on various customer features.",
      image: "/CRM.png",
      tags: ["Python", "Pandas", "Numpy", "Scikit-learn","ROC AUC score"],
      liveLink: "https://sangrah-rh96.onrender.com",
      featured: true
    },
    {
      id: 2,
      title: "Campus Feedback Radar ",
      description: "A full-stack web application for collecting and analyzing feedback on campus events and activities.",
      image: "/Campus.png",
      tags: ["React", "TypeScript", "Node.js", "MongoDB", "RESTful API"],
      liveLink: "https://campus-feedback-frontend.vercel.app/",
      featured: true
    },
    {
      id: 3,
      title: "MatruShakti",
      description: "A smart system for better care of pregnant women using AI, Blockchain, and IoT.",
      image: "/MatruShakti.png",
      tags: ["React.js", "Node.js", "Express.js", "APIs", "AWS", "TensorFlow", "Ethererum"],
      liveLink: "https://matru-shaktii.vercel.app/",
      featured: true
    },
    {
      id: 1,
      title: "AI-Code Generator: Workik ",
      description: "A comprehensive design system with components that can be customized through AI-powered suggestions based on users guidelines.",
      image: "/Workik Landing Page.png",
      tags: ["Figma", "UI/UX Design", "Web Design"],
      liveLink: "https://www.behance.net/gallery/225107235/Workik-Landing-Page-AI-Powered-Code-Generation",
      featured: true
    },
    
  ];

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="section-title text-center">Projects</h2>
        <p className="text-center text-portfolio-gray max-w-2xl mx-auto mb-12">
          Here are some of the projects I've worked on, showcasing my skills in design, development, and generative AI integration.
        </p>

        <div className="space-y-16">
          {/* Featured Projects */}
          <div className="grid lg:grid-cols-2 gap-10">
            {projects.map(project => (
              <div key={project.id} className="card overflow-hidden transition-all duration-300 hover:translate-y-[-5px]">
                <div className="aspect-[16/9] bg-gray-200 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-contain bg-white" 
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-portfolio-darkGray mb-2">{project.title}</h3>
                  <p className="text-portfolio-gray mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-blue-50 text-portfolio-blue">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                 <div className="flex flex-wrap gap-3">
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex items-center">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    { /*<Button variant="outline" size="sm" asChild>
                      <a href={project} target="_blank" rel="noopener noreferrer" className="flex items-center">
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                      </a>
                    </Button>*/}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button className="btn-primary">
            View All Projects <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
