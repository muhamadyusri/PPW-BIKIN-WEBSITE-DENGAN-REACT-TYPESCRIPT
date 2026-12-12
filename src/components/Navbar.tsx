import { NavLink } from "../types";

interface NavbarProps {
  brand: string;
  links: NavLink[];
}

export default function Navbar({ brand, links }: NavbarProps) {
  return (
    <header className="navbar">
      <a href="#top" className="navbar__brand">{brand}</a>
      <nav aria-label="Navigasi utama">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </nav>
    </header>
  );
}
