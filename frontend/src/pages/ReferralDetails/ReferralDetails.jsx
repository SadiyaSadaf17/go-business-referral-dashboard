import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import Loader from '../../components/Loader/Loader';
import ErrorView from '../../components/ErrorView/ErrorView';
import { fetchReferralById, parseReferralDetail } from '../../utils/api';
import { formatDate, formatProfit } from '../../utils/formatters';
import styles from './ReferralDetails.module.css';

function ReferralDetails() {
  const { id } = useParams();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusCode, setStatusCode] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      setStatusCode(null);
      setNotFound(false);
      setReferral(null);

      if (!id) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      try {
        const result = await fetchReferralById(id);
        const item = parseReferralDetail(result, id);

        if (!cancelled) {
          if (!item) {
            setNotFound(true);
          } else {
            setReferral(item);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load referral details');
          setStatusCode(err.statusCode ?? null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-main">
        <Link to="/" className={styles.back}>
          Back to dashboard
        </Link>

        {loading && <Loader label="Loading referral…" />}
        {!loading && error && (
          <ErrorView message={error} statusCode={statusCode} />
        )}

        {!loading && !error && notFound && (
          <div className={styles.content}>
            <h1>Referral not found</h1>
          </div>
        )}

        {!loading && !error && referral && (
          <div className={styles.content}>
            <p className={styles.eyebrow}>Referral Details</p>
            <h1>{referral.name ?? '—'}</h1>
            <dl className={`card ${styles.details}`}>
              <div className={styles.row}>
                <dt>Referral ID</dt>
                <dd>{referral.id ?? '—'}</dd>
              </div>
              <div className={styles.row}>
                <dt>Service Name</dt>
                <dd>{referral.serviceName ?? referral.service ?? '—'}</dd>
              </div>
              <div className={styles.row}>
                <dt>Date</dt>
                <dd>{formatDate(referral.date)}</dd>
              </div>
              <div className={styles.row}>
                <dt>Profit</dt>
                <dd>{formatProfit(referral.profit)}</dd>
              </div>
            </dl>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default ReferralDetails;
