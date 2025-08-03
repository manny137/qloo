import React, { useState, useEffect } from 'react';
import { Sparkles, Palette, Search, Users, Heart, Zap, Menu, X, Home } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sections = [
  { id: 'landing', name: 'Home', icon: Home, description: 'Welcome to Fashion AI' },
  { id: 'search', name: 'Smart Search', icon: Search, description: 'AI-powered fashion discovery' },
  { id: 'suggestions', name: 'Get Inspired', icon: Sparkles, description: 'Personalized recommendations' },
  { id: 'culture', name: 'Cultural Fusion', icon: Palette, description: 'Global style blending' },
  { id: 'unique', name: 'Unique Style', icon: Zap, description: 'Stand out from the crowd' },
  { id: 'twin', name: 'Fashion Twin', icon: Users, description: 'Find your style match' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, onSectionChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong' : 'glass'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Sparkles className="w-7 h-7 text-white animate-pulse-slow" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-bold gradient-text">
                  Fashion AI
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Powered by Qloo Intelligence</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-2">
              {sections.map(({ id, name, icon: Icon, description }) => (
                <div key={id} className="relative group">
                  <button
                    onClick={() => onSectionChange(id)}
                    className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center space-x-2 relative overflow-hidden ${
                      activeSection === id
                        ? 'bg-white/20 text-white shadow-lg'
                        : 'text-gray-700 dark:text-gray-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{name}</span>
                    {activeSection === id && (
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl"></div>
                    )}
                  </button>
                  
                  {/* Tooltip */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-black/80 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-10">
                    {description}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
                  </div>
                </div>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700 dark:text-gray-200" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-200" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-20 left-0 right-0 z-40 glass-strong animate-fade-in-up">
          <div className="px-4 py-6 space-y-2">
            {sections.map(({ id, name, icon: Icon, description }) => (
              <button
                key={id}
                onClick={() => {
                  onSectionChange(id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center space-x-3 ${
                  activeSection === id
                    ? 'bg-white/20 text-white'
                    : 'text-gray-700 dark:text-gray-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <div className="text-left">
                  <div>{name}</div>
                  <div className="text-xs opacity-70">{description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className="h-20"></div>
    </>
  );
};