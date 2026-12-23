import { Link } from "@tanstack/react-router";
import styles from "./Menu.module.css";
export default function Menu() {
  return (
    <nav className={styles.siteLinks}>
      <Link to="/">Home</Link>
      <Link to="/events">Events</Link>
      <Link to="/about">About</Link>
      <Link to="/resources">Resources</Link>
      <Link to="/store">Store</Link>
      <Link to="/friends">Friends</Link>
    </nav>
  );
}
