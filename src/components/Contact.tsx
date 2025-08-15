import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import emailjs from 'emailjs-com';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill out all fields",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Replace these with your actual EmailJS credentials
      const serviceId = 'service_36pu4p4'; // Your EmailJS service ID
      const templateId = 'template_j73ab0h'; // Your EmailJS template ID
      const userId = '4unKExoaKDR0V7Nkz'; // Your EmailJS user ID
      
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Vikas Gupta', // Your name
          reply_to: formData.email,
        },
        userId
      );
      
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Email sending failed:', error);
      toast({
        title: "Failed to Send Message",
        description: "There was an error sending your message. Please try again later or contact me directly via email.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-white to-blue-50">
      <div className="container-custom">
        <h2 className="section-title text-center">Get In Touch</h2>
        <p className="text-center text-portfolio-gray max-w-xl mx-auto mb-12">
          I'm currently looking for internship opportunities. Feel free to reach out if you have any questions or just want to connect!
        </p>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Form */}
          <div className="card p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-portfolio-darkGray mb-1">Name</label>
                <Input
                  id="name"
                  placeholder="Your Name"
                  className="w-full"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-portfolio-darkGray mb-1">Email</label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-portfolio-darkGray mb-1">Subject</label>
                <Input
                  id="subject"
                  placeholder="How can I help you?"
                  className="w-full"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-portfolio-darkGray mb-1">Message</label>
                <Textarea
                  id="message"
                  placeholder="Your message here..."
                  className="w-full min-h-[120px]"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="btn-primary w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="section-subtitle">Contact Details</h3>
              <ul className="space-y-4 mt-4">
                <li className="flex items-start">
                  <Mail className="w-5 h-5 text-portfolio-blue mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:job.vikaskaushal10@gmail.com" className="text-portfolio-gray hover:text-portfolio-blue">job.vikaskaushal10@gmail.com</a>
                  </div>
                </li>
                <li className="flex items-start">
                  <Phone className="w-5 h-5 text-portfolio-blue mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href="tel:+919837996104" className="text-portfolio-gray hover:text-portfolio-blue">+91 9837996104</a>
                  </div>
                </li>
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-portfolio-blue mr-3 mt-0.5" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-portfolio-gray">Ghaziabad, Uttar Pradesh, India</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="section-subtitle">Connect With Me</h3>
              <div className="flex space-x-4 mt-4">
                <a 
                  href="https://github.com/Mr-inception" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-portfolio-blue hover:text-white transition-colors"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/vikas-kaushal2004/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-portfolio-blue hover:text-white transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="https://twitter.com/Mr_inception10" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-portfolio-blue hover:text-white transition-colors"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            <div className="p-5 bg-white rounded-lg border border-gray-100 shadow-sm">
              <h3 className="font-medium text-lg mb-2">Internship Availability</h3>
              <p className="text-portfolio-gray">Available for Summer 2025 internships in UX/UI Design, Full Stack Development, and Generative AI roles.</p>
              <div className="mt-4 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <p className="text-sm font-medium">Currently Open to Opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
