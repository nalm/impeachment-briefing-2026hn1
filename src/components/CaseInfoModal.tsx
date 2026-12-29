import { X, Scale, CalendarClock } from 'lucide-react';
import { CASE_META, PARTIES, PROCEDURE_RULES } from '../data/caseMeta';
import { TIMELINE_MILESTONES } from '../data/timeline';

interface CaseInfoModalProps {
  open: boolean;
  onClose: () => void;
}

export function CaseInfoModal({ open, onClose }: CaseInfoModalProps) {
  if (!open) return null;

  return (
    <div className="dossier-backdrop" role="dialog" aria-modal="true" aria-labelledby="dossier-dialog-title">
      <div className="dossier-sheet">
        <div className="dossier-sheet-head">
          <div>
            <span className="wb-case-pill" style={{ marginRight: '0.5rem' }}>{CASE_META.caseNumber}</span>
            <h2 id="dossier-dialog-title" style={{ display: 'inline', fontSize: '1.25rem' }}>
              사건 기본정보 · 당사자 · 헌재 절차 원칙
            </h2>
          </div>
          <button type="button" className="btn" onClick={onClose} aria-label="사건 개요 닫기">
            <X size={16} aria-hidden="true" />
            닫기
          </button>
        </div>

        <div className="dossier-sheet-body">
          <p className="prose" style={{ marginBottom: '1rem' }}>
            <strong>{CASE_META.hearingTime}</strong> — {CASE_META.standfirst}
          </p>

          <div className="parties-grid" style={{ marginTop: 0 }}>
            {PARTIES.map((p, idx) => (
              <div key={idx} className="party-card">
                <div className="party-head">
                  <span>{p.role}</span>
                  <span>{p.badge}</span>
                </div>
                <div className="party-title">{p.title}</div>
                <p className="prose-muted">{p.detail}</p>
                <ul className="party-list">
                  {p.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="aside-box" style={{ marginTop: '1.25rem' }}>
            <div className="aside-title">
              <Scale size={17} color="var(--teal)" aria-hidden="true" />
              <span>1차 준비기일 사전 고지 핵심 절차 원칙 3가지</span>
            </div>
            <ul className="rules-grid">
              {PROCEDURE_RULES.map((rule, idx) => (
                <li key={idx}>
                  <span className="rule-basis">{rule.basis}</span>
                  <strong>{rule.title}</strong>
                  <p>{rule.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <h3 style={{ margin: '1.25rem 0 0.65rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CalendarClock size={17} color="var(--teal)" aria-hidden="true" />
            확정 경과 및 주요 마일스톤
          </h3>
          <div className="milestones-grid" style={{ marginTop: 0 }}>
            {TIMELINE_MILESTONES.map((node, idx) => (
              <div key={idx} className={`milestone-card is-${node.state}`}>
                <div className="mono-num" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--teal)' }}>
                  {node.date}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', margin: '0.2rem 0 0.25rem' }}>
                  {node.title}
                </div>
                <p className="prose-muted">{node.description}</p>
              </div>
            ))}
          </div>

          <p className="prose-muted" style={{ marginTop: '1.25rem', borderTop: '1px solid var(--rule)', paddingTop: '0.75rem' }}>
            출처 및 교차 검증: {CASE_META.sources}
          </p>
        </div>
      </div>
    </div>
  );
}
