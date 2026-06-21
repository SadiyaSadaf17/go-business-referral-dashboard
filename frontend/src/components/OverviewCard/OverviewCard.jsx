import styles from './OverviewCard.module.css';

function OverviewCard({ metrics = [] }) {
  const safeMetrics = Array.isArray(metrics) ? metrics : [];

  return (
    <section
      className={`card ${styles.section}`}
      role="region"
      aria-label="Overview metrics"
    >
      <h2 className="section-title">Overview</h2>
      {safeMetrics.length === 0 ? (
        <p className={styles.empty}>No metrics available.</p>
      ) : (
        <div className={styles.grid}>
          {safeMetrics.map((metric, index) => (
            <div key={metric?.label ?? index} className={styles.metric}>
              <span className={styles.label}>{metric?.label ?? '—'}</span>
              <span className={styles.value}>{metric?.value ?? '—'}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default OverviewCard;
