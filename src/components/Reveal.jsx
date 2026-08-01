import { useInView } from '../hooks/useInView';

/**
 * Fades + slides its children in once they enter the viewport.
 * Pairs with the .reveal / .reveal--in classes in index.css,
 * which already no-op under prefers-reduced-motion.
 */
function Reveal({ as = 'div', className = '', delay = 0, style, children, ...rest }) {
  const [ref, inView] = useInView();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? ' reveal--in' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
