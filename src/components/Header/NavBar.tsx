import type { ReactNode } from "react";

interface NavBarProps {
  children: ReactNode;
  className?: string;
}

export const NavBar = ({ children, className }: NavBarProps) => {
  return (
    <nav className={`nav ${className}`}>
      <ul className="nav-list">{children}</ul>
    </nav>
  );
};
