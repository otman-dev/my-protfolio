'use client';

import { useState, useEffect } from 'react';

export default function NavigationDots() {
  const [activeSection, setActiveSection] = useState('');

  const sections = [
    { id: 'header', label: 'Home', emoji: '🏠' },
    { id: 'summary', label: 'Summary', emoji: '📝' },
    { id: 'build', label: 'Build', emoji: '🛠️' },
    { id: 'experience', label: 'Experience', emoji: '💼' },
    { id: 'skills', label: 'Skills', emoji: '🎯' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const pageYOffset = window.scrollY;
      let newActiveSection = '';

      sections.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (pageYOffset >= offsetTop - 100 && pageYOffset < offsetTop + height - 100) {
            newActiveSection = id;
          }
        }
      });

      setActiveSection(newActiveSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop;
      window.scrollTo({
        top: offsetTop - 50,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
      <div className="flex flex-col gap-3">
        {sections.map(({ id, label, emoji }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`group flex items-center gap-2 py-2 px-3 rounded-full transition-all duration-300 ${
              activeSection === id 
                ? 'bg-blue-100 dark:bg-blue-900/30' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-800/50'
            }`}
          >
            <span className="text-sm font-medium opacity-0 group-hover:opacity-100 absolute right-full mr-2 px-2 py-1 bg-white dark:bg-gray-800 rounded-md whitespace-nowrap transition-opacity">
              {label}
            </span>
            <span className={`text-xl ${
              activeSection === id 
                ? 'text-blue-600 dark:text-blue-400' 
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {emoji}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}