import { useState } from 'react';
import { X } from 'lucide-react';
import { GROUNDS_DATA } from '../data/grounds';
import type { GroundLiveStatus } from '../state/useWorkbench';

interface GroundDetailSheetProps {
  groundId: number | null;
  status?: GroundLiveStatus;
  onClose: () => void;
}

export function GroundDetailSheet({ groundId, status, onClose }: GroundDetailSheetProps) {
  const [tab, setTab] = useState<'clash' | 'bench'>('clash');

  if (groundId === null) return null;
  const ground = GROUNDS_DATA.find((g) => g.id === groundId);
  if (!ground) return null;

  return (
    <div className="v3-drawer-backdrop" onClick={onClose}>
      <aside
        className="v3-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-ground-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="v3-drawer-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span className="v3-num-badge">사유 {ground.num}</span>
            <span className="v3-chip-muted">{ground.categoryLabel}</span>
            {status && <span className={`v3-status-pill st-${status.status}`}>{status.badge}</span>}
          </div>
          <button type="button" className="v3-icon-btn" onClick={onClose} aria-label="상세 시트 닫기">
            <X size={18} />
          </button>
        </div>

        <div className="v3-drawer-body">
          <h3 id="drawer-ground-title" className="v3-drawer-title">
            {ground.title}
          </h3>
          <div className="v3-law-line">{ground.laws}</div>

          <div role="tablist" className="v3-tabs" aria-label="사유 상세 탭">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'clash'}
              className="v3-tab"
              onClick={() => setTab('clash')}
            >
              양측 공방
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'bench'}
              className="v3-tab"
              onClick={() => setTab('bench')}
            >
              재판부 석명 ({ground.benchToClaimant.length + ground.benchToRespondent.length})
            </button>
          </div>

          {tab === 'clash' ? (
            <div className="v3-drawer-stack">
              <div className="v3-quote-block is-claimant">
                <span className="v3-quote-label">청구인 (국회)</span>
                <ul>
                  {ground.claimantPoints.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="v3-quote-block is-respondent">
                <span className="v3-quote-label">피청구인 (대법원장)</span>
                <ul>
                  {ground.respondentPoints.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="v3-drawer-stack">
              <div className="v3-quote-block is-claimant">
                <span className="v3-quote-label">청구인 보완 숙제 ({ground.benchToClaimant.length})</span>
                <ul>
                  {ground.benchToClaimant.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="v3-quote-block is-respondent">
                <span className="v3-quote-label">피청구인 소명 숙제 ({ground.benchToRespondent.length})</span>
                <ul>
                  {ground.benchToRespondent.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <p className="v3-drawer-lens">{ground.constitutionalLens}</p>
        </div>
      </aside>
    </div>
  );
}
