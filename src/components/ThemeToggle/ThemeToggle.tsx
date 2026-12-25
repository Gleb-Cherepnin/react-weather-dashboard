import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  return (
    <button
      className={styles.toggle}
      type="button"
      role="switch"
      aria-checked="false"
      aria-label="Dark theme"
    >
      <span className={styles.label}>Dark theme</span>
      <span className={styles.track}>
        <span className={styles.thumb} />
      </span>
    </button>
  );
}
