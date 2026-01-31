import React from 'react';

const ResumeCard = ({ resume, onEdit, onDelete }) => {
  const getTemplateColor = (template) => {
    switch (template) {
      case 'ats':
        return 'bg-blue-100 text-blue-800';
      case 'modern':
        return 'bg-purple-100 text-purple-800';
      case 'professional':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTemplateName = (template) => {
    switch (template) {
      case 'ats':
        return 'ATS Friendly';
      case 'modern':
        return 'Modern';
      case 'professional':
        return 'Professional';
      default:
        return 'Standard';
    }
  };

  return (
    <div className="card hover:scale-105 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2 line-clamp-1">
            {resume.title || resume.personal_info?.fullName || 'Untitled Resume'}
          </h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getTemplateColor(resume.template)}`}>
            {getTemplateName(resume.template)}
          </span>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600 mb-6">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{resume.personal_info?.fullName || 'No name'}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Updated {new Date(resume.updated_at).toLocaleDateString()}</span>
        </div>
        {resume.skills && resume.skills.length > 0 && (
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <span className="line-clamp-2">{resume.skills.slice(0, 3).join(', ')}{resume.skills.length > 3 && '...'}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={() => onEdit(resume.id)} className="btn btn-primary flex-1">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
        <button onClick={() => onDelete(resume.id)} className="btn btn-danger px-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;