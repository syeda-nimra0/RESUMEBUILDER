import React, { useEffect } from 'react';
import { UserPlus, Edit3, Layout, Download } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
  useEffect(() => {
    gsap.from('.step-item', {
      scrollTrigger: {
        trigger: '.how-it-works-section',
        start: 'top 80%',
      },
      opacity: 100,
      x: -50,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  const steps = [
    {
      number: '01',
      icon: <UserPlus className="w-8 h-8" />,
      title: 'Create Your Account',
      description: 'Sign up in seconds with your email or Google account. No credit card required, completely free.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '02',
      icon: <Edit3 className="w-8 h-8" />,
      title: 'Fill Your Information',
      description: 'Add your personal details, work experience, education, skills, and projects. Our AI helps enhance your content.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: '03',
      icon: <Layout className="w-8 h-8" />,
      title: 'Choose a Template',
      description: 'Select from our professional, ATS-friendly templates. Switch anytime to find the perfect style for you.',
      color: 'from-green-500 to-green-600'
    },
    {
      number: '04',
      icon: <Download className="w-8 h-8" />,
      title: 'Download & Apply',
      description: 'Export your polished resume as a high-quality PDF and start applying to your dream jobs immediately.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works-section section-padding bg-light-card dark:bg-dark-card">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full text-light-accent dark:text-dark-accent font-semibold text-sm mb-4">
            HOW IT WORKS
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Build Your Resume in 4 Simple Steps
          </h2>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            From signup to download, create a professional resume in less than 10 minutes
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="step-item relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-14 top-32 w-0.5 h-20 bg-gradient-to-b from-light-accent/50 to-transparent dark:from-dark-accent/50"></div>
              )}
              
              <div className="card hover:shadow-2xl transition-all duration-300 hover:border-light-accent dark:hover:border-dark-accent">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-28 h-28 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg relative`}>
                      {step.icon}
                      <div className="absolute -top-3 -right-3 w-12 h-12 bg-light-card dark:bg-dark-card rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-2xl font-bold gradient-text">{step.number}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
            Ready to get started? It only takes a few minutes!
          </p>
          <a 
            href="/auth" 
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-light-accent to-purple-600 dark:from-dark-accent dark:to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Start Building Now →
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;