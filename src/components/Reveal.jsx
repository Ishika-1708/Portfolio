import { useInView } from "../hooks/useInView";

/**
 * Fades and lifts its children into place the first time they scroll into view.
 * `delay` (ms) staggers siblings. Under prefers-reduced-motion the content simply appears.
 */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-inview={inView}
      {...rest}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}
