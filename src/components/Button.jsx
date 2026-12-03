import React from 'react';

/**
 * Reusable slanted sporty primary CTA button & glass secondary button.
 * Minimum 48px height enforced via CSS (.btn).
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  href,
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
  ...rest
}) {
  const classes = [
    'btn',
    variant === 'primary'
      ? 'btn--primary'
      : variant === 'secondary-dark'
      ? 'btn--secondary-dark'
      : 'btn--secondary',
    size === 'sm' ? 'btn--sm' : '',
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        {...rest}
      >
        <span className="btn__inner">{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      {...rest}
    >
      <span className="btn__inner">{children}</span>
    </button>
  );
}
