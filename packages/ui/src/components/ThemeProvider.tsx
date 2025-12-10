'use client';

import React, { createContext, useContext } from 'react';

interface Theme {
  primaryColor: string;
  secondaryColor: string;
  fontFamily?: string;
}

interface ThemeContextValue {
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ 
  children, 
  theme 
}: { 
  children: React.ReactNode;
  theme: Theme;
}) {
  return (
    <ThemeContext.Provider value={{ theme }}>
      <div style={{
        '--primary-color': theme.primaryColor,
        '--secondary-color': theme.secondaryColor,
        fontFamily: theme.fontFamily || 'inherit',
      } as React.CSSProperties}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
