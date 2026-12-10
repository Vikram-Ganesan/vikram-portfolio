import type { ReactNode } from 'react';

const appearanceClasses = {
  subtle: 'bg-surface/50',
  solid: 'bg-surface-secondary',
} as const;

interface TechnologyTagProps {
  readonly children: ReactNode;
  readonly appearance?: keyof typeof appearanceClasses;
}

export function TechnologyTag({ children, appearance = 'subtle' }: TechnologyTagProps) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border border-line ${appearanceClasses[appearance]} px-2.5 py-1 text-xs text-muted`}
    >
      {children}
    </span>
  );
}
