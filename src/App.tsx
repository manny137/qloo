import React, { useState, useEffect } from 'react';
import { Header } from './components/Layout/Header';
import { SmartSearch } from './components/Features/SmartSearch';
import { ActionableSuggestions } from './components/Features/ActionableSuggestions';
import { CulturalFusion } from './components/Features/CulturalFusion';
import { UniqueStyle } from './components/Features/UniqueStyle';
import { FashionTwin } from './components/Features/FashionTwin';
import { ChoiceApproval } from './components/Features/ChoiceApproval';
import { LandingHero } from './components/Features/LandingHero';
import { apiService } from './services/api';
import { AlertCircle, CheckCircle, Sparkles, Heart } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('landing');
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkBackendHealth = async () => {
      try {
        await apiService.healthCheck();
        setBackendStatus('online');
      } catch (error) {
        setBackendStatus('offline');
      } finally {
        setIsLoading(false);
      }
    };

    checkBackendHealth();
    const interval = setInterval(checkBackendHealth, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const renderActiveSection = () => {
    const sectionProps = {
      className: 'animate-fade-in-up'
    };

    switch (activeSection) {
      case 'landing':
        return <LandingHero onNavigate={setActiveSection} />;
      case 'search':
        return <SmartSearch {...sectionProps} />;
      case 'suggestions':
        return <ActionableSuggestions {...sectionProps} />;
      case 'culture':
        return <CulturalFusion {...sectionProps} />;
      case 'unique':
        return <UniqueStyle {...sectionProps} />;
      case 'twin':
        return <FashionTwin {...sectionProps} />;
      case 'approval':
        return <ChoiceApproval {...sectionProps} />;
      default:
        return <LandingHero onNavigate={setActiveSection} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-semibold gradient-text mb-2">Loading Fashion AI</h2>
          <p className="text-gray-600 dark:text-gray-300">Initializing your personalized experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header activeSection={activeSection} onSectionChange={setActiveSection} />
      
      {/* Backend Status Indicator - Only show when not on landing */}
      {activeSection !== 'landing' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            backendStatus === 'online' 
              ? 'status-online'
              : backendStatus === 'offline'
              ? 'status-offline'
              : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'
          }`}>
            {backendStatus === 'online' ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <span>
              Backend API: {backendStatus === 'checking' ? 'Checking...' : backendStatus}
            </span>
          </div>
        </div>
      )}

      <main className={activeSection === 'landing' ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'}>
        {backendStatus === 'offline' && activeSection !== 'landing' && (
          <div className="mb-8 glass rounded-2xl p-6 flex items-start space-x-4 animate-fade-in-up">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Backend API Unavailable</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                The Fashion AI backend at http://127.0.0.1:8000 is not responding. 
                Please ensure the backend server is running.
              </p>
              <button 
                onClick={() => window.location.reload()}
                className="btn-primary text-sm"
              >
                Retry Connection
              </button>
            </div>
          </div>
        )}
        
        <div className="animate-fade-in-scale">
          {renderActiveSection()}
        </div>
      </main>

      {/* Floating Choice Approval Button - Only show when not on landing */}
      {activeSection !== 'approval' && activeSection !== 'landing' && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setActiveSection('approval')}
            className="group relative"
            title="Should I wear this?"
          >
            <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <div className="absolute -inset-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
          </button>
        </div>
      )}

      {/* Background Decorative Elements - Only show when not on landing */}
      {activeSection !== 'landing' && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
      )}
    </div>
  );
}

export default App;