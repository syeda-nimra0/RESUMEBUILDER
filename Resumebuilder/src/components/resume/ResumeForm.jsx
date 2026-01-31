import React, { useState } from 'react';

const ResumeForm = ({ data, onChange }) => {
  const [activeSection, setActiveSection] = useState('personal');

  const updateField = (section, field, value) => {
    onChange({
      ...data,
      [section]: {
        ...data[section],
        [field]: value
      }
    });
  };

  const updateArrayField = (section, index, field, value) => {
    const updated = [...data[section]];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, [section]: updated });
  };

  const addArrayItem = (section, template) => {
    onChange({
      ...data,
      [section]: [...data[section], template]
    });
  };

  const removeArrayItem = (section, index) => {
    onChange({
      ...data,
      [section]: data[section].filter((_, i) => i !== index)
    });
  };

  const sections = [
    { id: 'personal', name: 'Personal Info', icon: '👤' },
    { id: 'experience', name: 'Experience', icon: '💼' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'skills', name: 'Skills', icon: '⚡' },
    { id: 'projects', name: 'Projects', icon: '🚀' },
    { id: 'certifications', name: 'Certifications', icon: '📜' }
  ];

  return (
    <div className="card">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4">Resume Editor</h2>
        
        <div className="input-group">
          <label className="input-label">Resume Title</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            className="input-field"
            placeholder="e.g., Software Engineer Resume"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Template</label>
          <select
            value={data.template}
            onChange={(e) => onChange({ ...data, template: e.target.value })}
            className="select-field"
          >
            <option value="ats">ATS Friendly</option>
            <option value="modern">Modern</option>
            <option value="professional">Professional</option>
          </select>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              activeSection === section.id
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">{section.icon}</span>
            {section.name}
          </button>
        ))}
      </div>

      {/* Personal Info Section */}
      {activeSection === 'personal' && (
        <div className="space-y-4 slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input
                type="text"
                value={data.personal_info.fullName}
                onChange={(e) => updateField('personal_info', 'fullName', e.target.value)}
                className="input-field"
                placeholder="John Doe"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Email</label>
              <input
                type="email"
                value={data.personal_info.email}
                onChange={(e) => updateField('personal_info', 'email', e.target.value)}
                className="input-field"
                placeholder="john@example.com"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Phone</label>
              <input
                type="tel"
                value={data.personal_info.phone}
                onChange={(e) => updateField('personal_info', 'phone', e.target.value)}
                className="input-field"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Location</label>
              <input
                type="text"
                value={data.personal_info.location}
                onChange={(e) => updateField('personal_info', 'location', e.target.value)}
                className="input-field"
                placeholder="New York, NY"
              />
            </div>
            <div className="input-group">
              <label className="input-label">LinkedIn</label>
              <input
                type="url"
                value={data.personal_info.linkedin}
                onChange={(e) => updateField('personal_info', 'linkedin', e.target.value)}
                className="input-field"
                placeholder="linkedin.com/in/johndoe"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Website/Portfolio</label>
              <input
                type="url"
                value={data.personal_info.website}
                onChange={(e) => updateField('personal_info', 'website', e.target.value)}
                className="input-field"
                placeholder="johndoe.com"
              />
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Professional Summary</label>
            <textarea
              value={data.personal_info.summary}
              onChange={(e) => updateField('personal_info', 'summary', e.target.value)}
              className="textarea-field"
              rows="4"
              placeholder="A brief summary of your professional background and career objectives..."
            />
          </div>
        </div>
      )}

      {/* Experience Section */}
      {activeSection === 'experience' && (
        <div className="space-y-4 slide-up">
          {data.experience.map((exp, index) => (
            <div key={index} className="card bg-gray-50 dark:bg-gray-800">
              <div className="flex justify-between mb-4">
                <h4 className="font-semibold">Experience #{index + 1}</h4>
                <button
                  onClick={() => removeArrayItem('experience', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="input-group">
                  <label className="input-label">Job Title</label>
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateArrayField('experience', index, 'title', e.target.value)}
                    className="input-field"
                    placeholder="Software Engineer"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateArrayField('experience', index, 'company', e.target.value)}
                    className="input-field"
                    placeholder="Tech Corp"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Start Date</label>
                  <input
                    type="text"
                    value={exp.startDate}
                    onChange={(e) => updateArrayField('experience', index, 'startDate', e.target.value)}
                    className="input-field"
                    placeholder="Jan 2020"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">End Date</label>
                  <input
                    type="text"
                    value={exp.endDate}
                    onChange={(e) => updateArrayField('experience', index, 'endDate', e.target.value)}
                    className="input-field"
                    placeholder="Present"
                  />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => updateArrayField('experience', index, 'description', e.target.value)}
                  className="textarea-field"
                  rows="3"
                  placeholder="• Achieved X by doing Y&#10;• Led team of Z developers"
                />
              </div>
            </div>
          ))}
          <button
            onClick={() => addArrayItem('experience', { title: '', company: '', startDate: '', endDate: '', description: '' })}
            className="btn btn-secondary btn-full"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Experience
          </button>
        </div>
      )}

      {/* Education Section */}
      {activeSection === 'education' && (
        <div className="space-y-4 slide-up">
          {data.education.map((edu, index) => (
            <div key={index} className="card bg-gray-50 dark:bg-gray-800">
              <div className="flex justify-between mb-4">
                <h4 className="font-semibold">Education #{index + 1}</h4>
                <button
                  onClick={() => removeArrayItem('education', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="input-group">
                  <label className="input-label">Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateArrayField('education', index, 'degree', e.target.value)}
                    className="input-field"
                    placeholder="Bachelor of Science"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Field of Study</label>
                  <input
                    type="text"
                    value={edu.field}
                    onChange={(e) => updateArrayField('education', index, 'field', e.target.value)}
                    className="input-field"
                    placeholder="Computer Science"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">School</label>
                  <input
                    type="text"
                    value={edu.school}
                    onChange={(e) => updateArrayField('education', index, 'school', e.target.value)}
                    className="input-field"
                    placeholder="University Name"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Graduation Year</label>
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => updateArrayField('education', index, 'year', e.target.value)}
                    className="input-field"
                    placeholder="2024"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={() => addArrayItem('education', { degree: '', field: '', school: '', year: '' })}
            className="btn btn-secondary btn-full"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Education
          </button>
        </div>
      )}

      {/* Skills Section */}
      {activeSection === 'skills' && (
        <div className="slide-up">
          <div className="input-group">
            <label className="input-label">Skills (comma-separated)</label>
            <textarea
              value={data.skills.join(', ')}
              onChange={(e) => onChange({ ...data, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
              className="textarea-field"
              rows="5"
              placeholder="JavaScript, React, Node.js, Python, AWS, Docker"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {data.skills.map((skill, index) => (
              <span key={index} className="badge badge-secondary">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects Section */}
      {activeSection === 'projects' && (
        <div className="space-y-4 slide-up">
          {data.projects.map((project, index) => (
            <div key={index} className="card bg-gray-50 dark:bg-gray-800">
              <div className="flex justify-between mb-4">
                <h4 className="font-semibold">Project #{index + 1}</h4>
                <button
                  onClick={() => removeArrayItem('projects', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="input-group">
                  <label className="input-label">Project Name</label>
                  <input
                    type="text"
                    value={project.name}
                    onChange={(e) => updateArrayField('projects', index, 'name', e.target.value)}
                    className="input-field"
                    placeholder="E-commerce Platform"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Description</label>
                  <textarea
                    value={project.description}
                    onChange={(e) => updateArrayField('projects', index, 'description', e.target.value)}
                    className="textarea-field"
                    rows="3"
                    placeholder="Built a full-stack e-commerce platform using React and Node.js..."
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={() => addArrayItem('projects', { name: '', description: '' })}
            className="btn btn-secondary btn-full"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Project
          </button>
        </div>
      )}

      {/* Certifications Section */}
      {activeSection === 'certifications' && (
        <div className="space-y-4 slide-up">
          {data.certifications.map((cert, index) => (
            <div key={index} className="card bg-gray-50 dark:bg-gray-800">
              <div className="flex justify-between mb-4">
                <h4 className="font-semibold">Certification #{index + 1}</h4>
                <button
                  onClick={() => removeArrayItem('certifications', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="input-group">
                  <label className="input-label">Certification Name</label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => updateArrayField('certifications', index, 'name', e.target.value)}
                    className="input-field"
                    placeholder="AWS Certified Solutions Architect"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Issuing Organization</label>
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateArrayField('certifications', index, 'issuer', e.target.value)}
                    className="input-field"
                    placeholder="Amazon Web Services"
                  />
                </div>
                <div className="input-group">
                  <label className="input-label">Date Obtained</label>
                  <input
                    type="text"
                    value={cert.date}
                    onChange={(e) => updateArrayField('certifications', index, 'date', e.target.value)}
                    className="input-field"
                    placeholder="June 2023"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={() => addArrayItem('certifications', { name: '', issuer: '', date: '' })}
            className="btn btn-secondary btn-full"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Certification
          </button>
        </div>
      )}
    </div>
  );
};

export default ResumeForm;