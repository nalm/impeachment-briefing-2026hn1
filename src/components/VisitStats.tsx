import { useEffect, useState, useSyncExternalStore } from 'react';

const projectId = 'impeachment-briefing-2026hn1';
const publicUrl = new URL('https://nalm.github.io/impeachment-briefing-2026hn1/');
const preference = 'nalm-analytics:' + projectId;
const cfPreference = preference + ':cloudflare';
let counted = false;

function choice(): boolean | null {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string };
  if (nav.globalPrivacyControl || nav.doNotTrack === '1' || nav.msDoNotTrack === '1' ||
      (window as Window & { doNotTrack?: string }).doNotTrack === '1') return null;
  try {
    const value = localStorage.getItem(cfPreference) ?? localStorage.getItem(preference);
    return value === null || value === 'yes';
  } catch { return null; }
}

function subscribe(notify: () => void) {
  window.addEventListener('storage', notify);
  window.addEventListener(cfPreference, notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener(cfPreference, notify);
  };
}

// Only use public sharing tags to decide eligibility. Never send or persist them.
function publicShare(url: URL) {
  if (url.username || url.password || (url.hash && url.hash !== '#_=_')) return false;
  const seen = new Set();
  for (const [name, value] of url.searchParams) {
    const key = name.toLowerCase();
    if (seen.has(key) || !value || value.length > 1024) return false;
    seen.add(key);
    if (/^utm_(source|medium|campaign|id|term|content|source_platform|creative_format|marketing_tactic)$/.test(key)) {
      if (!/^[\p{L}\p{N} ._~-]+$/u.test(value)) return false;
    } else if (/^(fbclid|igsh|igshid|mibextid|twclid|xmt|si|t)$/.test(key)) {
      if (!/^[A-Za-z0-9._~+\/-]+={0,2}$/.test(value)) return false;
    } else if (key === 's') {
      if (!/^\d{1,3}$/.test(value)) return false;
    } else if (/^(ref|from|source|share)$/.test(key)) {
      if (!/^(threads(?:\.net|\.com)?|instagram|ig|facebook|fb|x|twitter|kakao|kakaotalk|kakao_link|kakaolink|카카오톡)$/i.test(value)) return false;
    } else {
      return false;
    }
  }
  // X shares may include the s/t pair. A lone t can refer to a private token.
  return seen.has('s') === seen.has('t');
}
function count() {
  if (!choice() || window.top !== window || counted ||
      isPrerendering() || typeof fetch !== 'function') return;
  const url = new URL(location.href);
  if (url.origin !== publicUrl.origin ||
      url.pathname !== publicUrl.pathname || !publicShare(url)) return;
  counted = true;
  let visit = 1;
  try {
    if (document.referrer && new URL(document.referrer).hostname === location.hostname) visit = 0;
  } catch {}
  try {
    fetch('https://nalm-work-stats.nalm.workers.dev/collect', {
      method: 'POST', credentials: 'omit', mode: 'cors', redirect: 'error',
      referrerPolicy: 'no-referrer', keepalive: true, cache: 'no-store',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ s: projectId, v: visit })
    }).catch(() => {});
  } catch {}
}

function isPrerendering() {
  return (document as Document & { prerendering?: boolean }).prerendering === true;
}

export function VisitStats() {
  const active = useSyncExternalStore(subscribe, choice);
  const [note, setNote] = useState('');
  const published = location.origin === publicUrl.origin && location.pathname === publicUrl.pathname;
  useEffect(() => {
    if (!published || window.top !== window) return;
    if (!isPrerendering()) {
      count();
      return;
    }
    document.addEventListener('prerenderingchange', count, { once: true });
    return () => document.removeEventListener('prerenderingchange', count);
  }, [published]);

  if (!published || window.top !== window) return null;
  function toggle() {
    if (choice() === null) return;
    try {
      localStorage.setItem(cfPreference, active ? 'no' : 'yes');
      window.dispatchEvent(new Event(cfPreference));
      setNote('다음 방문부터 이 브라우저에 적용됩니다.');
    } catch { setNote('설정을 저장할 수 없습니다.'); }
  }

  return (
    <footer className="visit-stats">
      <div>
        {active === null
          ? '이 브라우저에서는 방문 통계를 수집하지 않습니다.'
          : 'Cloudflare로 방문과 조회 수를 집계합니다. 시뮬레이션 선택과 결과는 전송하지 않습니다.'}
        <div role="status">{note}</div>
      </div>
      {active !== null && (
        <button type="button" className="v3-ghost-btn" onClick={toggle}>
          방문 통계 {active ? '끄기' : '켜기'}
        </button>
      )}
    </footer>
  );
}
