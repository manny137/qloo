import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  variant?: 'error' | 'warning' | 'info';
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry, 
  variant = 'error' 
}) => {
  const variantClasses = {
    error: {
      container: 'bg-red-500/10 border-red-500/20',
      icon: 'text-red-500',
      text: 'text-red-200',
      button: 'text-red-300 hover:text-red-200'
    },
    warning: {
      container: 'bg-yellow-500/10 border-yellow-500/20',
      icon: 'text-yellow-500',
      text: 'text-yellow-200',
      button: 'text-yellow-300 hover:text-yellow-200'
    },
    info: {
      container: 'bg-blue-500/10 border-blue-500/20',
      icon: 'text-blue-500',
      text: 'text-blue-200',
      button: 'text-blue-300 hover:text-blue-200'
    }
  };

  const classes = variantClasses[variant];

  return (
    <div className={`glass rounded-2xl p-6 flex items-start space-x-4 animate-fade-in-up ${classes.container}`}>
      <div className="flex-shrink-0">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${classes.container}`}>
          <AlertCircle className={`w-5 h-5 ${classes.icon}`} />
        </div>
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${classes.text}`}>{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className={`mt-3 flex items-center space-x-2 text-sm font-medium ${classes.button} transition-colors duration-200 hover:scale-105`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try again</span>
          </button>
        )}
      </div>
    </div>
  );
};