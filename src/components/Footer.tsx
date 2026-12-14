import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 py-8 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-xs font-mono text-gray-400">
          © {new Date().getFullYear()} Chirayu Patel
        </span>
        <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
          <a href="https://github.com/chirayupatel9" target="_blank" rel="noopener noreferrer" className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/chirayupatel9" target="_blank" rel="noopener noreferrer" className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">LinkedIn</a>
          <a href="mailto:hello@chirayupatel.dev" className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors">Email</a>
        </div>
        <span className="text-xs font-mono text-gray-300 dark:text-gray-600">chirayupatel.dev</span>
      </div>
    </footer>
  );
};