import React from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun, LogOut, User } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode, user, onSignOut }) => {
  return (
    <nav className="bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border sticky top-0 z-40 backdrop-blur-lg bg-opacity-90">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-light-accent to-purple-600 dark:from-dark-accent dark:to-purple-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-xl font-display font-bold hidden sm:inline">
              ResumeBuilder
            </span>
          </Link>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* User Info */}
            {user && (
              <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-light-bg dark:bg-dark-bg rounded-lg">
                <User className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
                <span className="text-sm font-medium">
                  {user.email}
                </span>
              </div>
            )}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Sign Out */}
            {onSignOut && (
              <button
                onClick={onSignOut}
                className="p-2 rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;