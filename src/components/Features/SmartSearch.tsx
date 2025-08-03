import React, { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, User, Settings, Filter, X, ChevronDown, Zap, Palette, Clock } from 'lucide-react';
import { apiService, ApiError } from '../../services/api';
import { FashionItem, UserProfile } from '../../types';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { ErrorMessage } from '../UI/ErrorMessage';
import { Card } from '../UI/Card';

export const SmartSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [stylePreferences, setStylePreferences] = useState('');
  const [showPreferences, setShowPreferences] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [results, setResults] = useState<FashionItem[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  
  // Advanced filters
  const [clothingType, setClothingType] = useState('');
  const [dominantColor, setDominantColor] = useState('');
  const [patternType, setPatternType] = useState('');
  const [occasion, setOccasion] = useState('');
  
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced search suggestions
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length > 0) {
        try {
          const data = await apiService.getSearchSuggestions(query, 8);
          setSuggestions(data.suggestions || []);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Failed to get suggestions:', error);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle keyboard navigation for suggestions
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showSuggestions) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedSuggestionIndex(prev => 
            prev < suggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedSuggestionIndex >= 0 && suggestions[selectedSuggestionIndex]) {
            setQuery(suggestions[selectedSuggestionIndex]);
            setShowSuggestions(false);
            setSelectedSuggestionIndex(-1);
          }
          break;
        case 'Escape':
          setShowSuggestions(false);
          setSelectedSuggestionIndex(-1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showSuggestions, suggestions, selectedSuggestionIndex]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setShowSuggestions(false);

    try {
      let response;
      
      // Use advanced search if filters are applied
      if (clothingType || dominantColor || patternType || occasion) {
        response = await apiService.advancedSearch({
          query,
          stylePreferences: stylePreferences || undefined,
          clothingType: clothingType || undefined,
          dominantColor: dominantColor || undefined,
          patternType: patternType || undefined,
          occasion: occasion || undefined,
        });
      } else {
        response = await apiService.search(query, stylePreferences || undefined);
      }
      
      setResults(response.items);
      setUserProfile(response.personalization || null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
  };

  const clearFilters = () => {
    setClothingType('');
    setDominantColor('');
    setPatternType('');
    setOccasion('');
  };

  const hasActiveFilters = clothingType || dominantColor || patternType || occasion;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-4">
          <Zap className="w-4 h-4" />
          <span>AI-Powered Fashion Discovery</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          Smart Fashion Search
        </h2>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Describe what you're looking for and let AI personalize the results with advanced fashion intelligence
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Main Search Input */}
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., 'a red summer dress for casual occasions'"
                className="input-modern w-full pl-14 pr-4 py-4 text-lg"
                disabled={loading}
              />
              
              {/* Search Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
                <div
                  ref={suggestionsRef}
                  className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl shadow-xl z-20 max-h-80 overflow-y-auto"
                >
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className={`w-full text-left px-6 py-4 hover:bg-white/10 transition-colors ${
                        index === selectedSuggestionIndex ? 'bg-white/20 text-white' : 'text-gray-700 dark:text-gray-200'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Search className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{suggestion}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Advanced Filters */}
            <div>
              <button
                type="button"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="flex items-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-white transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Advanced Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
              </button>
              
              {showAdvancedFilters && (
                <div className="mt-4 p-6 bg-white/5 rounded-2xl space-y-4 animate-fade-in-up">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Clothing Type</label>
                      <input
                        type="text"
                        value={clothingType}
                        onChange={(e) => setClothingType(e.target.value)}
                        placeholder="e.g., dress, shirt, pants"
                        className="input-modern w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color</label>
                      <input
                        type="text"
                        value={dominantColor}
                        onChange={(e) => setDominantColor(e.target.value)}
                        placeholder="e.g., red, blue, black"
                        className="input-modern w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Pattern</label>
                      <input
                        type="text"
                        value={patternType}
                        onChange={(e) => setPatternType(e.target.value)}
                        placeholder="e.g., floral, striped, solid"
                        className="input-modern w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Occasion</label>
                      <input
                        type="text"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        placeholder="e.g., casual, formal, business"
                        className="input-modern w-full"
                      />
                    </div>
                  </div>
                  
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="flex items-center space-x-2 text-sm text-red-400 hover:text-red-300 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>Clear all filters</span>
                    </button>
                  )}
                </div>
              )}
            </div>
            
            {/* Style Preferences */}
            <div>
              <button
                type="button"
                onClick={() => setShowPreferences(!showPreferences)}
                className="flex items-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-white transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span>Personalize with your style preferences (optional)</span>
              </button>
              
              {showPreferences && (
                <div className="mt-4 animate-fade-in-up">
                  <textarea
                    value={stylePreferences}
                    onChange={(e) => setStylePreferences(e.target.value)}
                    placeholder="e.g., 'I love minimalist style, prefer business casual wear, and like neutral colors'"
                    className="input-modern w-full resize-none"
                    rows={3}
                  />
                </div>
              )}
            </div>
            
            {/* Search Button */}
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Find Fashion</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-4xl mx-auto">
          <ErrorMessage message={error} onRetry={() => handleSearch({ preventDefault: () => {} } as React.FormEvent)} />
        </div>
      )}

      {/* User Profile */}
      {userProfile && (
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-3">Your Style Profile</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Palette className="w-4 h-4 text-purple-300" />
                    <span className="text-gray-300">Style:</span>
                    <span className="text-white capitalize">{userProfile.style_preference}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                    <span className="text-gray-300">Colors:</span>
                    <span className="text-white">{userProfile.color_preference.join(', ')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-purple-300" />
                    <span className="text-gray-300">Occasions:</span>
                    <span className="text-white">{userProfile.occasion_focus.join(', ')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-purple-300" />
                    <span className="text-gray-300">Personality:</span>
                    <span className="text-white capitalize">{userProfile.personality}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      {results.length > 0 && (
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">
              Found {results.length} items for "{query}"
            </h3>
            {hasActiveFilters && (
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <span>With filters:</span>
                <div className="flex space-x-2">
                  {clothingType && <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full">{clothingType}</span>}
                  {dominantColor && <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full">{dominantColor}</span>}
                  {patternType && <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full">{patternType}</span>}
                  {occasion && <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full">{occasion}</span>}
                </div>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((item, index) => (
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
                    {item.pattern_description || item.remarks || 'Stylish fashion item'}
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