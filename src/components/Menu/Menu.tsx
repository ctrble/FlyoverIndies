import { Link, type LinkProps } from "@tanstack/react-router";

export default function Menu() {
  return (
    <nav>
      <Link to="/" activeProps={{ "data-active": true }}>
        Home
      </Link>
      <Link to="/events" activeProps={{ className: `font-bold` }}>
        Events
      </Link>
    </nav>
  );
}
