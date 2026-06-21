import styles from './ErrorView.module.css';

function ErrorView({ message, statusCode }) {
  if (!message) return null;

  const display =
    statusCode != null ? `${message} (${statusCode})` : message;

  return (
    <div className={styles.error} role="alert">
      {display}
    </div>
  );
}

export default ErrorView;
