import React from 'react';

const ATSTemplate = ({ data }) => {
  const { personal_info, summary, experience, education, skills, projects, certifications, languages } = data;

  return (
    <div className="bg-white text-gray-900 p-8 font-body" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div className="text-center mb-6 border-b-2 border-gray-800 pb-4">
        <h1 className="text-3xl font-bold mb-2 uppercase">{personal_info?.full_name || 'YOUR NAME'}</h1>
        {personal_info?.job_title && (
          <p className="text-lg font-semibold text-gray-700 mb-2">{personal_info.job_title}</p>
        )}
        <div className="flex flex-wrap justify-center gap-3 text-sm">
          {personal_info?.email && <span>{personal_info.email}</span>}
          {personal_info?.phone && <span>• {personal_info.phone}</span>}
          {personal_info?.location && <span>• {personal_info.location}</span>}
          {personal_info?.linkedin && <span>• LinkedIn</span>}
          {personal_info?.portfolio && <span>• Portfolio</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">PROFESSIONAL SUMMARY</h2>
          <p className="text-sm leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">SKILLS</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span key={index} className="text-sm">
                {skill}{index < skills.length - 1 ? ' •' : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">PROFESSIONAL EXPERIENCE</h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold">{exp.position}</h3>
                <span className="text-sm text-gray-600">
                  {exp.start_date} - {exp.end_date || 'Present'}
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-700 mb-2">{exp.company}</p>
              {exp.description && (
                <div className="text-sm whitespace-pre-line">{exp.description}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">EDUCATION</h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold">{edu.degree} in {edu.field}</h3>
                <span className="text-sm text-gray-600">{edu.graduation_date}</span>
              </div>
              <p className="text-sm text-gray-700">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">PROJECTS</h2>
          {projects.map((proj, index) => (
            <div key={index} className="mb-3">
              <h3 className="font-bold">{proj.name}</h3>
              {proj.description && <p className="text-sm mb-1">{proj.description}</p>}
              {proj.technologies && <p className="text-sm text-gray-600">Technologies: {proj.technologies}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">CERTIFICATIONS</h2>
          {certifications.map((cert, index) => (
            <div key={index} className="mb-2">
              <span className="font-semibold">{cert.name}</span>
              <span className="text-sm text-gray-600"> - {cert.issuer} ({cert.date})</span>
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-800 mb-2">LANGUAGES</h2>
          <div className="flex flex-wrap gap-3">
            {languages.map((lang, index) => (
              <span key={index} className="text-sm">
                {lang.language} ({lang.proficiency})
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ATSTemplate;