
import { useState } from 'react';
import type { ThemeType } from './types';

import ThemedCard from './components/ThemedCard';
import ThemedButton from './components/ThemedButton';

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <main className={`app app--${theme}`}>
      <div className="container">
        <h1>Theme Provider</h1>

        <ThemedCard theme={theme} />

        <ThemedButton
          theme={theme}
          onClick={toggleTheme}
        >
          Переключить тему
        </ThemedButton>
      </div>
    </main>
  );
}

export default App;
