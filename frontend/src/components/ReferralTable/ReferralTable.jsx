import { useNavigate } from 'react-router-dom';
import Pagination from '../Pagination/Pagination';
import Loader from '../Loader/Loader';
import ErrorView from '../ErrorView/ErrorView';
import { formatDate, formatProfit } from '../../utils/formatters';
import styles from './ReferralTable.module.css';

const EMPTY_MESSAGE = 'No matching entries';

function ReferralTable({
  referrals = [],
  search = '',
  sort = 'desc',
  onSearchChange,
  onSortChange,
  currentPage = 1,
  onPageChange,
  pageSize = 10,
  loading = false,
  error = '',
  statusCode = null,
}) {
  const navigate = useNavigate();
  const safeReferrals = Array.isArray(referrals) ? referrals : [];
  const total = safeReferrals.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageRows = safeReferrals.slice(startIndex, startIndex + pageSize);

  return (
    <section className={`card ${styles.section}`}>
      <div className={styles.header}>
        <h2 className="section-title">All referrals</h2>
        <div className={styles.controls}>
          <div className="form-field">
            <label htmlFor="referral-search" className={styles.visuallyHidden}>
              Search referrals
            </label>
            <input
              id="referral-search"
              type="search"
              placeholder="Name or service…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search referrals"
            />
          </div>
          <div className="form-field">
            <label htmlFor="referral-sort">Sort by date</label>
            <select
              id="referral-sort"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
        </div>
      </div>

      {error && <ErrorView message={error} statusCode={statusCode} />}

      <div className={styles.tableWrapper}>
        {loading ? (
          <Loader label="Loading referrals…" compact />
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Service</th>
                <th scope="col">Date</th>
                <th scope="col">Profit</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td className={styles.empty}>{EMPTY_MESSAGE}</td>
                  <td className={styles.empty}>{EMPTY_MESSAGE}</td>
                  <td className={styles.empty}>{EMPTY_MESSAGE}</td>
                  <td className={styles.empty}>{EMPTY_MESSAGE}</td>
                </tr>
              ) : (
                pageRows.map((row, index) => (
                  <tr
                    key={row?.id ?? index}
                    className={styles.row}
                    onClick={() => row?.id != null && navigate(`/referral/${row.id}`)}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && row?.id != null) {
                        e.preventDefault();
                        navigate(`/referral/${row.id}`);
                      }
                    }}
                    tabIndex={row?.id != null ? 0 : -1}
                    role={row?.id != null ? 'link' : undefined}
                    aria-label={
                      row?.name ? `View details for ${row.name}` : undefined
                    }
                  >
                    <td>{row?.name ?? '—'}</td>
                    <td>{row?.serviceName ?? row?.service ?? '—'}</td>
                    <td>{formatDate(row?.date)}</td>
                    <td>{formatProfit(row?.profit)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {!loading && total > 0 && (
        <Pagination
          currentPage={safePage}
          totalItems={total}
          pageSize={pageSize}
          onPageChange={onPageChange}
        />
      )}
    </section>
  );
}

export default ReferralTable;
