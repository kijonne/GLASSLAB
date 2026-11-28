import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: 'xl' | '2xl' | '3xl' | '4xl';
  align?: 'left' | 'center' | 'right';
}

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as: Component = 'h2', size = '2xl', align = 'left', ...props }, ref) => {
    const sizes = {
      xl: 'text-3xl font-bold tracking-tight lg:text-4xl',
      '2xl': 'text-4xl font-bold tracking-tight lg:text-5xl',
      '3xl': 'text-5xl font-bold tracking-tight lg:text-6xl',
      '4xl': 'text-6xl font-bold tracking-tight lg:text-7xl',
    };

    const aligns = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    };

    return (
      <Component
        ref={ref}
        className={cn(sizes[size], aligns[align], className)}
        {...props}
      />
    );
  },
);

Heading.displayName = 'Heading';

export { Heading };
