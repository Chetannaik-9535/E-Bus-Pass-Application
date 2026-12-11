import React, { createContext, useContext, useEffect, useState } from 'react';

// Create a React Context so any component in the app can read or toggle Dark/Light Mode
const ThemeContext = createContext();

/**
 * ThemeProvider wraps the entire application and manages Dark Mode / Light Mode.
 * The user's preference is saved in localStorage so it persists across browser reloads.
 */
export function ThemeProvider({ children }) {
  // useState initializes theme from localStorage (defaults to 'light')
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('ebus_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
    return 'light';
  });

  // useEffect runs whenever 'theme' changes: updates <html data-theme="..."> and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ebus_theme', theme);
  }, [theme]);

  // Handler called when user clicks the Dark/Light toggle button in the Navbar
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for cleaner imports inside components
export function useTheme() {
  return useContext(ThemeContext);
}
