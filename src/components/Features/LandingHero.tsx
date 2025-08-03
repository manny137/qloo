import React from 'react';
import { Sparkles, Search, Palette, Users, Zap, ArrowRight, Star, Lightbulb, Gem, Heart } from 'lucide-react';

interface LandingHeroProps {
  onNavigate?: (section: string) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ onNavigate }) => {
  const handleFeatureClick = (section: string) => {
    if (onNavigate) {
      onNavigate(section);
    }
  };

  const handleStartExploring = () => {
    if (onNavigate) {
      onNavigate('search');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-8 animate-fade-in-up">
          <Star className="w-4 h-4" />
          <span>AI-Powered Fashion Intelligence</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <span className="gradient-text">Discover</span>
          <br />
          <span className="text-white">Your Perfect Style</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Experience the future of fashion with AI-powered search, personalized recommendations, and cultural fusion styling
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {/* Smart Search Card */}
          <button 
            onClick={() => handleFeatureClick('search')}
            className="glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Search className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Smart Search</h3>
            <p className="text-gray-300 text-sm mb-3">AI-powered fashion discovery with natural language queries</p>
            <div className="flex items-center justify-center space-x-1 text-purple-300 text-xs font-medium">
              <span>Try it now</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>

          {/* Cultural Fusion Card */}
          <button 
            onClick={() => handleFeatureClick('culture')}
            className="glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-500/50"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Cultural Fusion</h3>
            <p className="text-gray-300 text-sm mb-3">Blend global styles and create unique fashion combinations</p>
            <div className="flex items-center justify-center space-x-1 text-pink-300 text-xs font-medium">
              <span>Explore cultures</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>

          {/* Fashion Twin Card */}
          <button 
            onClick={() => handleFeatureClick('twin')}
            className="glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Style Matching</h3>
            <p className="text-gray-300 text-sm mb-3">Find your fashion twin and discover similar style preferences</p>
            <div className="flex items-center justify-center space-x-1 text-blue-300 text-xs font-medium">
              <span>Find your twin</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>
        </div>

        {/* Additional Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          {/* Actionable Suggestions Card */}
          <button 
            onClick={() => handleFeatureClick('suggestions')}
            className="glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500/50"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Get Inspired</h3>
            <p className="text-gray-300 text-sm mb-3">Discover personalized fashion recommendations</p>
            <div className="flex items-center justify-center space-x-1 text-orange-300 text-xs font-medium">
              <span>Get inspired</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>

          {/* Unique Style Card */}
          <button 
            onClick={() => handleFeatureClick('unique')}
            className="glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Gem className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Unique Style</h3>
            <p className="text-gray-300 text-sm mb-3">Find alternatives and discover your unique fashion</p>
            <div className="flex items-center justify-center space-x-1 text-emerald-300 text-xs font-medium">
              <span>Be unique</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>

          {/* Choice Approval Card */}
          <button 
            onClick={() => handleFeatureClick('approval')}
            className="glass rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500/50"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Style Approval</h3>
            <p className="text-gray-300 text-sm mb-3">Get AI-powered approval for your fashion choices</p>
            <div className="flex items-center justify-center space-x-1 text-green-300 text-xs font-medium">
              <span>Get approval</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
            </div>
          </button>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <button 
            onClick={handleStartExploring}
            className="btn-primary text-lg px-8 py-4 flex items-center space-x-2 group"
          >
            <Sparkles className="w-5 h-5" />
            <span>Start Exploring</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          
          <button className="btn-secondary text-lg px-8 py-4 flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Learn More</span>
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">10K+</div>
            <div className="text-gray-300">Fashion Items</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">95%</div>
            <div className="text-gray-300">Search Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-gray-300">AI Assistance</div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-4 h-4 bg-purple-400 rounded-full opacity-60"></div>
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-3 h-3 bg-pink-400 rounded-full opacity-60"></div>
      </div>
      <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-5 h-5 bg-blue-400 rounded-full opacity-60"></div>
      </div>
      <div className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '0.5s' }}>
        <div className="w-2 h-2 bg-purple-400 rounded-full opacity-60"></div>
      </div>
    </div>
  );
}; 