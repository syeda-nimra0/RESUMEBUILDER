import React from 'react';

const ModernTemplate = ({ data }) => {
  const { personal_info, summary, experience, education, skills, projects } = data;

  return (
    <div className="bg-white text-gray-900" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header with color accent */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
        <h1 className="text-4xl font-bold mb-2">{personal_info?.full_name || 'YOUR NAME'}</h1>
        {personal_info?.job_title && (
          <p className="text-xl font-light mb-3">{personal_info.job_title}</p>
        )}
        <div className="flex flex-wrap gap-4 text-sm">
          {personal_info?.email && <span>{personal_info.email}</span>}
          {personal_info?.phone && <span>{personal_info.phone}</span>}
          {personal_info?.location && <span>{personal_info.location}</span>}
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {summary && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3 flex items-center">
              <span className="w-1 h-6 bg-blue-600 mr-3"></span>
              ABOUT ME
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </div>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3 flex items-center">
              <span className="w-1 h-6 bg-blue-600 mr-3"></span>
              SKILLS
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {skills.map((skill, index) => (
                <div key={index} className="bg-gray-100 px-3 py-2 rounded text-sm font-medium">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3 flex items-center">
              <span className="w-1 h-6 bg-blue-600 mr-3"></span>
              EXPERIENCE
            </h2>
            {experience.map((exp, index) => (
              <div key={index} className="mb-5 pl-4 border-l-2 border-gray-300">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <span className="text-sm text-gray-500">
                    {exp.start_date} - {exp.end_date || 'Present'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-blue-600 mb-2">{exp.company}</p>
                {exp.description && (
                  <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3 flex items-center">
              <span className="w-1 h-6 bg-blue-600 mr-3"></span>
              EDUCATION
            </h2>
            {education.map((edu, index) => (
              <div key={index} className="mb-4">
                <h3 className="font-bold">{edu.degree} in {edu.field}</h3>
                <p className="text-sm text-gray-600">{edu.institution} • {edu.graduation_date}</p>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-600 mb-3 flex items-center">
              <span className="w-1 h-6 bg-blue-600 mr-3"></span>
              PROJECTS
            </h2>
            {projects.map((proj, index) => (
              <div key={index} className="mb-4">
                <h3 className="font-bold">{proj.name}</h3>
                <p className="text-sm text-gray-700 mb-1">{proj.description}</p>
                {proj.technologies && (
                  <p className="text-xs text-gray-500">Tech: {proj.technologies}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;