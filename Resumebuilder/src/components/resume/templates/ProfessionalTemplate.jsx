import React from 'react';

const ProfessionalTemplate = ({ data }) => {
  const { personal_info, summary, experience, education, skills, projects } = data;

  return (
    <div className="bg-white text-gray-900 p-10" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Header */}
      <div className="text-center mb-8 pb-6 border-b-4 border-gray-900">
        <h1 className="text-4xl font-bold mb-3">{personal_info?.full_name || 'YOUR NAME'}</h1>
        {personal_info?.job_title && (
          <p className="text-xl text-gray-700 mb-3">{personal_info.job_title}</p>
        )}
        <div className="flex justify-center gap-4 text-sm text-gray-600">
          {personal_info?.email && <span>{personal_info.email}</span>}
          {personal_info?.phone && <span>|</span>}
          {personal_info?.phone && <span>{personal_info.phone}</span>}
          {personal_info?.location && <span>|</span>}
          {personal_info?.location && <span>{personal_info.location}</span>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="col-span-2 space-y-6">
          {/* Summary */}
          {summary && (
            <div>
              <h2 className="text-xl font-bold mb-3 uppercase tracking-wide">Professional Summary</h2>
              <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3 uppercase tracking-wide">Experience</h2>
              {experience.map((exp, index) => (
                <div key={index} className="mb-5">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-base">{exp.position}</h3>
                    <span className="text-sm text-gray-600">
                      {exp.start_date} - {exp.end_date || 'Present'}
                    </span>
                  </div>
                  <p className="text-sm italic text-gray-700 mb-2">{exp.company}</p>
                  {exp.description && (
                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3 uppercase tracking-wide">Projects</h2>
              {projects.map((proj, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-bold text-base">{proj.name}</h3>
                  <p className="text-sm text-gray-700 mb-1">{proj.description}</p>
                  {proj.technologies && (
                    <p className="text-xs text-gray-500">Technologies: {proj.technologies}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide">Skills</h2>
              <ul className="space-y-2">
                {skills.map((skill, index) => (
                  <li key={index} className="text-sm text-gray-700 pl-3 border-l-2 border-gray-400">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide">Education</h2>
              {education.map((edu, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-bold text-sm">{edu.degree}</h3>
                  <p className="text-sm text-gray-700">{edu.field}</p>
                  <p className="text-xs text-gray-600">{edu.institution}</p>
                  <p className="text-xs text-gray-500">{edu.graduation_date}</p>
                </div>
              ))}
            </div>
          )}

          {/* Contact */}
          <div>
            <h2 className="text-lg font-bold mb-3 uppercase tracking-wide">Links</h2>
            <div className="space-y-2 text-sm">
              {personal_info?.linkedin && (
                <div className="break-all">LinkedIn Profile</div>
              )}
              {personal_info?.portfolio && (
                <div className="break-all">Portfolio</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;