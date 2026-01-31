import React, { useEffect } from 'react';
import { FileText, Zap, Download, Shield, Sparkles, Layout, Search, Cloud } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  useEffect(() => {
    gsap.from('.feature-card', {
      scrollTrigger: {
        trigger: '.features-section',
        start: 'top 80%',
      },
      opacity: 100,
      y: 50,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  const features = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'ATS-Friendly Templates',
      description: 'Professional templates optimized to pass Applicant Tracking Systems with ease',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'AI-Powered Enhancement',
      description: 'Let Gemini AI improve your content, making it more impactful and professional',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: 'Easy PDF Export',
      description: 'Download your resume as a high-quality PDF with one click, ready to send',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure & Private',
      description: 'Your data is encrypted and stored securely in the cloud with industry standards',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Layout className="w-8 h-8" />,
      title: 'Multiple Templates',
      description: 'Choose from modern, professional, and classic designs that suit your style',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Smart Search',
      description: 'Quickly find and manage your resumes with powerful search and filtering',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'Cloud Storage',
      description: 'Access your resumes from anywhere, on any device, anytime you need them',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-Time Preview',
      description: 'See changes instantly as you edit with live preview of your resume',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section id="features" className="features-section section-padding">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full text-light-accent dark:text-dark-accent font-semibold text-sm mb-4">
            FEATURES
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Powerful features designed to help you create the perfect resume and land your dream job
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card card group hover:border-light-accent dark:hover:border-dark-accent cursor-pointer transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-center group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors">
                {feature.title}
              </h3>
              <p className="text-light-text-secondary dark:text-dark-text-secondary text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Feature Highlight */}
        <div className="mt-16 card bg-gradient-to-r from-light-accent/10 to-purple-500/10 dark:from-dark-accent/10 dark:to-purple-500/10 border-2 border-light-accent/20 dark:border-dark-accent/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Built for Job Seekers, By Job Seekers
              </h3>
              <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6 leading-relaxed">
                We understand the challenges of job hunting. That's why we've created a tool that makes 
                resume building fast, easy, and effective. Join thousands of successful candidates who've 
                landed their dream jobs using our platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-semibold">Free Forever</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-semibold">No Watermarks</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm font-semibold">Unlimited Downloads</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop" 
                alt="Team collaboration"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;