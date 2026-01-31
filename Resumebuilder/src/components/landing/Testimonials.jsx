import React, { useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  useEffect(() => {
    gsap.from('.testimonial-card', {
      scrollTrigger: {
        trigger: '.testimonials-section',
        start: 'top 80%',
      },
      opacity: 100,
      y: 50,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer at Google',
      image: 'https://i.pravatar.cc/150?img=1',
      text: 'This resume builder is a game-changer! The AI suggestions helped me articulate my achievements better. I landed 3 interviews in the first week of using it.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager at Microsoft',
      image: 'https://i.pravatar.cc/150?img=2',
      text: 'Simple, fast, and incredibly professional. The ATS-friendly templates gave me confidence that my resume would actually be seen by recruiters.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      role: 'Marketing Director at Salesforce',
      image: 'https://i.pravatar.cc/150?img=3',
      text: 'I created a stunning resume in under 15 minutes. The templates are modern and the PDF export quality is excellent. Highly recommended!',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'UX Designer at Adobe',
      image: 'https://i.pravatar.cc/150?img=4',
      text: 'The real-time preview feature is fantastic. Being able to see changes instantly made the whole process so much smoother and faster.',
      rating: 5
    },
    {
      name: 'Lisa Anderson',
      role: 'Data Scientist at Meta',
      image: 'https://i.pravatar.cc/150?img=5',
      text: 'As someone who struggled with resume writing, the AI enhancement was incredibly helpful. It made my experience sound more professional.',
      rating: 5
    },
    {
      name: 'David Martinez',
      role: 'DevOps Engineer at Amazon',
      image: 'https://i.pravatar.cc/150?img=6',
      text: 'Love the dark mode and clean interface. The templates are exactly what I needed - professional without being boring. Got my dream job!',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full text-light-accent dark:text-dark-accent font-semibold text-sm mb-4">
            TESTIMONIALS
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Join thousands of professionals who've successfully landed their dream jobs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="testimonial-card card hover:shadow-2xl transition-all duration-300 hover:border-light-accent dark:hover:border-dark-accent group"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-light-accent/20 dark:text-dark-accent/20 group-hover:text-light-accent/40 dark:group-hover:text-dark-accent/40 transition-colors" />
              </div>

              {/* Stars */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-yellow-400 text-yellow-400" 
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center pt-4 border-t border-light-border dark:border-dark-border">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 ring-2 ring-light-accent/20 dark:ring-dark-accent/20"
                />
                <div>
                  <p className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center card bg-gradient-to-r from-light-accent/10 to-purple-500/10 dark:from-dark-accent/10 dark:to-purple-500/10 border-2 border-light-accent/20 dark:border-dark-accent/20">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Join Them?
            </h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
              Create your professional resume today and take the first step towards your dream career
            </p>
            <a 
              href="/auth"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-light-accent to-purple-600 dark:from-dark-accent dark:to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Start Building for Free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;