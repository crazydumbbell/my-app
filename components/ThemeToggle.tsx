'use client';

import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  // 마운트 전에는 빈 버튼 렌더링 (hydration 불일치 방지)
  if (!mounted) {
    return (
      <button
        className="fixed top-8 right-8 text-3xl opacity-0 pointer-events-none z-50"
        aria-label="Toggle theme"
      >
        🌙
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-8 right-8 text-3xl hover:scale-110 transition-transform duration-300 z-50"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}

