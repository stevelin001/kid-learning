import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold py-3 px-6 rounded-2xl transition-all active:translate-y-1 transform border-b-4 focus:outline-none select-none";
  
  const variants = {
    primary: "bg-green-500 hover:bg-green-400 text-white border-green-700",
    secondary: "bg-white hover:bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300",
    danger: "bg-red-500 hover:bg-red-400 text-white border-red-700",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-500 border-transparent active:border-transparent active:translate-y-0",
    outline: "bg-transparent border-2 border-gray-300 text-gray-400 hover:border-gray-400 hover:text-gray-500 border-b-4 active:translate-y-0"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  );
};
