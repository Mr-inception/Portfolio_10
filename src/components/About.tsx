
import React from 'react';
import { Book, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="section-title text-center">About Me</h2>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-portfolio-gray mb-6">
          I’m a passionate developer and ML engineer who builds intelligent, interactive digital experiences. Blending strong engineering skills with design thinking, I create functional, scalable applications—powered by generative AI to drive creativity and efficiency.
          </p>
          <p className="text-lg text-portfolio-gray">
          Currently seeking internship opportunities to apply my expertise in full-stack development, machine learning, and design to solve real-world problems while expanding my skills and professional growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="card p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-portfolio-blue mb-4">
              <GraduationCap size={24} />
            </div>
            <h3 className="section-subtitle">Education</h3>
            <ul className="space-y-4">
              <li>
                <p className="font-medium">Bachelors of Technology in Computer Science and Engineering</p>
                <p className="text-sm text-portfolio-gray">NITRA Technical Campus-Ghaziabad, 2023-2027</p>
              </li>
              <li>
                <p className="font-medium">UI/UX Design Certificate</p>
                <p className="text-sm text-portfolio-gray">Tutedude, 2024</p>
              </li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-portfolio-blue mb-4">
              <Briefcase size={24} />
            </div>
            <h3 className="section-subtitle">Experience</h3>
            <ul className="space-y-4">
              <li>
                <p className="font-medium">Student Developer</p>
                <p className="text-sm text-portfolio-gray">Contributor at GSSoC's 2025</p>
                <p className="text-sm text-portfolio-gray">CodSec- College Coding Club</p>
              </li>
              <li>
                <p className="font-medium">Freelance Developer & Designer </p>
                <p className="text-sm text-portfolio-gray">Self-employed, 2025-Present</p>
              </li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-portfolio-blue mb-4">
              <Book size={24} />
            </div>
            <h3 className="section-subtitle">Interests</h3>
            <ul className="space-y-2">
            <li className="text-portfolio-gray">AI Agenting</li>
              <li className="text-portfolio-gray">Artificial Intelligence & Machine Learning</li>
              <li className="text-portfolio-gray">User Experience Design</li>
              <li className="text-portfolio-gray">Web Accessibility</li>
              <li className="text-portfolio-gray">Open Source Contributing</li>
              <li className="text-portfolio-gray">Creative Coding</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
