import { calendar } from './data/links';
import { pages } from './data/site';

// Public Umami website identifier. Never put an API key here.
const websiteId = 'd6862eab-b24a-4de4-892f-cb69455fdd7a';
const host = 'www.doyoueven.ai';
const routes = new Set(pages.map(page => page.path));
type EventName = 'roi-download' | 'book-call-click' | 'project-enquiry' | 'speaking-enquiry' |
  'second-brain-personal' | 'second-brain-company';

type Payload = { url: string; referrer?: string };
declare global {
  interface Window {
    umami?: { track(name: EventName): Promise<unknown> };
    cleanVisit?: (type: string, payload: Payload) => Payload | null;
  }
}

export function cleanVisit(type: string, payload: Payload) {
  if (type !== 'event') return null;
  const base = 'https://' + host;
  const url = new URL(payload.url, base);
  if (url.origin !== base || !routes.has(url.pathname)) return null;
  const campaign = new URLSearchParams();
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = url.searchParams.get(key);
    if (value && /^[\w .~-]{1,100}$/.test(value)) campaign.set(key, value);
  }
  const ref = payload.referrer ? new URL(payload.referrer, base) : null;
  return {
    ...payload,
    url: url.pathname + (campaign.size ? '?' + campaign.toString() : ''),
    referrer: ref?.origin === base ? (routes.has(ref.pathname) ? ref.pathname : '') :
      ref && /^https?:$/.test(ref.protocol) ? ref.origin : '',
  };
}

export function track(name: EventName) {
  try {
    void window.umami?.track(name)?.catch(() => {});
  } catch {
    // Analytics failures must never affect sending an enquiry or following a link.
  }
}

export function startAnalytics() {
  if (!websiteId || location.hostname !== host || navigator.doNotTrack === '1' ||
      ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return;
  window.cleanVisit = cleanVisit;
  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.defer = true;
  script.referrerPolicy = 'no-referrer';
  Object.assign(script.dataset, {
    websiteId, domains: host, excludeHash: 'true', beforeSend: 'cleanVisit', doNotTrack: 'true',
  });
  document.head.appendChild(script);
  document.addEventListener('click', e => {
    const link = e.target instanceof Element ? e.target.closest('a') : null;
    if (!link) return;
    if (link.href === calendar) track('book-call-click');
    if (location.pathname !== '/second-brain') return;
    switch (link.getAttribute('href')) {
      case '#pricing':
      case '#individuals': track('second-brain-personal'); break;
      case '#companies':
      case '#company-pricing': track('second-brain-company'); break;
    }
  }, true);
}
