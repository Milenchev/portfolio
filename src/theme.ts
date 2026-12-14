import { useEffect, useState } from 'react';

export type Theme = {
  brand: 'cobalt' | 'plum' | 'pine';
  mode: 'light' | 'dark';
  corners: 'sharp' | 'soft' | 'round';
  density: 'compact' | 'comfortable';
};

const initial = (): Theme => ({
  brand: 'cobalt',
  mode: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  corners: 'soft',
  density: 'comfortable',
});

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initial);

  useEffect(() => {
    Object.assign(document.documentElement.dataset, theme);
  }, [theme]);

  const set = <K extends keyof Theme>(key: K, value: Theme[K]) =>
    setTheme((current) => ({ ...current, [key]: value }));

  return { theme, set };
}
