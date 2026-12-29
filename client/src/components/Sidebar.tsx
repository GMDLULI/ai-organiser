import { Nav, Brand, Link } from "./style/SidebarStyle";


type Props<T extends string> = { links: T[]; active: T; onSelect: (link: T) => void };

export default function Sidebar<T extends string>({ links, active, onSelect }: Props<T>) {
  return (
    <Nav>
      <Brand>AI Organiser</Brand>
      {links.map((link) => (
        <Link key={link} $active={link === active} aria-current={link === active ? "page" : undefined} onClick={() => onSelect(link)}>
          {link}
        </Link>
      ))}
    </Nav>
  );
}
