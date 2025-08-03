import React, { useState } from 'react';
import { Palette, Globe, Plus, X, Sparkles } from 'lucide-react';
import { apiService, ApiError } from '../../services/api';
import { FashionItem } from '../../types';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { ErrorMessage } from '../UI/ErrorMessage';

const popularCultures = [
  'French', 'Japanese', 'Korean', 'Italian', 'Moroccan', 'Indian', 
  'Mexican', 'Scandinavian', 'Brazilian', 'British', 'Spanish', 'African'
];

export const CulturalFusion: React.FC = () => {
  const [userId, setUserId] = useState('');
  const [selectedCultures, setSelectedCultures] = useState<string[]>([]);
  const [customCulture, setCustomCulture] = useState('');
  const [recommendations, setRecommendations] = useState<FashionItem[]>([]);
  const [culturalBlend, setCulturalBlend] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addCulture = (culture: string) => {
    if (!selectedCultures.includes(culture) && selectedCultures.length < 5) {
      setSelectedCultures([...selectedCultures, culture]);
    }
  };

  const removeCulture = (culture: string) => {
    setSelectedCultures(selectedCultures.filter(c => c !== culture));
  };

  const addCustomCulture = () => {
    if (customCulture.trim() && !selectedCultures.includes(customCulture.trim())) {
      addCulture(customCulture.trim());
      setCustomCulture('');
    }
  };

  const handleGetRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim() || selectedCultures.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const response = await apiService.getMixedCultureRecommendations({
        user_id: userId,
        cultures: selectedCultures
      });
      setRecommendations(response.items);
      setCulturalBlend(response.cultural_blend);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to get cultural fusion recommendations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-4">
          <Globe className="w-4 h-4" />
          <span>Global Style Fusion</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          Cultural Style Blender
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Mix different cultural styles to create your unique fusion and discover global fashion inspiration
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleGetRecommendations} className="space-y-6">
            <div>
              <label htmlFor="userId" className="block text-sm font-medium text-white mb-3">
                Describe Your Style Preferences
              </label>
              <input
                type="text"
                id="userId"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g., 'I love mixing traditional and modern styles' or 'minimalist with cultural touches'"
                className="input-modern w-full"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-3">
                Select Cultures (up to 5)
              </label>
              
              {selectedCultures.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedCultures.map((culture) => (
                    <span
                      key={culture}
                      className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 text-sm font-medium rounded-full flex items-center space-x-2"
                    >
                      <span>{culture}</span>
                      <button
                        type="button"
                        onClick={() => removeCulture(culture)}
                        className="w-4 h-4 flex items-center justify-center hover:bg-purple-500/30 rounded-full transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {popularCultures.map((culture) => (
                  <button
                    key={culture}
                    type="button"
                    onClick={() => addCulture(culture)}
                    disabled={selectedCultures.includes(culture) || selectedCultures.length >= 5}
                    className="px-3 py-2 text-sm border border-white/20 rounded-lg hover:bg-white/10 hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white"
                  >
                    {culture}
                  </button>
                ))}
              </div>

              <div className="flex space-x-2">
                <input
                  type="text"
                  value={customCulture}
                  onChange={(e) => setCustomCulture(e.target.value)}
                  placeholder="Add custom culture"
                  className="flex-1 input-modern text-sm"
                  disabled={selectedCultures.length >= 5}
                />
                <button
                  type="button"
                  onClick={addCustomCulture}
                  disabled={!customCulture.trim() || selectedCultures.length >= 5}
                  className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-purple-500/30"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !userId.trim() || selectedCultures.length === 0}
              className="w-full btn-secondary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                <>
                  <Palette className="w-6 h-6" />
                  <span>Blend Cultures</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-4xl mx-auto">
          <ErrorMessage message={error} onRetry={() => handleGetRecommendations({ preventDefault: () => {} } as React.FormEvent)} />
        </div>
      )}

      {/* Results */}
      {recommendations.length > 0 && (
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              Your {culturalBlend} Fusion Collection
            </h3>
            <div className="flex justify-center items-center space-x-2">
              <Globe className="w-5 h-5 text-purple-300" />
              <span className="text-purple-300 font-medium">
                {selectedCultures.join(' × ')} Blend
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recommendations.map((item, index) => (
              <div 
                key={item.id} 
                className="glass rounded-2xl overflow-hidden card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-orange-500/20 overflow-hidden">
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
                    {item.pattern_description || item.remarks || 'Cultural fusion piece'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs font-medium rounded-full">
                      {item.dominant_color}
                    </span>
                    {item.secondary_color && (
                      <span className="px-2 py-1 bg-pink-500/20 text-pink-300 text-xs font-medium rounded-full">
                        {item.secondary_color}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.occasion_suitability.map((occasion, idx) => (
                      <span key={idx} className="px-2 py-1 bg-orange-500/20 text-orange-300 text-xs font-medium rounded-full">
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