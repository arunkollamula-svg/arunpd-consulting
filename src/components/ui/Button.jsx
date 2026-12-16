import { Link } from 'react-router'
import { Button as UIButton } from '@/components/shadcn/button'

// Site-level button API on top of shadcn/ui's Button.
// `to` renders a router Link, `href` an anchor (external links open in a new tab); otherwise a <button>.
const variantMap = { primary: 'default', secondary: 'secondary', ghost: 'ghost' }
const sizeMap = { sm: 'sm', md: 'default', lg: 'lg' }

export default function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
  const ui = { variant: variantMap[variant] ?? variant, size: sizeMap[size] ?? size, className }
  if (to) {
    return (
      <UIButton asChild {...ui}>
        <Link to={to} {...props}>{children}</Link>
      </UIButton>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <UIButton asChild {...ui}>
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>{children}</a>
      </UIButton>
    )
  }
  return <UIButton {...ui} {...props}>{children}</UIButton>
}
