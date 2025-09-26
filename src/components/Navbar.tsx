import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Current Issue', path: '/current-issue' },
    { name: 'Past Issues', path: '/past-issues' },
    { name: 'About', path: '/about' },
    { name: 'Subscribe', path: '/subscribe' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'backdrop-blur-md bg-white/80 dark:bg-charcoal/80 shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-electric-teal to-terracotta rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-electric-teal to-terracotta bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
              Lex Insta
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-charcoal dark:text-white hover:text-electric-teal dark:hover:text-electric-teal transition-colors duration-300 font-medium ${
                  location.pathname === link.path ? 'text-electric-teal' : ''
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-electric-teal transition-all duration-300 group-hover:w-full ${
                  location.pathname === link.path ? 'w-full' : ''
                }`}></span>
              </Link>
            ))}
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-frosted-gray/20 backdrop-blur-sm hover:bg-frosted-gray/30 transition-all duration-300 hover:scale-110"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-detail-gold" />
              ) : (
                <Moon className="w-5 h-5 text-ui-blue" />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-frosted-gray/20 backdrop-blur-sm hover:bg-frosted-gray/30 transition-all duration-300"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-detail-gold" />
              ) : (
                <Moon className="w-5 h-5 text-ui-blue" />
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-frosted-gray/20 backdrop-blur-sm hover:bg-frosted-gray/30 transition-all duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-charcoal dark:text-white" />
              ) : (
                <Menu className="w-6 h-6 text-charcoal dark:text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-charcoal/95 backdrop-blur-md border-t border-frosted-gray/20">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block text-lg font-medium text-charcoal dark:text-white hover:text-electric-teal dark:hover:text-electric-teal transition-colors duration-300 ${
                    location.pathname === link.path ? 'text-electric-teal' : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;