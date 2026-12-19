
import type { ThemeType } from '../types';
import { withTheme } from '../hoc/withTheme';

interface ThemedCardProps {
  theme: ThemeType;
}

function ThemedCard({ theme }: ThemedCardProps) {
  return (
    <div className={`card card--${theme}`}>
      <h2>Управление темами</h2>

      <p>
        Это пример компонента, который получает тему
        оформления через HOC.
      </p>

      <p>
        Текущая тема: <strong>{theme === 'light' ? 'Светлая' : 'Тёмная'}</strong>
      </p>
    </div>
  );
}

export default withTheme(ThemedCard);
