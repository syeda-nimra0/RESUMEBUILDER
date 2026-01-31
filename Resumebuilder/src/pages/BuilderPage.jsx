import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, Download, ArrowLeft, Sparkles, Plus, Trash2 } from 'lucide-react';
import { resumeService } from '../services/resumeService';
import { geminiService } from '../services/geminiService';
import { pdfGenerator } from '../utils/pdfGenerator';
import Button from '../components/shared/Button';
import Input from '../components/shared/Input';
import ATSTemplate from '../components/resume/templates/ATSTemplate';
import ModernTemplate from '../components/resume/templates/ModernTemplate';
import ProfessionalTemplate from '../components/resume/templates/ProfessionalTemplate';

const BuilderPage = ({ darkMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [selectedTemplate, setSelectedTemplate] = useState('ats');
  
  const [resumeData, setResumeData] = useState({
    title: '',
    template: 'ats',
    personal_info: {
      full_name: '',
      email: '',
      phone: '',
      location: '',
      job_title: '',
      linkedin: '',
      portfolio: '',
      profile_image: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: []
  });

  useEffect(() => {
    if (id) {
      loadResume();
    }
  }, [id]);

  const loadResume = async () => {
    setLoading(true);
    const { data, error } = await resumeService.getResumeById(id);
    if (!error && data) {
      setResumeData(data);
      setSelectedTemplate(data.template || 'ats');
    }
    setLoading(false);
  };

  const handleInputChange = (section, field, value) => {
    if (section === 'root') {
      setResumeData(prev => ({ ...prev, [field]: value }));
    } else {
      setResumeData(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
    }
  };

  const handleArrayAdd = (field) => {
    const newItem = field === 'experience' 
      ? { company: '', position: '', start_date: '', end_date: '', description: '' }
      : field === 'education'
      ? { institution: '', degree: '', field: '', graduation_date: '' }
      : field === 'projects'
      ? { name: '', description: '', technologies: '', link: '' }
      : field === 'certifications'
      ? { name: '', issuer: '', date: '' }
      : { language: '', proficiency: '' };
    
    setResumeData(prev => ({
      ...prev,
      [field]: [...prev[field], newItem]
    }));
  };

  const handleArrayUpdate = (field, index, key, value) => {
    setResumeData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => 
        i === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const handleArrayRemove = (field, index) => {
    setResumeData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSkillsChange = (value) => {
    const skills = value.split(',').map(s => s.trim()).filter(Boolean);
    setResumeData(prev => ({ ...prev, skills }));
  };

  const handleEnhanceSummary = async () => {
    if (!resumeData.summary) return;
    
    setEnhancing(true);
    const { data, error } = await geminiService.enhanceSummary(
      resumeData.summary,
      resumeData.personal_info.job_title,
      resumeData.experience.length
    );
    
    if (!error && data) {
      setResumeData(prev => ({ ...prev, summary: data }));
    }
    setEnhancing(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const dataToSave = { ...resumeData, template: selectedTemplate };
    
    const result = id 
      ? await resumeService.updateResume(id, dataToSave)
      : await resumeService.createResume(dataToSave);
    
    if (!result.error) {
      if (!id) {
        navigate(`/builder/${result.data.id}`);
      }
      alert('Resume saved successfully!');
    } else {
      alert('Error saving resume: ' + result.error);
    }
    setSaving(false);
  };

  const handleDownload = async () => {
    await pdfGenerator.generatePDF('resume-preview', `${resumeData.title || 'resume'}.pdf`);
  };

  const templates = {
    ats: ATSTemplate,
    modern: ModernTemplate,
    professional: ProfessionalTemplate
  };

  const TemplateComponent = templates[selectedTemplate];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner border-light-accent dark:border-dark-accent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-light-border/20 dark:hover:bg-dark-border/20 rounded-lg">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <Input
                value={resumeData.title}
                onChange={(e) => handleInputChange('root', 'title', e.target.value)}
                placeholder="Resume Title"
                className="max-w-xs"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="ghost" onClick={handleDownload} icon={<Download />}>
                Download
              </Button>
              <Button onClick={handleSave} loading={saving} icon={<Save />}>
                Save
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Template Selector */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4">Template</h3>
              <div className="grid grid-cols-3 gap-4">
                {['ats', 'modern', 'professional'].map(template => (
                  <button
                    key={template}
                    onClick={() => setSelectedTemplate(template)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedTemplate === template
                        ? 'border-light-accent dark:border-dark-accent bg-light-accent/10 dark:bg-dark-accent/10'
                        : 'border-light-border dark:border-dark-border hover:border-light-accent/50'
                    }`}
                  >
                    <div className="font-semibold capitalize">{template}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="card">
              <div className="flex overflow-x-auto space-x-2 mb-6 pb-2 border-b border-light-border dark:border-dark-border">
                {['personal', 'summary', 'experience', 'education', 'skills', 'projects'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg capitalize whitespace-nowrap transition-colors ${
                      activeTab === tab
                        ? 'bg-light-accent dark:bg-dark-accent text-white'
                        : 'hover:bg-light-border/20 dark:hover:bg-dark-border/20'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Personal Info Tab */}
              {activeTab === 'personal' && (
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    value={resumeData.personal_info.full_name}
                    onChange={(e) => handleInputChange('personal_info', 'full_name', e.target.value)}
                    required
                  />
                  <Input
                    label="Job Title"
                    value={resumeData.personal_info.job_title}
                    onChange={(e) => handleInputChange('personal_info', 'job_title', e.target.value)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Email"
                      type="email"
                      value={resumeData.personal_info.email}
                      onChange={(e) => handleInputChange('personal_info', 'email', e.target.value)}
                    />
                    <Input
                      label="Phone"
                      value={resumeData.personal_info.phone}
                      onChange={(e) => handleInputChange('personal_info', 'phone', e.target.value)}
                    />
                  </div>
                  <Input
                    label="Location"
                    value={resumeData.personal_info.location}
                    onChange={(e) => handleInputChange('personal_info', 'location', e.target.value)}
                  />
                  <Input
                    label="LinkedIn"
                    value={resumeData.personal_info.linkedin}
                    onChange={(e) => handleInputChange('personal_info', 'linkedin', e.target.value)}
                  />
                  <Input
                    label="Portfolio/Website"
                    value={resumeData.personal_info.portfolio}
                    onChange={(e) => handleInputChange('personal_info', 'portfolio', e.target.value)}
                  />
                </div>
              )}

              {/* Summary Tab */}
              {activeTab === 'summary' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Professional Summary</label>
                    <textarea
                      value={resumeData.summary}
                      onChange={(e) => handleInputChange('root', 'summary', e.target.value)}
                      rows={6}
                      className="input-field"
                      placeholder="Brief overview of your professional background..."
                    />
                  </div>
                  <Button
                    variant="secondary"
                    onClick={handleEnhanceSummary}
                    loading={enhancing}
                    icon={<Sparkles />}
                    fullWidth
                  >
                    Enhance with AI
                  </Button>
                </div>
              )}

              {/* Experience Tab */}
              {activeTab === 'experience' && (
                <div className="space-y-4">
                  {resumeData.experience.map((exp, index) => (
                    <div key={index} className="p-4 border border-light-border dark:border-dark-border rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold">Experience {index + 1}</h4>
                        <button
                          onClick={() => handleArrayRemove('experience', index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <Input
                        label="Company"
                        value={exp.company}
                        onChange={(e) => handleArrayUpdate('experience', index, 'company', e.target.value)}
                      />
                      <Input
                        label="Position"
                        value={exp.position}
                        onChange={(e) => handleArrayUpdate('experience', index, 'position', e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Start Date"
                          type="month"
                          value={exp.start_date}
                          onChange={(e) => handleArrayUpdate('experience', index, 'start_date', e.target.value)}
                        />
                        <Input
                          label="End Date"
                          type="month"
                          value={exp.end_date}
                          onChange={(e) => handleArrayUpdate('experience', index, 'end_date', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                          value={exp.description}
                          onChange={(e) => handleArrayUpdate('experience', index, 'description', e.target.value)}
                          rows={4}
                          className="input-field"
                          placeholder="• Achievement or responsibility..."
                        />
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" onClick={() => handleArrayAdd('experience')} icon={<Plus />} fullWidth>
                    Add Experience
                  </Button>
                </div>
              )}

              {/* Education Tab */}
              {activeTab === 'education' && (
                <div className="space-y-4">
                  {resumeData.education.map((edu, index) => (
                    <div key={index} className="p-4 border border-light-border dark:border-dark-border rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold">Education {index + 1}</h4>
                        <button
                          onClick={() => handleArrayRemove('education', index)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <Input
                        label="Institution"
                        value={edu.institution}
                        onChange={(e) => handleArrayUpdate('education', index, 'institution', e.target.value)}
                      />
                      <Input
                        label="Degree"
                        value={edu.degree}
                        onChange={(e) => handleArrayUpdate('education', index, 'degree', e.target.value)}
                      />
                      <Input
                        label="Field of Study"
                        value={edu.field}
                        onChange={(e) => handleArrayUpdate('education', index, 'field', e.target.value)}
                      />
                      <Input
                        label="Graduation Date"
                        type="month"
                        value={edu.graduation_date}
                        onChange={(e) => handleArrayUpdate('education', index, 'graduation_date', e.target.value)}
                      />
                    </div>
                  ))}
                  <Button variant="outline" onClick={() => handleArrayAdd('education')} icon={<Plus />} fullWidth>
                    Add Education
                  </Button>
                </div>
              )}

              {/* Skills Tab */}
              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Skills (comma-separated)</label>
                    <textarea
                      value={resumeData.skills.join(', ')}
                      onChange={(e) => handleSkillsChange(e.target.value)}
                      rows={6}
                      className="input-field"
                      placeholder="JavaScript, React, Node.js, Python..."
                    />
                  </div>
                </div>
              )}

              {/* Projects Tab */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  {resumeData.projects.map((proj, index) => (
                    <div key={index} className="p-4 border border-light-border dark:border-dark-border rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold">Project {index + 1}</h4>
                        <button
                          onClick={() => handleArrayRemove('projects', index)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <Input
                        label="Project Name"
                        value={proj.name}
                        onChange={(e) => handleArrayUpdate('projects', index, 'name', e.target.value)}
                      />
                      <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                          value={proj.description}
                          onChange={(e) => handleArrayUpdate('projects', index, 'description', e.target.value)}
                          rows={3}
                          className="input-field"
                        />
                      </div>
                      <Input
                        label="Technologies"
                        value={proj.technologies}
                        onChange={(e) => handleArrayUpdate('projects', index, 'technologies', e.target.value)}
                      />
                      <Input
                        label="Link"
                        value={proj.link}
                        onChange={(e) => handleArrayUpdate('projects', index, 'link', e.target.value)}
                      />
                    </div>
                  ))}
                  <Button variant="outline" onClick={() => handleArrayAdd('projects')} icon={<Plus />} fullWidth>
                    Add Project
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="card p-0 overflow-hidden">
              <div className="bg-light-accent/10 dark:bg-dark-accent/10 px-6 py-4">
                <h3 className="font-bold text-lg">Preview</h3>
              </div>
              <div className="p-6 bg-white dark:bg-gray-100">
                <div id="resume-preview" className="min-h-[1056px]">
                  <TemplateComponent data={resumeData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuilderPage;