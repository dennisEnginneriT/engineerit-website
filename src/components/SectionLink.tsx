import type { MouseEventHandler, ReactNode } from "react";
import { Link } from "react-router-dom";
import type { SectionId } from "../content";

/**
 * Link to a section of the home page from anywhere. React Router performs the
 * navigation and <ScrollRestoration> scrolls to the matching anchor.
 */
export function SectionLink({
  to,
  className,
  children,
  onClick,
  ...rest
}: {
  to: SectionId;
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  [key: `data-${string}`]: string | undefined;
  "aria-current"?: "true" | undefined;
  "aria-label"?: string;
}) {
  return (
    <Link to={{ pathname: "/", hash: `#${to}` }} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
