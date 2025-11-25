import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-200">
      {children}
      <div className="text-center py-2 text-xs text-gray-400 bg-gray-50">
        Made with ❤️ by 林栋爸爸创作
      </div>
    </div>
  );
};
