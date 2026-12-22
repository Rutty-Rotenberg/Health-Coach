import { Link, type LinkProps } from 'react-router'
import { buttonStyles, type ButtonVariant } from './buttonStyles'

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
}

/** A link that looks like a button. Use it for navigation; use Button for actions. */
export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonStyles(variant, className)} {...props} />
}
