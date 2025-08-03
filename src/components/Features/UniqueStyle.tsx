import React, { useState } from "react";
import { Gem, Sparkles, Zap, ArrowRight } from "lucide-react";
import { apiService, ApiError } from "../../services/api";
import { FashionItem } from "../../types";
import { LoadingSpinner } from "../UI/LoadingSpinner";
import { ErrorMessage } from "../UI/ErrorMessage";

interface AntiRecItem extends FashionItem {}

export const UniqueStyle: React.FC = () => {
  const [currentItemDescription, setCurrentItemDescription] = useState("");
  const [stylePreferences, setStylePreferences] = useState("");
  const [uniqueItems, setUniqueItems] = useState<AntiRecItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFindUniqueStyle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentItemDescription.trim()) return;

    setLoading(true);
    setError(null);
    setUniqueItems([]);

    try {
      const response = await apiService.getAntiRecommendations({
        current_item_description: currentItemDescription,
        style_preferences: stylePreferences || undefined,
      });
      setUniqueItems(response.items);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Failed to find unique style recommendations"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-4">
          <Gem className="w-4 h-4" />
          <span>Unique Style Discovery</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          Find Your Unique Style
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Discover hidden gems and alternatives by describing items you're tired of or want to replace
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleFindUniqueStyle} className="space-y-6">
            <div>
              <label
                htmlFor="currentItemDescription"
                className="block text-sm font-medium text-white mb-3"
              >
                Describe a Current Item
              </label>
              <textarea
                id="currentItemDescription"
                value={currentItemDescription}
                onChange={(e) => setCurrentItemDescription(e.target.value)}
                placeholder="e.g., 'a black formal suit' or 'plain white sneakers' or 'basic blue jeans'"
                className="input-modern w-full resize-none"
                disabled={loading}
                rows={3}
              />
            </div>

            <div>
              <label
                htmlFor="stylePreferences"
                className="block text-sm font-medium text-white mb-3"
              >
                Your General Style (Optional)
              </label>
              <input
                type="text"
                id="stylePreferences"
                value={stylePreferences}
                onChange={(e) => setStylePreferences(e.target.value)}
                placeholder="e.g., 'I usually wear conservative styles' or 'I prefer bold and unique pieces'"
                className="input-modern w-full"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !currentItemDescription.trim()}
              className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                <>
                  <Gem className="w-6 h-6" />
                  <span>Discover Alternatives</span>
                  <ArrowRight className="w-5 h-5" />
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
              handleFindUniqueStyle({
                preventDefault: () => {},
              } as React.FormEvent)
            }
          />
        </div>
      )}

      {/* Results */}
      {uniqueItems.length > 0 && (
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              Unique Alternatives Found
            </h3>
            <p className="text-gray-300">Here are some distinctive alternatives to "{currentItemDescription}"</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {uniqueItems.map((item, index) => (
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
                  <div className="absolute top-3 left-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                      <Gem className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-white capitalize text-lg">{item.clothing_type}</h3>
                  <p className="text-gray-300 text-sm">
                    {item.pattern_description || item.remarks || 'Unique alternative style'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-medium rounded-full">
                      {item.dominant_color}
                    </span>
                    {item.secondary_color && (
                      <span className="px-2 py-1 bg-teal-500/20 text-teal-300 text-xs font-medium rounded-full">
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
