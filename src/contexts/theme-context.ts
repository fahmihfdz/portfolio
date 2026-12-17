import { createContext } from 'react';

export const ThemeContext = createContext<{
  theme: 'dark' | 'light';
  toggle: () => void;
}>({ theme: 'dark', toggle: () => {} });
