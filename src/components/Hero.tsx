import React from 'react';
import { ArrowRight, FileText, Code, Palette, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import RotatingText from './RotatingText';

const Hero = () => {
  const handleResumeClick = () => {
    // Replace '/your-resume.pdf' with the actual path to your resume PDF file
    window.open('/Vikas Resume.pdf', '_blank');
  };

  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-white to-blue-50">
      <div className="container-custom">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated badge */}
          {/* <div className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-portfolio-blue animate-fadeInUp animate-delay-200 mb-8">
            Open to Intern Opportunities
          </div> */}
          
          {/* Main heading with typewriter effect */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-portfolio-darkGray leading-tight mb-6 animate-fadeInUp animate-delay-400">
            Hi, I'm <span className="text-portfolio-blue animate-pulse-slow">Vikas Gupta</span>
          </h1>
          
          {/* Animated subtitle */}
          

<RotatingText
  texts={[
    'Full Stack Development',
    'Machine Learning',
    'Generative AI',
    'Figma'
  ]}
  mainClassName="px-2 sm:px-2 md:px-3 text-xl md:text-2xl text-portfolio-gray font-medium mb-6 justify-center overflow-hidden rounded-lg"
  staggerFrom="last"
  initial={{ y: '100%' }}
  animate={{ y: 0 }}
  exit={{ y: '-120%' }}
  staggerDuration={0.025}
  splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
  transition={{ type: 'spring', damping: 30, stiffness: 400 }}
  rotationInterval={2000}
/>

          
          {/* Animated description */}
          <p className="text-portfolio-gray text-lg max-w-2xl mx-auto mb-8 animate-fadeInUp animate-delay-800">
          Crafting intelligent, beautiful, and scalable solutions with Full Stack Development, Machine Learning, and Generative AI.
          </p>
          
          {/* Animated skills icons */}
          <div className="flex justify-center items-center gap-6 mb-8 animate-fadeInUp animate-delay-800">
            <div className="flex flex-col items-center gap-2 text-portfolio-blue animate-pulse-slow">
              <Code className="h-8 w-8" />
              <span className="text-sm font-medium">Development</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-portfolio-blue animate-pulse-slow animate-delay-200">
              <Palette className="h-8 w-8" />
              <span className="text-sm font-medium">Design</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-portfolio-blue animate-pulse-slow animate-delay-400">
              <Cpu className="h-8 w-8" />
              <span className="text-sm font-medium">AI</span>
            </div>
          </div>
          
          {/* Animated buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-2 animate-fadeInUp animate-delay-800">
            <Button 
              className="btn-primary animate-pulse-slow" 
              size="lg"
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
               Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleResumeClick} className="animate-pulse-slow animate-delay-200">
              <FileText className="mr-1 h-4 w-4" />  Resume
            </Button>
          </div>
          
          {/* Animated decorative elements */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-tr from-portfolio-blue to-portfolio-lightBlue opacity-10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-40 right-10 w-40 h-40 bg-gradient-to-tr from-portfolio-lightBlue to-portfolio-blue opacity-10 rounded-full blur-3xl animate-pulse-slow animate-delay-400"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-tr from-portfolio-blue to-portfolio-lightBlue opacity-10 rounded-full blur-3xl animate-pulse-slow animate-delay-600"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
