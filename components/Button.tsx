import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  
  const baseStyles = "px-6 py-2 transition-all duration-300 transform active:scale-95 font-display tracking-wider uppercase border-2 relative overflow-hidden group";
  
  const variants = {
    primary: "border-parchment-400 text-parchment-200 hover:bg-parchment-400 hover:text-dark-bg hover:shadow-[0_0_15px_rgba(209,196,160,0.5)]",
    secondary: "border-gray-600 text-gray-400 hover:border-gray-400 hover:text-gray-200",
    danger: "border-red-900 text-red-500 hover:bg-red-900 hover:text-white hover:shadow-[0_0_15px_rgba(116,0,1,0.5)]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
      disabled={isLoading}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </span>
      {/* Magic sheen effect */}
      <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
    </button>
  );
};