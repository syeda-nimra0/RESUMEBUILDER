import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Search, Filter, LogOut, Moon, Sun, FileText, Edit, Trash2, Download, Eye } from 'lucide-react';
import { authService } from '../services/authService';
import { resumeService } from '../services/resumeService';
import { pdfGenerator } from '../utils/pdfGenerator';
import Button from '../components/shared/Button';

const DashboardPage = ({ darkMode, toggleDarkMode }) => {
  const [resumes, setResumes] = useState([]);
  const [filteredResumes, setFilteredResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTemplate, setFilterTemplate] = useState('all');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadUserData();
    loadResumes();
  }, []);

  useEffect(() => {
    filterResumes();
  }, [searchQuery, filterTemplate, resumes]);

  const loadUserData = async () => {
    const { user } = await authService.getCurrentUser();
    setUser(user);
  };

  const loadResumes = async () => {
    setLoading(true);
    const { data, error } = await resumeService.getResumes();
    if (!error && data) {
      setResumes(data);
    }
    setLoading(false);
  };

  const filterResumes = () => {
    let filtered = [...resumes];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(resume =>
        resume.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resume.personal_info?.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Template filter
    if (filterTemplate !== 'all') {
      filtered = filtered.filter(resume => resume.template === filterTemplate);
    }

    setFilteredResumes(filtered);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;
    
    const { error } = await resumeService.deleteResume(id);
    if (!error) {
      setResumes(resumes.filter(r => r.id !== id));
    }
  };

  const handleSignOut = async () => {
    await authService.signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-light-accent to-purple-600 dark:from-dark-accent dark:to-purple-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <div>
                <h1 className="text-xl font-display font-bold">Dashboard</h1>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  Welcome back, {user?.user_metadata?.full_name || 'User'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={handleSignOut}
                className="p-2 rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Actions Bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex-1 w-full md:max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Search resumes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <select
              value={filterTemplate}
              onChange={(e) => setFilterTemplate(e.target.value)}
              className="input-field"
            >
              <option value="all">All Templates</option>
              <option value="ats">ATS Template</option>
              <option value="modern">Modern Template</option>
              <option value="professional">Professional Template</option>
            </select>

            <Link to="/builder">
              <Button icon={<Plus />}>
                New Resume
              </Button>
            </Link>
          </div>
        </div>

        {/* Resumes Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="spinner border-light-accent dark:border-dark-accent"></div>
          </div>
        ) : filteredResumes.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-24 h-24 mx-auto text-light-text-secondary dark:text-dark-text-secondary mb-4 opacity-50" />
            <h3 className="text-2xl font-bold mb-2">No resumes yet</h3>
            <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
              Create your first professional resume
            </p>
            <Link to="/builder">
              <Button icon={<Plus />}>
                Create Resume
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResumes.map((resume) => (
              <div
                key={resume.id}
                className="card group hover:shadow-2xl hover:border-light-accent dark:hover:border-dark-accent transition-all duration-300"
              >
                {/* Resume Preview */}
                <div className="aspect-[3/4] bg-white rounded-lg mb-4 overflow-hidden border border-light-border dark:border-dark-border">
                  <div className="p-6 scale-75 origin-top-left transform">
                    <h3 className="font-bold text-xl mb-2 text-gray-900">
                      {resume.personal_info?.full_name || 'Your Name'}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {resume.personal_info?.job_title || 'Job Title'}
                    </p>
                    <div className="space-y-2">
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                      <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>

                {/* Resume Info */}
                <div className="mb-4">
                  <h3 className="font-bold text-lg mb-1">{resume.title || 'Untitled Resume'}</h3>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    Updated {new Date(resume.updated_at).toLocaleDateString()}
                  </p>
                  <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent">
                    {resume.template || 'ATS'} Template
                  </span>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => navigate(`/builder/${resume.id}`)}
                    className="p-2 rounded-lg border border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent hover:bg-light-accent/10 dark:hover:bg-dark-accent/10 transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4 mx-auto" />
                  </button>
                  <button
                    onClick={() => navigate(`/builder/${resume.id}`)}
                    className="p-2 rounded-lg border border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent hover:bg-light-accent/10 dark:hover:bg-dark-accent/10 transition-colors"
                    title="Preview"
                  >
                    <Eye className="w-4 h-4 mx-auto" />
                  </button>
                  <button
                    onClick={() => handleDelete(resume.id)}
                    className="p-2 rounded-lg border border-light-border dark:border-dark-border hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 mx-auto text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;