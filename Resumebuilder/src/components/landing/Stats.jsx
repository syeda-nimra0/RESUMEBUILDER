import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const statsRef = useRef([]);

  useEffect(() => {
    statsRef.current.forEach((stat, index) => {
      const target = parseInt(stat.getAttribute('data-target'));
      const duration = 2;
      
      ScrollTrigger.create({
        trigger: stat,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(stat, {
            innerHTML: target,
            duration: duration,
            ease: 'power1.out',
            snap: { innerHTML: 1 },
            onUpdate: function() {
              stat.innerHTML = Math.ceil(stat.innerHTML);
            }
          });
        }
      });
    });
  }, []);

  const stats = [
    {
      value: '15000',
      suffix: '+',
      label: 'Resumes Created',
      description: 'Professional resumes built',
      color: 'from-blue-500 to-blue-600'
    },
    {
      value: '95',
      suffix: '%',
      label: 'ATS Pass Rate',
      description: 'Successfully parsed by ATS',
      color: 'from-green-500 to-green-600'
    },
    {
      value: '4.9',
      suffix: '★',
      label: 'User Rating',
      description: 'Average user satisfaction',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      value: '10',
      suffix: 'min',
      label: 'Average Time',
      description: 'To complete a resume',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="stats-section py-20 bg-gradient-to-br from-light-accent/5 via-purple-500/5 to-transparent dark:from-dark-accent/5 dark:via-purple-500/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full text-light-accent dark:text-dark-accent font-semibold text-sm mb-4">
            OUR IMPACT
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Join our growing community of successful job seekers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="card text-center group hover:shadow-2xl hover:border-light-accent dark:hover:border-dark-accent transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br ${stat.color} rounded-xl text-white shadow-lg`}>
                <span className="text-2xl font-bold">{index + 1}</span>
              </div>
              
              <div className="mb-2">
                <span 
                  ref={el => statsRef.current[index] = el}
                  data-target={stat.value}
                  className="text-5xl font-bold gradient-text inline-block"
                >
                  0
                </span>
                <span className="text-5xl font-bold gradient-text">{stat.suffix}</span>
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors">
                {stat.label}
              </h3>
              
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-light-card dark:bg-dark-card rounded-xl">
            <div className="text-3xl mb-2">🚀</div>
            <h4 className="font-semibold mb-1">Lightning Fast</h4>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Create resumes in under 10 minutes
            </p>
          </div>
          <div className="text-center p-6 bg-light-card dark:bg-dark-card rounded-xl">
            <div className="text-3xl mb-2">🎯</div>
            <h4 className="font-semibold mb-1">ATS Optimized</h4>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Built to pass tracking systems
            </p>
          </div>
          <div className="text-center p-6 bg-light-card dark:bg-dark-card rounded-xl">
            <div className="text-3xl mb-2">💎</div>
            <h4 className="font-semibold mb-1">100% Free</h4>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              No hidden fees or premium tiers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;