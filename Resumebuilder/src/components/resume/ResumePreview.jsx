import React from 'react';
import ATSTemplate from './templates/ATSTemplate';
import ModernTemplate from './templates/ModernTemplate';
import ProfessionalTemplate from './templates/ProfessionalTemplate';

const ResumePreview = ({ data }) => {
  const renderTemplate = () => {
    switch (data.template) {
      case 'ats':
        return <ATSTemplate data={data} />;
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'professional':
        return <ProfessionalTemplate data={data} />;
      default:
        return <ATSTemplate data={data} />;
    }
  };

  return (
    <div className="card">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-bold">Preview</h2>
        <span className="badge">
          {data.template === 'ats' && 'ATS Friendly'}
          {data.template === 'modern' && 'Modern'}
          {data.template === 'professional' && 'Professional'}
        </span>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg">
        <div id="resume-preview" className="p-8 min-h-[1100px]" style={{ fontSize: '12px' }}>
          {renderTemplate()}
        </div>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        This is a preview of your resume. Download as PDF for the final version.
      </p>
    </div>
  );
};

export default ResumePreview;