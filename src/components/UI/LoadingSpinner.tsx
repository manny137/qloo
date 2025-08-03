import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  variant?: 'default' | 'gradient';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className = '',
  variant = 'default'
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const variantClasses = {
    default: 'border-gray-300 border-t-purple-600',
    gradient: 'border-transparent border-t-white'
  };

  return (
    <div className={`inline-block ${sizeClasses[size]} ${className}`}>
      <div className={`
        animate-spin rounded-full border-2 ${variantClasses[variant]}
        ${variant === 'gradient' ? 'bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-border' : ''}
      `}></div>
    </div>
  );
};