import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.name}>Mini-shop</p>
          <p className={styles.text}>A study project. Nothing here is really for sale.</p>
        </div>
        <ul className={styles.links}>
          <li>
            <a href="https://github.com/Gleb-Cherepnin">Gleb Cherepnin on GitHub</a>
          </li>
          <li>
            <a href="https://rs.school/">RS School React course</a>
          </li>
          <li>
            <a href="https://fakestoreapi.com/">Product data from Fake Store API</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
