import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  variant?: 'default' | 'glass' | 'glass-strong';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = false,
  variant = 'default'
}) => {
  const baseClasses = 'rounded-2xl p-6 transition-all duration-300';
  
  const variantClasses = {
    default: 'bg-white shadow-sm border border-gray-100 dark:bg-gray-800 dark:border-gray-700',
    glass: 'glass',
    'glass-strong': 'glass-strong'
  };
  
  const hoverClasses = hover ? 'card-hover' : '';

  return (
    <div className={`
      ${baseClasses}
      ${variantClasses[variant]}
      ${hoverClasses}
      ${className}
    `}>
      {children}
    </div>
  );
};