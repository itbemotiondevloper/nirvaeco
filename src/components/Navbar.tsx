import { NAV_LINKS } from "@/data/site";

export function Navbar() {
  return (
    <>
      <div id="bar" />
      <nav id="nav">
        <div className="wrap">
          <a href="#home">
            <img src="/images/nirvaeco-transparent.png" alt="NIRVAECO" />
          </a>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn" href="#footer">
            Enquire <span>→</span>
          </a>
        </div>
      </nav>
    </>
  );
}
