import { useState } from 'react';
import styles from './ShareReferral.module.css';

function ShareReferral({ referral = {} }) {
  const [linkCopied, setLinkCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const safeReferral = referral && typeof referral === 'object' ? referral : {};
  const link = safeReferral.link ?? '';
  const code = safeReferral.code ?? '';

  async function copyToClipboard(text, setCopied) {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      className={`card ${styles.section}`}
      role="region"
      aria-label="Share referral"
    >
      <h2 className="section-title">Refer friends and earn more</h2>
      <div className={styles.fields}>
        <div className={`form-field ${styles.field}`}>
          <label htmlFor="referral-link">Your Referral Link</label>
          <div className={styles.inputRow}>
            <input
              id="referral-link"
              type="text"
              value={link}
              readOnly
              aria-readonly="true"
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => copyToClipboard(link, setLinkCopied)}
              disabled={!link}
            >
              {linkCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
        <div className={`form-field ${styles.field}`}>
          <label htmlFor="referral-code">Your Referral Code</label>
          <div className={styles.inputRow}>
            <input
              id="referral-code"
              type="text"
              value={code}
              readOnly
              aria-readonly="true"
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => copyToClipboard(code, setCodeCopied)}
              disabled={!code}
            >
              {codeCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShareReferral;
