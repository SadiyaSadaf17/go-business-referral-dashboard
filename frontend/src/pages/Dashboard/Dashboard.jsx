import { useEffect, useRef, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import OverviewCard from '../../components/OverviewCard/OverviewCard';
import ServiceSummary from '../../components/ServiceSummary/ServiceSummary';
import ShareReferral from '../../components/ShareReferral/ShareReferral';
import ReferralTable from '../../components/ReferralTable/ReferralTable';
import Loader from '../../components/Loader/Loader';
import ErrorView from '../../components/ErrorView/ErrorView';
import { fetchReferrals } from '../../utils/api';

const PAGE_SIZE = 10;

function Dashboard() {
  const [metrics, setMetrics] = useState([]);
  const [serviceSummary, setServiceSummary] = useState({});
  const [referral, setReferral] = useState({});
  const [referrals, setReferrals] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);
  const [pageError, setPageError] = useState('');
  const [pageStatusCode, setPageStatusCode] = useState(null);
  const [tableError, setTableError] = useState('');
  const [tableStatusCode, setTableStatusCode] = useState(null);
  const hasInitialized = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function loadReferrals() {
      const isInitial = !hasInitialized.current;

      if (isInitial) {
        setInitialLoading(true);
        setPageError('');
        setPageStatusCode(null);
      } else {
        setTableLoading(true);
        setTableError('');
        setTableStatusCode(null);
      }

      try {
        const result = await fetchReferrals({ search, sort });
        if (cancelled) return;

        if (isInitial) {
          setMetrics(result.metrics);
          setServiceSummary(result.serviceSummary);
          setReferral(result.referral);
          hasInitialized.current = true;
        }

        setReferrals(result.referrals ?? []);
      } catch (err) {
        if (cancelled) return;

        if (isInitial) {
          setPageError(err.message || 'Failed to load referrals');
          setPageStatusCode(err.statusCode ?? null);
        } else {
          setTableError(err.message || 'Failed to load referrals');
          setTableStatusCode(err.statusCode ?? null);
        }
      } finally {
        if (!cancelled) {
          if (isInitial) {
            setInitialLoading(false);
          } else {
            setTableLoading(false);
          }
        }
      }
    }

    loadReferrals();

    return () => {
      cancelled = true;
    };
  }, [search, sort]);

  function handleSearchChange(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleSortChange(value) {
    setSort(value);
    setCurrentPage(1);
  }

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-main">
        <header className="page-header">
          <h1>Referral Dashboard</h1>
          <p>Track your referrals, earnings, and partner activity in one place.</p>
        </header>

        {initialLoading && <Loader label="Loading dashboard…" />}
        {!initialLoading && pageError && (
          <ErrorView message={pageError} statusCode={pageStatusCode} />
        )}

        {!initialLoading && !pageError && (
          <div className="dashboard-grid">
            <div className="dashboard-top">
              <OverviewCard metrics={metrics} />
              <ServiceSummary serviceSummary={serviceSummary} />
            </div>
            <ShareReferral referral={referral} />
            <ReferralTable
              referrals={referrals}
              search={search}
              sort={sort}
              onSearchChange={handleSearchChange}
              onSortChange={handleSortChange}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              pageSize={PAGE_SIZE}
              loading={tableLoading}
              error={tableError}
              statusCode={tableStatusCode}
            />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;
