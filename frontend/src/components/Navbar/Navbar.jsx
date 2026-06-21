import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import styles from './Navbar.module.css';

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    Cookies.remove('jwt_token');
    navigate('/login');
  }

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary">
        <Link
          to="/"
          className={styles.brand}
          aria-label="Go to dashboard home"
        >
          Go Business
        </Link>
        <div className={styles.actions}>
          <Link to="/" className={styles.link}>
            Try for free
          </Link>
          <button
            type="button"
            className={`btn btn-ghost ${styles.logout}`}
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
