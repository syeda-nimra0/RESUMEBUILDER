import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../shared/Button';
import gsap from 'gsap';

const Hero = () => {
  useEffect(() => {
    gsap.from('.hero-title', {
      opacity: 100,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from('.hero-subtitle', {
      opacity: 100,
      y: 30,
      duration: 1,
      delay: 0.2,
      ease: 'power3.out'
    });

    gsap.from('.hero-cta', {
      opacity: 100,
      y: 30,
      duration: 1,
      delay: 0.4,
      ease: 'power3.out'
    });

    gsap.from('.hero-image', {
      opacity: 100,
      scale: 0.95,
      duration: 1.2,
      delay: 0.6,
      ease: 'power3.out'
    });
  }, []);

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-light-accent/10 via-purple-500/10 to-transparent dark:from-dark-accent/10 dark:via-purple-500/10"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-light-accent/20 dark:bg-dark-accent/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto max-w-7xl">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-light-accent dark:text-dark-accent mr-2" />
            <span className="text-sm font-semibold text-light-accent dark:text-dark-accent">
              AI-Powered Resume Builder
            </span>
          </div>

          <h1 className="hero-title text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
            Create Your Perfect
            <span className="block gradient-text mt-2">Resume in Minutes</span>
          </h1>
          
          <p className="hero-subtitle text-xl md:text-2xl text-light-text-secondary dark:text-dark-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional, ATS-friendly resume templates with AI-powered content enhancement. 
            Land your dream job with a resume that stands out.
          </p>
          
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/auth">
              <Button size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                Get Started Free
              </Button>
            </Link>
            <a href="#templates">
              <Button variant="secondary" size="lg">
                View Templates
              </Button>
            </a>
          </div>

          <div className="mt-12 text-sm text-light-text-secondary dark:text-dark-text-secondary">
            <p>✨ No credit card required • 🚀 Create unlimited resumes • 🎯 ATS-optimized</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-image mt-20 relative">
          <div className="card max-w-5xl mx-auto p-2 overflow-hidden">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&auto=format&fit=crop"
                alt="Resume Preview"
                className="rounded-lg w-full shadow-2xl"
              />
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-semibold">ATS Optimized</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '3s', animationDelay: '1s' }}>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-light-accent dark:text-dark-accent" />
                  <span className="text-sm font-semibold">AI Enhanced</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;