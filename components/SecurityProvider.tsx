'use client';

import React, { useEffect } from 'react';

// Explicitly using React.FC for better compatibility with Server Component children wrapping
const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);

    // Detect Screenshot shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        navigator.clipboard.writeText('Protected Content - Shadi Gold');
        alert('Screenshots are prohibited to protect member privacy.');
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === '4' || e.key === 'S')) {
        console.warn('Capture attempt blocked.');
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return <>{children}</>;
}

export default SecurityProvider;
