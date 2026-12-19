
import type { ComponentType, FC } from 'react';
import type { ThemeType } from '../types';

interface WithThemeProps {
  theme: ThemeType;
}

export function withTheme<P extends WithThemeProps>(
  WrappedComponent: ComponentType<P>
): ComponentType<P> {
  const ComponentWithTheme: FC<P> = (props) => {
    return <WrappedComponent {...props} />;
  };

  ComponentWithTheme.displayName =
    `withTheme(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithTheme;
}
