import { createContext, useContext, useState } from 'react';

type ThemeType = {
  dark: boolean;
  toggle: () => void;
  bg: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
};

const ThemeContext = createContext<ThemeType>({
  dark: false,
  toggle: () => {},
  bg: '#f5f5f5',
  card: '#fff',
  text: '#333',
  subtext: '#666',
  border: '#ddd',
});

export function ThemeProvider({ children }: { children: any }) {
  const [dark, setDark] = useState(false);

  const toggle = () => setDark(prev => !prev);

  const theme: ThemeType = {
    dark,
    toggle,
    bg: dark ? '#121212' : '#f5f5f5',
    card: dark ? '#1e1e1e' : '#fff',
    text: dark ? '#fff' : '#333',
    subtext: dark ? '#aaa' : '#666',
    border: dark ? '#333' : '#ddd',
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}