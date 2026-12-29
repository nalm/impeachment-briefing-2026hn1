import type { AbuseDecision, JudicialScopeDecision } from '../state/useWorkbench';

interface BalanceScaleSVGProps {
  abuseDecision: AbuseDecision;
  judicialScope: JudicialScopeDecision;
  substantiatedCount: number;
  adminProofCount: number;
  judicialProofCount: number;
}

export function BalanceScaleSVG({
  abuseDecision,
  judicialScope,
  substantiatedCount,
  adminProofCount,
  judicialProofCount,
}: BalanceScaleSVGProps) {
  // Compute beam tilt angle (-14deg = favors impeachment/left, +12deg = favors dismissal/right)
  let tiltDeg = 10;
  let statusText = '법리 다툼 · 신중 우세';

  if (abuseDecision === 'reject') {
    tiltDeg = 16;
    statusText = 'Gate 1 각하 분기';
  } else {
    const weight = adminProofCount * 6 + judicialProofCount * 8 - (judicialScope === 'immune' ? 5 : 0);
    tiltDeg = Math.max(-14, Math.min(12, 10 - weight));
    if (tiltDeg <= -6) statusText = '본안 입증 논거 급증';
    else if (tiltDeg <= 2) statusText = '치열한 균형 대치';
    else statusText = '방어 논리 · 입증 장벽';
  }

  return (
    <div className="v3-scale-wrap">
      <div className="v3-scale-head">
        <span className="v3-kicker">파면 중대성 저울</span>
        <span className="v3-scale-status">{statusText}</span>
      </div>

      <svg
        viewBox="0 0 280 124"
        className="v3-scale-svg"
        role="img"
        aria-label={`헌법의 저울 상태: ${statusText}, 활성 입증 사유 ${substantiatedCount}건`}
      >
        {/* Base & Pillar */}
        <line x1="140" y1="22" x2="140" y2="108" stroke="#141517" strokeWidth="2.5" />
        <path d="M 110 112 L 170 112" stroke="#141517" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="140" cy="24" r="4.5" fill="#f2b705" stroke="#141517" strokeWidth="1.5" />

        {/* Tilting Beam Group */}
        <g
          style={{
            transformOrigin: '140px 24px',
            transform: `rotate(${tiltDeg}deg)`,
            transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <line x1="48" y1="24" x2="232" y2="24" stroke="#141517" strokeWidth="2.5" strokeLinecap="round" />

          {/* Left Pan (Impeachment Proofs) */}
          <line x1="56" y1="24" x2="40" y2="66" stroke="#8a8579" strokeWidth="1.2" />
          <line x1="56" y1="24" x2="72" y2="66" stroke="#8a8579" strokeWidth="1.2" />
          <path d="M 34 66 Q 56 80 78 66 Z" fill="#b42318" opacity={abuseDecision === 'reject' ? 0.35 : 0.9} />
          <text x="56" y="92" textAnchor="middle" className="svg-pan-label">
            입증 {substantiatedCount}/6
          </text>

          {/* Right Pan (Judicial Independence / Restraint) */}
          <line x1="224" y1="24" x2="208" y2="66" stroke="#8a8579" strokeWidth="1.2" />
          <line x1="224" y1="24" x2="240" y2="66" stroke="#8a8579" strokeWidth="1.2" />
          <path d="M 202 66 Q 224 80 246 66 Z" fill="#1f4e5f" opacity="0.9" />
          <text x="224" y="92" textAnchor="middle" className="svg-pan-label">
            독립·신중
          </text>
        </g>
      </svg>
    </div>
  );
}
