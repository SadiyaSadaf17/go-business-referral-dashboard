import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer} aria-label="Footer">
      <div className={styles.inner}>
        <div className={styles.brand}>Go Business</div>
        <nav className={styles.links}>
          <a href="#about">About</a>
          <a href="#privacy">Privacy</a>
        </nav>
        <p className={styles.copyright}>© 2024 Go Business</p>
      </div>
    </footer>
  );
}

export default Footer;
