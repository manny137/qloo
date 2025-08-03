import React, { useState } from 'react';
import { CheckCircle, ThumbsUp, Star, User, Sparkles, Heart, Palette, Clock } from 'lucide-react';
import { apiService, ApiError } from '../../services/api';
import { ChoiceApprovalResponse } from '../../types';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { ErrorMessage } from '../UI/ErrorMessage';

export const ChoiceApproval: React.FC = () => {
  const [itemDescription, setItemDescription] = useState('');
  const [userStyle, setUserStyle] = useState('');
  const [approval, setApproval] = useState<ChoiceApprovalResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleGetApproval = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemDescription.trim()) return;

    setLoading(true);
    setError(null);
    setShowResult(false);

    try {
      const response = await apiService.getChoiceApproval({
        item_description: itemDescription,
        user_style: userStyle || undefined
      });
      setApproval(response);
      setShowResult(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to get choice approval');
    } finally {
      setLoading(false);
    }
  };

  const getAffinityColor = (score: number) => {
    if (score >= 0.8) return 'bg-green-500/20 text-green-300';
    if (score >= 0.6) return 'bg-blue-500/20 text-blue-300';
    if (score >= 0.4) return 'bg-yellow-500/20 text-yellow-300';
    return 'bg-red-500/20 text-red-300';
  };

  const getAffinityEmoji = (score: number) => {
    if (score >= 0.8) return '🔥';
    if (score >= 0.6) return '👍';
    if (score >= 0.4) return '👌';
    return '🤔';
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-4">
          <Heart className="w-4 h-4" />
          <span>AI Style Approval</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          Should I Wear This?
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Get AI-powered approval for your fashion choices with personalized style analysis
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleGetApproval} className="space-y-6">
            <div>
              <label htmlFor="itemDescription" className="block text-sm font-medium text-white mb-3">
                Describe the item you're considering
              </label>
              <textarea
                id="itemDescription"
                value={itemDescription}
                onChange={(e) => setItemDescription(e.target.value)}
                placeholder="e.g., 'a floral summer dress with short sleeves' or 'black leather jacket with jeans'"
                className="input-modern w-full resize-none"
                disabled={loading}
                rows={3}
              />
            </div>
            
            <div>
              <label htmlFor="userStyle" className="block text-sm font-medium text-white mb-3">
                Your style preferences (optional)
              </label>
              <textarea
                id="userStyle"
                value={userStyle}
                onChange={(e) => setUserStyle(e.target.value)}
                placeholder="e.g., 'I prefer minimalist, professional styles' or 'I love bohemian, artistic looks'"
                className="input-modern w-full resize-none"
                disabled={loading}
                rows={2}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !itemDescription.trim()}
              className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-white" />
              ) : (
                <>
                  <ThumbsUp className="w-6 h-6" />
                  <span>Get Style Approval</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-4xl mx-auto">
          <ErrorMessage message={error} onRetry={() => handleGetApproval({ preventDefault: () => {} } as React.FormEvent)} />
        </div>
      )}

      {/* Results */}
      {showResult && approval && (
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 text-center space-y-8 animate-fade-in-up">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-green-300" />
            </div>
            
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {approval.approval}
              </h3>
              
              <div className="mb-6">
                <div className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full ${getAffinityColor(approval.affinity_score)}`}>
                  <Star className="w-6 h-6" />
                  <span className="font-semibold text-lg">
                    Affinity Score: {Math.round(approval.affinity_score * 100)}% {getAffinityEmoji(approval.affinity_score)}
                  </span>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 mb-6">
                <h4 className="font-semibold text-white mb-3 text-lg">AI Analysis:</h4>
                <p className="text-gray-300 text-lg">{approval.message}</p>
                {approval.style_analysis && (
                  <p className="text-gray-400 mt-3 text-base">{approval.style_analysis}</p>
                )}
              </div>

              {approval.user_profile && (
                <div className="glass rounded-2xl p-6">
                  <h4 className="font-semibold text-white mb-4 text-lg">Your Style Profile</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base">
                    <div className="flex items-center space-x-2">
                      <Palette className="w-4 h-4 text-purple-300" />
                      <span className="text-gray-300">Style:</span>
                      <span className="text-white capitalize">{approval.user_profile.style_preference}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                      <span className="text-gray-300">Colors:</span>
                      <span className="text-white">{approval.user_profile.color_preference.join(', ')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-purple-300" />
                      <span className="text-gray-300">Occasions:</span>
                      <span className="text-white">{approval.user_profile.occasion_focus.join(', ')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-purple-300" />
                      <span className="text-gray-300">Personality:</span>
                      <span className="text-white capitalize">{approval.user_profile.personality}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};