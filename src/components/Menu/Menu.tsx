import { Link } from "@tanstack/react-router";

import styles from "./Menu.module.css";

export default function Menu() {
  return (
    <nav className={styles.siteLinks}>
      <Link className={styles.link} to="/">Home</Link>
      <Link className={styles.link} to="/events">Events</Link>
      <Link className={styles.link} to="/about">About</Link>
      <Link className={styles.link} to="/resources">Resources</Link>
      <Link className={styles.link} to="/store">Store</Link>
      <Link className={styles.link} to="/friends">Friends</Link>
    </nav>
  );
}
