import { type ComponentPropsWithRef, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type SectionProps = ComponentPropsWithRef<'section'> & {
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  bg?: 'primary' | 'secondary' | 'elevated';
};

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, padding = 'lg', bg = 'primary', children, ...props }, ref) => {
    const paddings = {
      sm: 'py-12',
      md: 'py-16',
      lg: 'py-20',
      xl: 'py-28',
    };

    const backgrounds = {
      primary: 'bg-bg-primary',
      secondary: 'bg-bg-secondary',
      elevated: 'bg-bg-elevated',
    };

    return (
      <section
        ref={ref}
        className={cn(paddings[padding], backgrounds[bg], className)}
        {...props}
      >
        {children}
      </section>
    );
  },
);

Section.displayName = 'Section';

export { Section };
