import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Is this resume builder really free?',
      answer: 'Yes! ResumeBuilder is 100% free. You can create unlimited resumes, use all templates, and download as many PDFs as you need without any charges or hidden fees.'
    },
    {
      question: 'Are the templates ATS-friendly?',
      answer: 'Absolutely! All our templates are specifically designed to be ATS (Applicant Tracking System) friendly. They use standard formatting, proper headings, and clean structures that ensure your resume gets parsed correctly by automated systems.'
    },
    {
      question: 'Can I edit my resume after creating it?',
      answer: 'Yes! You can edit, update, and modify your resumes anytime from your dashboard. All changes are saved automatically to the cloud, and you can switch between templates while preserving your content.'
    },
    {
      question: 'How does the AI enhancement work?',
      answer: 'Our AI uses Google\'s Gemini AI to analyze your content and provide suggestions. It can enhance your professional summary, improve work experience descriptions, and suggest relevant skills based on your job title and industry.'
    },
    {
      question: 'What format can I download my resume in?',
      answer: 'You can download your resume as a high-quality PDF file. The PDF maintains all formatting, fonts, and styling from your chosen template, ensuring it looks professional when submitted.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes! We use Supabase for secure cloud storage with industry-standard encryption. Your data is protected with Row Level Security, ensuring only you can access your resumes. We never share your information with third parties.'
    },
    {
      question: 'Can I use this on my phone?',
      answer: 'Absolutely! Our resume builder is fully responsive and works seamlessly on all devices - smartphones, tablets, and desktops. You can create and edit your resumes on the go.'
    },
    {
      question: 'Do I need to install any software?',
      answer: 'No installation required! ResumeBuilder is a web-based application that runs entirely in your browser. Simply visit our website, create an account, and start building your resume immediately.'
    },
    {
      question: 'Can I create multiple versions of my resume?',
      answer: 'Yes! You can create as many different resumes as you need. This is perfect for tailoring your resume to different job applications or industries. Each resume is saved separately in your dashboard.'
    },
    {
      question: 'What if I need help or have technical issues?',
      answer: 'We\'re here to help! You can reach out through our support channels. We also have comprehensive documentation and guides to help you get the most out of ResumeBuilder.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-light-card dark:bg-dark-card">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-light-accent/10 dark:bg-dark-accent/10 rounded-full text-light-accent dark:text-dark-accent font-semibold text-sm mb-4">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary">
            Everything you need to know about ResumeBuilder
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-xl overflow-hidden transition-all duration-300 hover:border-light-accent dark:hover:border-dark-accent"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-light-accent/5 dark:hover:bg-dark-accent/5"
              >
                <span className="font-semibold text-lg pr-8">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 flex-shrink-0 text-light-accent dark:text-dark-accent transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-light-accent/10 to-purple-500/10 dark:from-dark-accent/10 dark:to-purple-500/10 rounded-xl border border-light-accent/20 dark:border-dark-accent/20">
          <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4">
            Can't find the answer you're looking for? We're here to help!
          </p>
          <a 
            href="mailto:support@resumebuilder.com"
            className="inline-flex items-center justify-center px-6 py-3 bg-light-accent dark:bg-dark-accent text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;