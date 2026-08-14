'use client';

import { cn } from '@/lib/utils/helpers';

export interface BadgeProps {
  variant?: 'default' | 'marvel' | 'dc' | 'success' | 'warning' | 'danger' | 'info' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
  dot?: boolean;
}

export function Badge({ variant = 'default', size = 'md', className, children, dot = false }: BadgeProps) {
  const variants = {
    default: 'bg-dark-700 text-dark-200 border border-dark-600',
    marvel: 'bg-marvel-600/20 text-marvel-300 border border-marvel-500/30',
    dc: 'bg-dc-600/20 text-dc-300 border border-dc-500/30',
    success: 'bg-green-600/20 text-green-300 border border-green-500/30',
    warning: 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/30',
    danger: 'bg-red-600/20 text-red-300 border border-red-500/30',
    info: 'bg-blue-600/20 text-blue-300 border border-blue-500/30',
    outline: 'bg-transparent text-dark-300 border border-dark-500',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-sm gap-1.5',
    lg: 'px-3 py-1.5 text-base gap-2',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', variant === 'marvel' && 'bg-marvel-500', variant === 'dc' && 'bg-dc-500', variant === 'success' && 'bg-green-500', variant === 'warning' && 'bg-yellow-500', variant === 'danger' && 'bg-red-500', variant === 'info' && 'bg-blue-500', 'bg-current')} />}
      {children}
    </span>
  );
}

export interface TagProps {
  variant?: 'genre' | 'year' | 'rating' | 'type';
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  removable?: boolean;
  onRemove?: () => void;
}

export function Tag({ variant = 'genre', className, children, onClick, removable, onRemove }: TagProps) {
  const variants = {
    genre: 'bg-dark-800 text-dark-200 border border-dark-600 hover:border-marvel-500/50',
    year: 'bg-marvel-600/20 text-marvel-300 border border-marvel-500/30',
    rating: 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/30',
    type: 'bg-dc-600/20 text-dc-300 border border-dc-500/30',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium rounded-xl border transition-all duration-200',
        variants[variant],
        onClick && 'cursor-pointer hover:shadow-md',
        removable && 'pr-2',
        className
      )}
    >
      {children}
      {removable && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onRemove?.(); }}
          className="ml-1 p-0.5 rounded hover:bg-white/10 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </button>
  );
}