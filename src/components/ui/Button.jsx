import { Link } from 'react-router'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap'

const variants = {
  primary:
    'bg-white text-ink-950 hover:bg-electric-300 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-8px_rgba(91,140,255,0.6)]',
  secondary: 'border border-white/12 bg-white/[0.03] text-fg hover:border-white/25 hover:bg-white/[0.07]',
  ghost: 'text-fg-muted hover:text-fg',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-12 px-6 text-[0.95rem]',
}

export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
        {children}
      </a>
    )
  }
  return <button className={cls} {...props}>{children}</button>
}
