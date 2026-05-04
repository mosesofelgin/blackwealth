import { Link } from 'react-router-dom'

/**
 * CTAButton — renders either a <Link> (internal) or <a> (external) or <button>.
 * variant: 'primary' | 'secondary' | 'green'
 */
export default function CTAButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}) {
  const cls = `btn-${variant} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  )
}
