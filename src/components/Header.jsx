import { profile } from "../data/portfolioData";

const links = [
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Stack", "stack"],
  ["Contact", "contact"]
];

function Header() {
  return (
    <header className="header">
      <div className="header-row wrap">
        <a className="header-name" href="#top">{profile.name}</a>

        <nav aria-label="Sections">
          {links.map(([name, id]) => (
            <a href={`#${id}`} key={id}>{name}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
