import { Link } from 'react-router';

const styles = {
  primary: 'bg-blue-deep text-white hover:bg-blue-bright',
  secondary: 'border border-line bg-panel text-text hover:border-muted hover:bg-raised',
};
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60';

export default function Button({ to, href, variant = 'primary', external = false, className = '', type = 'button', children, ...rest }) {
  const classes = `${base} ${styles[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (!href) {
    return (
      <button type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  }
  return (
    <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
