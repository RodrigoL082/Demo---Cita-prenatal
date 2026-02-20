import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', fullWidth = true, ...props }, ref) => {
    const variants = {
      primary: 'bg-[#F4A7BB] text-white shadow-md hover:bg-[#f096ad]',
      outline: 'border-2 border-[#F4A7BB] text-[#F4A7BB] bg-white hover:bg-pink-50',
      ghost: 'text-[#F4A7BB] hover:bg-pink-50'
    };

    return (
      <button
        ref={ref}
        className={cn(
          'py-3 px-6 rounded-2xl font-bold uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50',
          fullWidth && 'w-full',
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
