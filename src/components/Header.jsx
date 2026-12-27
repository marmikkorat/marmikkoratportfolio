import { profile } from "../data/portfolioData";

const links = [
  ["Career", "career"],
  ["Dashboards", "dashboards"],
  ["Credentials", "credentials"],
  ["Contact", "contact"]
];

function Header() {
  return (
    <header className="header wrap">
      <a className="header-name" href="#top">{profile.name}</a>

      <nav aria-label="Sections">
        {links.map(([name, id]) => (
          <a href={`#${id}`} key={id}>{name}</a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
