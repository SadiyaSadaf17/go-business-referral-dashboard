import Cookies from 'js-cookie';

const AUTH_BASE = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth';
const REFERRALS_BASE = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals';

export const LOGIN_URL = `${AUTH_BASE}/signin`;

export class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}

function getAuthHeaders() {
  const token = Cookies.get('jwt_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse(response) {
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = body.message || body.error || 'Request failed';
    throw new ApiError(message, response.status);
  }

  return body;
}

export function normalizeReferralData(response) {
  if (!response || typeof response !== 'object') {
    return {
      metrics: [],
      serviceSummary: {},
      referral: {},
      referrals: [],
    };
  }

  const source =
    response.data && typeof response.data === 'object' && !Array.isArray(response.data)
      ? response.data
      : response;

  return {
    metrics: Array.isArray(source.metrics) ? source.metrics : [],
    serviceSummary:
      source.serviceSummary && typeof source.serviceSummary === 'object'
        ? source.serviceSummary
        : {},
    referral: source.referral && typeof source.referral === 'object' ? source.referral : {},
    referrals: Array.isArray(source.referrals) ? source.referrals : [],
  };
}

function isReferralRecord(obj) {
  if (!obj || typeof obj !== 'object') return false;

  return (
    obj.id != null &&
    obj.name != null &&
    (obj.serviceName != null || obj.service != null) &&
    obj.date != null &&
    obj.profit != null
  );
}

export function parseReferralDetail(response, id) {
  if (!response || typeof response !== 'object') return null;

  const inner =
    response.data && typeof response.data === 'object' && !Array.isArray(response.data)
      ? response.data
      : response;

  if (isReferralRecord(inner)) {
    return inner;
  }

  const referralsList = Array.isArray(inner.referrals)
    ? inner.referrals
    : Array.isArray(response.referrals)
      ? response.referrals
      : [];

  if (referralsList.length > 0) {
    if (id != null && id !== '') {
      const match = referralsList.find((item) => String(item?.id) === String(id));
      if (isReferralRecord(match)) return match;
    }

    const first = referralsList[0];
    if (isReferralRecord(first)) return first;
  }

  return null;
}

export async function signIn(email, password) {
  const response = await fetch(`${AUTH_BASE}/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  return handleResponse(response);
}

export async function fetchReferrals({ search = '', sort = 'desc' } = {}) {
  const params = new URLSearchParams();

  if (search) {
    params.set('search', search);
  }

  if (sort) {
    params.set('sort', sort);
  }

  const query = params.toString();
  const url = query ? `${REFERRALS_BASE}?${query}` : REFERRALS_BASE;

  const response = await fetch(url, {
    headers: getAuthHeaders(),
  });

  const body = await handleResponse(response);
  return normalizeReferralData(body);
}

export async function fetchReferralById(id) {
  const response = await fetch(`${REFERRALS_BASE}?id=${encodeURIComponent(id)}`, {
    headers: getAuthHeaders(),
  });

  const body = await handleResponse(response);
  return body;
}
