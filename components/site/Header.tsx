import { site } from "@/lib/site";
import { Brand } from "./Brand";

export function Header() {
  return (
    <header>
      <div className="bar">
        <Brand />
        <nav className="nav" aria-label="Main">
          {site.nav.map((item) => (
            <div className="item" key={item.href}>
              <a className="top" href={item.href}>
                {item.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="hright">
          <a className="btn sm" href="#trial" data-trial>
            Book a free trial
          </a>
        </div>
      </div>
    </header>
  );
}
