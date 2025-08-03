import React, { useState } from 'react';
import { Users, Heart, Zap, Sparkles, Palette, Clock } from 'lucide-react';
import { apiService, ApiError } from '../../services/api';
import { TwinResponse, FashionItem, UserProfile } from '../../types';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { ErrorMessage } from '../UI/ErrorMessage';

export const FashionTwin: React.FC = () => {
  const [preferences, setPreferences] = useState('');
  const [twinData, setTwinData] = useState<TwinResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFindTwin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preferences.trim()) return;

    setLoading(true);
    setError(null);
    setTwinData(null);

    try {
      const response = await apiService.findTwin(preferences);
      setTwinData(response);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to find your fashion twin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-4">
          <Users className="w-4 h-4" />
          <span>AI Style Matching</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          Find Your Fashion Twin
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Discover fashion items that perfectly match your unique style profile and personality
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleFindTwin} className="space-y-6">
            <div>
              <label htmlFor="preferences" className="block text-sm font-medium text-white mb-3">
                Describe Your Style
              </label>
              <textarea
                id="preferences"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., 'I love minimalist, professional styles with neutral colors' or 'bohemian and artistic with bold patterns'"
                className="input-modern w-full resize-none"
                disabled={loading}
                rows={4}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !preferences.trim()}
              className="w-full btn-secondary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                <>
                  <Users className="w-6 h-6" />
                  <span>Find My Fashion Twin</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-4xl mx-auto">
          <ErrorMessage message={error} onRetry={() => handleFindTwin({ preventDefault: () => {} } as React.FormEvent)} />
        </div>
      )}

      {/* Results */}
      {twinData && twinData.twin_items && twinData.twin_items.length > 0 && (
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Style Profile */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-3">Your Style Profile</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Palette className="w-4 h-4 text-purple-300" />
                    <span className="text-gray-300">Style:</span>
                    <span className="text-white capitalize">{twinData.style_profile.style_preference}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                    <span className="text-gray-300">Colors:</span>
                    <span className="text-white">{twinData.style_profile.color_preference.join(', ')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-purple-300" />
                    <span className="text-gray-300">Occasions:</span>
                    <span className="text-white">{twinData.style_profile.occasion_focus.join(', ')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4 text-purple-300" />
                    <span className="text-gray-300">Personality:</span>
                    <span className="text-white capitalize">{twinData.style_profile.personality}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Header */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              {twinData.message}
            </h3>
            <p className="text-gray-300 mb-6">{twinData.note}</p>
          </div>

          {/* Fashion Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {twinData.twin_items.map((item, index) => (
              <div 
                key={item.id} 
                className="glass rounded-2xl overflow-hidden card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 bg-gray-100 overflow-hidden">
                  <img
                    src={`http://127.0.0.1:8000${item.image_url}`}
                    alt={`${item.clothing_type} - ${item.dominant_color}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik02MCA2MEgxNDBWMTQwSDYwVjYwWiIgZmlsbD0iI0Q5RDlEOSIvPgo8L3N2Zz4K';
                    }}
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-black/50 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                      #{item.original_id}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-white capitalize text-lg">{item.clothing_type}</h3>
                  <p className="text-gray-300 text-sm">
                    {item.pattern_description || item.remarks || 'Perfect match for your style'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full">
                      {item.dominant_color}
                    </span>
                    {item.secondary_color && (
                      <span className="px-2 py-1 bg-green-500/20 text-green-300 text-xs font-medium rounded-full">
                        {item.secondary_color}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.occasion_suitability.map((occasion, idx) => (
                      <span key={idx} className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs font-medium rounded-full">
                        {occasion}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};