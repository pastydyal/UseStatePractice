
import { useState } from 'react';

function ThemeSwitcher() {
  const [theme, setTheme] = useState('light');

  const isDark = theme === 'dark';

  return (
    <div
      className="task"
      style={{
        backgroundColor: isDark ? '#252525' : '#ffffff',
        color: isDark ? '#ffffff' : '#333333'
      }}
    >
      <h2>4. Переключатель темы</h2>

      <p>Текущая тема: {isDark ? 'Тёмная' : 'Светлая'}</p>

      <button onClick={() => setTheme(isDark ? 'light' : 'dark')}>
        Включить {isDark ? 'светлую' : 'тёмную'} тему
      </button>
    </div>
  );
}

export default ThemeSwitcher;
