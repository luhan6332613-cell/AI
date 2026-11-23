import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-inverse-surface text-inverse-on-surface hover:bg-on-surface hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] shadow-sm',
    secondary: 'bg-primary-container text-on-primary-container hover:bg-secondary-container hover:text-on-secondary-container border border-outline-variant/30',
    tertiary: 'bg-secondary-container text-on-secondary-container hover:bg-primary-container hover:text-on-primary-container',
    ghost: 'bg-transparent text-on-surface hover:bg-surface-container-high border border-outline-variant/40',
    dark: 'bg-[#33333B] text-white hover:bg-[#4A4A54] hover:scale-[1.02] active:scale-[0.98] shadow-sm',
  };

  const sizes = {
    sm: 'px-space-sm py-1 text-label-sm gap-1',
    md: 'px-space-md py-space-xs text-label-md gap-2',
    lg: 'px-space-lg py-3 text-body-md gap-2.5',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  );
}
