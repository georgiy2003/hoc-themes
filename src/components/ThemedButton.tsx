
import type { ButtonHTMLAttributes } from 'react';
import type { ThemeType } from '../types';
import { withTheme } from '../hoc/withTheme';

interface ThemedButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  theme: ThemeType;
}

function ThemedButton({
  theme,
  children,
  ...props
}: ThemedButtonProps) {
  return (
    <button
      className={`theme-button theme-button--${theme}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default withTheme(ThemedButton);
