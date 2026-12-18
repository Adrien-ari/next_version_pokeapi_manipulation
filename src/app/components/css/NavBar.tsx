"use client";
import Link from "next/link";
import styles from "@/components/css/navbar.module.css"
const NavBar = () => {
    return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/pokemons" className={styles.navLink}>
            Pokemons
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;