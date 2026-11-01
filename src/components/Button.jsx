const variants = {
  primary: 'border border-accent bg-accent text-canvas hover:brightness-110',
  secondary: 'border border-border bg-surface-raised text-foreground hover:border-accent/60 hover:bg-accent-soft',
  subtle: 'border border-transparent bg-transparent text-muted hover:bg-surface-raised hover:text-foreground',
}

const baseClasses = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold leading-none transition-[background,color,border-color,filter] duration-200 disabled:pointer-events-none disabled:opacity-50'

export function Button({ href, variant = 'primary', className = '', children, type = 'button', compact = false, ...props }) {
  const padding = compact ? 'p-0' : 'px-5 py-2.5'
  const classes = `${baseClasses} ${padding} ${variants[variant] ?? variants.primary} ${className}`
  if (href) {
    return <a className={classes} href={href} {...props}>{children}</a>
  }
  return <button className={classes} type={type} {...props}>{children}</button>
}
