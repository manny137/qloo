import React, { useState } from "react";
import { Lightbulb, MapPin, Star, Sparkles, Zap } from "lucide-react";
import { apiService, ApiError, FashionItemResponse } from "../../services/api";
import { FashionPlace } from "../../types";
import { LoadingSpinner } from "../UI/LoadingSpinner";
import { ErrorMessage } from "../UI/ErrorMessage";

export const ActionableSuggestions: React.FC = () => {
  const [userId, setUserId] = useState("");
  const [suggestions, setSuggestions] = useState<FashionPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestions = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await apiService.getInspiration(userId);
      if (!response || !Array.isArray(response.items)) {
        throw new ApiError("Invalid response format");
      }
      setSuggestions(
        response.items.map((item: FashionItemResponse) => ({
          id: item.id,
          name: item.clothing_type,
          location: `${item.dominant_color} ${item.pattern_type || "style"}`,
          rating: 4.5,
          style_focus: item.occasion_suitability.join(", ") || "Casual",
        }))
      );
    } catch (err: unknown) {
      if (err instanceof ApiError || err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to get suggestions");
      }
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-4">
          <Lightbulb className="w-4 h-4" />
          <span>AI-Powered Inspiration</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          Get Inspired
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Discover personalized fashion recommendations tailored to your unique style preferences
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleGetSuggestions} className="space-y-6">
            <div>
              <label
                htmlFor="userId"
                className="block text-sm font-medium text-white mb-3"
              >
                Describe Your Style Preferences
              </label>
              <input
                type="text"
                id="userId"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g., 'I love minimalist style with neutral colors' or 'bohemian and artistic'"
                className="input-modern w-full"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !userId.trim()}
              className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                <>
                  <Lightbulb className="w-6 h-6" />
                  <span>Get Inspired</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-4xl mx-auto">
          <ErrorMessage
            message={error}
            onRetry={() =>
              handleGetSuggestions({
                preventDefault: () => {},
              } as React.FormEvent)
            }
          />
        </div>
      )}

      {/* Results */}
      {suggestions.length > 0 && (
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              Your Personalized Recommendations
            </h3>
            <p className="text-gray-300">Curated just for your style preferences</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((place, index) => (
              <div 
                key={place.id} 
                className="glass rounded-2xl p-6 card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-8 h-8 text-purple-300" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-white text-lg capitalize">{place.name}</h3>
                  <p className="text-gray-300 text-sm">{place.location}</p>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-300">
                      {place.rating || 4.5} rating
                    </span>
                  </div>
                  <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-medium rounded-full">
                    {place.style_focus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
