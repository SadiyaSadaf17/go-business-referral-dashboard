import styles from './ServiceSummary.module.css';

const FIELDS = [
  { key: 'service', label: 'Service' },
  { key: 'yourReferrals', label: 'Your Referrals' },
  { key: 'activeReferrals', label: 'Active Referrals' },
  { key: 'totalRefEarnings', label: 'Total Ref. Earnings' },
];

function ServiceSummary({ serviceSummary = {} }) {
  const summary =
    serviceSummary && typeof serviceSummary === 'object' ? serviceSummary : {};

  return (
    <section
      className={`card ${styles.section}`}
      role="region"
      aria-label="Service summary"
    >
      <h2 className="section-title">Service summary</h2>
      <dl className={styles.list}>
        {FIELDS.map(({ key, label }) => (
          <div key={key} className={styles.row}>
            <dt>{label}</dt>
            <dd>{summary[key] ?? '—'}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default ServiceSummary;
