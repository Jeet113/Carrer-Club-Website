import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

const VARIANTS = {
  primary:
    'bg-forest text-sand-bg hover:bg-forest-dark border border-transparent shadow-sm',
  coral:
    'cta-coral-gradient text-white font-semibold border border-transparent shadow-sm',
  outlineLight:
    'bg-transparent text-sand-bg border border-sand-bg/45 hover:bg-sand-bg hover:text-forest-dark',
  outlineDark:
    'bg-transparent text-forest-dark border border-forest/35 hover:bg-forest hover:text-sand-bg hover:border-forest',
  ghost:
    'bg-transparent text-forest hover:text-coral-dark px-0 py-1 border-b border-forest/25 hover:border-coral rounded-none',
};

const SIZES = {
  sm: 'px-3.5 py-1.5 text-[10px] tracking-[0.06em] uppercase',
  md: 'px-5 py-2.5 text-[11px] tracking-[0.08em] uppercase',
  lg: 'px-6 py-3 text-[11px] sm:text-xs tracking-[0.08em] uppercase',
};

export default function Button({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  ...rest
}) {
  const isGhost = variant === 'ghost';
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 ease-out whitespace-nowrap',
    !isGhost && 'rounded-full',
    VARIANTS[variant] || VARIANTS.primary,
    !isGhost ? SIZES[size] || SIZES.md : 'text-[11px] sm:text-xs tracking-[0.06em] uppercase',
    disabled && 'opacity-50 pointer-events-none',
    className
  );

  const inner = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cn('group', classes)} {...rest}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cn('group', classes)} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.98 }}
      className={cn('group', classes)}
      {...rest}
    >
      {inner}
    </motion.button>
  );
}
