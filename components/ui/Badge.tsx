import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'verified' | 'pending' | 'restricted' | 'neutral' | 'accent';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
  ...props
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-semibold',
  }[size];

  const variantStyles = {
    verified: 'bg-success-container text-on-success-container border border-success/30',
    pending: 'bg-warning-container text-on-warning-container border border-warning/30',
    restricted: 'bg-error-container text-on-error-container border border-error/30',
    neutral: 'bg-surface-container text-secondary border border-outline',
    accent: 'bg-accent-subtle text-on-accent-subtle border border-accent/40',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full uppercase tracking-wider ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {variant === 'verified' && (
        <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
      )}
      {variant === 'pending' && (
        <span className="w-1.5 h-1.5 rounded-full bg-warning"></span>
      )}
      {variant === 'restricted' && (
        <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
      )}
      {children}
    </span>
  );
};

export default Badge;
