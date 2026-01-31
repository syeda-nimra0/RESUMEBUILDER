import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Chrome, ArrowLeft } from 'lucide-react';
import { authService } from '../services/authService';
import Button from '../components/shared/Button';
import Input from '../components/shared/Input';
import { validation } from '../utils/validation';

const AuthPage = ({ darkMode, toggleDarkMode }) => {
  const [mode, setMode] = useState('login'); // 'login', 'signup', 'forgot'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (mode === 'signup' && !validation.isRequired(formData.fullName)) {
      newErrors.fullName = 'Full name is required';
    }

    if (!validation.isValidEmail(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (mode !== 'forgot') {
      if (!validation.isValidPassword(formData.password)) {
        newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
      }

      if (mode === 'signup' && formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setMessage('');

    try {
      if (mode === 'login') {
        const { data, error } = await authService.signIn(formData.email, formData.password);
        if (error) throw new Error(error);
        navigate('/dashboard');
      } else if (mode === 'signup') {
        const { data, error } = await authService.signUp(formData.email, formData.password, formData.fullName);
        if (error) throw new Error(error);
        setMessage('Account created! Please check your email to verify.');
        setTimeout(() => setMode('login'), 2000);
      } else if (mode === 'forgot') {
        const { error } = await authService.resetPassword(formData.email);
        if (error) throw new Error(error);
        setMessage('Password reset link sent to your email!');
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const { error } = await authService.signInWithGoogle();
      if (error) throw new Error(error);
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-light-accent/5 via-purple-500/5 to-transparent dark:from-dark-accent/5 dark:via-purple-500/5"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.05) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="relative w-full max-w-md">
        <div className="card animate-scale-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-light-accent to-purple-600 dark:from-dark-accent dark:to-purple-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">R</span>
            </div>
            <h2 className="text-3xl font-display font-bold mb-2">
              {mode === 'login' && 'Welcome Back'}
              {mode === 'signup' && 'Create Account'}
              {mode === 'forgot' && 'Reset Password'}
            </h2>
            <p className="text-light-text-secondary dark:text-dark-text-secondary">
              {mode === 'login' && 'Sign in to continue building your resume'}
              {mode === 'signup' && 'Start building your professional resume'}
              {mode === 'forgot' && 'We\'ll send you a reset link'}
            </p>
          </div>

          {/* Messages */}
          {message && (
            <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-100 rounded-lg">
              {message}
            </div>
          )}

          {errors.general && (
            <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-100 rounded-lg">
              {errors.general}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'signup' && (
              <Input
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                error={errors.fullName}
                icon={<User className="w-5 h-5" />}
                required
              />
            )}

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              error={errors.email}
              icon={<Mail className="w-5 h-5" />}
              required
            />

            {mode !== 'forgot' && (
              <>
                <Input
                  label="Password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  error={errors.password}
                  icon={<Lock className="w-5 h-5" />}
                  required
                />

                {mode === 'signup' && (
                  <Input
                    label="Confirm Password"
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    error={errors.confirmPassword}
                    icon={<Lock className="w-5 h-5" />}
                    required
                  />
                )}
              </>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-sm text-light-accent dark:text-dark-accent hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
            >
              {mode === 'login' && 'Sign In'}
              {mode === 'signup' && 'Create Account'}
              {mode === 'forgot' && 'Send Reset Link'}
            </Button>
          </form>

          {/* Divider */}
          {mode !== 'forgot' && (
            <>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-light-border dark:border-dark-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-light-card dark:bg-dark-card text-light-text-secondary dark:text-dark-text-secondary">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Google Sign In */}
              <Button
                variant="outline"
                fullWidth
                onClick={handleGoogleSignIn}
                icon={<Chrome className="w-5 h-5" />}
              >
                Google
              </Button>
            </>
          )}

          {/* Footer Links */}
          <div className="mt-6 text-center text-sm">
            {mode === 'login' && (
              <p className="text-light-text-secondary dark:text-dark-text-secondary">
                Don't have an account?{' '}
                <button
                  onClick={() => setMode('signup')}
                  className="text-light-accent dark:text-dark-accent hover:underline font-semibold"
                >
                  Sign up
                </button>
              </p>
            )}
            
            {mode === 'signup' && (
              <p className="text-light-text-secondary dark:text-dark-text-secondary">
                Already have an account?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-light-accent dark:text-dark-accent hover:underline font-semibold"
                >
                  Sign in
                </button>
              </p>
            )}

            {mode === 'forgot' && (
              <button
                onClick={() => setMode('login')}
                className="text-light-accent dark:text-dark-accent hover:underline font-semibold flex items-center justify-center mx-auto"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to login
              </button>
            )}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-light-text-secondary dark:text-dark-text-secondary hover:text-light-accent dark:hover:text-dark-accent transition-colors"
          >
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;