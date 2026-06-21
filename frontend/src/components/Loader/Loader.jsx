import styles from './Loader.module.css';

function Loader({ label = 'Loading…', compact = false }) {
  return (
    <div
      className={`${styles.wrapper} ${compact ? styles.compact : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default Loader;
