import ThemeToggle from "../Theme/ThemeToggle";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className={styles.appHeader}>
      <h1>
        {" "}
        <Link to="/">🎙️ PodSURGE</Link>
      </h1>
      <nav className="nav">
        
        <Link to="/favorites" className={styles.navLink} aria-label="Favorites">
        Favorites
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
