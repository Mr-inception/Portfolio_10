import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Users, Handshake, Mail } from 'lucide-react';

const CustomerConnection = () => {
  return (
    <section id="connection" className="section-padding bg-gradient-to-br from-white to-blue-50">
      <div className="container-custom">
        <h2 className="section-title text-center">Customer Connection</h2>
        <p className="text-center text-portfolio-gray max-w-2xl mx-auto mb-12">
          Building strong relationships with clients is at the core of my work philosophy. Here's how I ensure meaningful connections throughout our collaboration.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Communication Card */}
          <Card className="border-t-4 border-t-portfolio-blue hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <MessageSquare className="w-7 h-7 text-portfolio-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Clear Communication</h3>
                <p className="text-portfolio-gray">
                  I prioritize regular updates and transparent communication to ensure we're always aligned on project goals.
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Understanding Card */}
          <Card className="border-t-4 border-t-portfolio-blue hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <Users className="w-7 h-7 text-portfolio-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Understanding Needs</h3>
                <p className="text-portfolio-gray">
                  I take time to deeply understand your requirements, audience, and business goals before diving into solutions.
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Collaboration Card */}
          <Card className="border-t-4 border-t-portfolio-blue hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <Handshake className="w-7 h-7 text-portfolio-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Collaborative Process</h3>
                <p className="text-portfolio-gray">
                  I view our relationship as a partnership, involving you at key decision points to ensure satisfaction.
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Feedback Card */}
          <Card className="border-t-4 border-t-portfolio-blue hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <Mail className="w-7 h-7 text-portfolio-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Responsive Feedback</h3>
                <p className="text-portfolio-gray">
                  I welcome and act on your feedback promptly, ensuring the final product exceeds your expectations.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg mb-5">Ready to collaborate on your next project?</p>
          <a href="#contact" className="btn-primary inline-block">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default CustomerConnection;
