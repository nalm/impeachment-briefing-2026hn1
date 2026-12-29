import { useState } from 'react';
import { JUSTICES, type VoteOption } from '../data/justices';
import type { VoteMap } from '../state/useWorkbench';

interface SemicircleBenchSVGProps {
  votes: VoteMap;
  onCycleVote: (id: string, next: VoteOption) => void;
  onApplyPreset: (pattern: VoteOption[]) => void;
  voteCounts: Record<VoteOption, number>;
  verdictCode: string;
  verdictTone: 'neutral' | 'uphold' | 'dismiss' | 'reject';
}

const CYCLE_ORDER: VoteOption[] = ['undecided', 'uphold', 'dismiss', 'reject'];
const VOTE_LABEL: Record<VoteOption, string> = {
  undecided: '미정',
  uphold: '인용',
  dismiss: '기각',
  reject: '각하',
};

const VOTE_FILL: Record<VoteOption, string> = {
  undecided: '#e4dfd3',
  uphold: '#b42318',
  dismiss: '#1f4e5f',
  reject: '#b87d14',
};

const VOTE_TEXT: Record<VoteOption, string> = {
  undecided: '#2c2d30',
  uphold: '#ffffff',
  dismiss: '#ffffff',
  reject: '#ffffff',
};

export function SemicircleBenchSVG({
  votes,
  onCycleVote,
  onApplyPreset,
  voteCounts,
  verdictCode,
  verdictTone,
}: SemicircleBenchSVGProps) {
  const [focusedId, setFocusedId] = useState<string>(JUSTICES[6].id); // 정계선 주심 기본 포커스
  const focused = JUSTICES.find((j) => j.id === focusedId) ?? JUSTICES[0];

  // Semicircle geometry: 9 seats along a 180° arc from left (180°) to right (0°)
  const cx = 210;
  const cy = 178;
  const radius = 140;

  return (
    <div className="v3-panel v3-bench-panel">
      <div className="v3-panel-head">
        <div>
          <span className="v3-kicker">9인 전원재판부 · 헌법 제113조</span>
          <h2 className="v3-panel-title">대심판정 평의석</h2>
        </div>
        <div className="v3-preset-row">
          <button
            type="button"
            className="v3-pill-btn"
            onClick={() =>
              onApplyPreset([
                'uphold', 'uphold', 'uphold', 'dismiss', 'dismiss', 'dismiss', 'uphold', 'uphold', 'uphold',
              ])
            }
          >
            6:3 인용
          </button>
          <button
            type="button"
            className="v3-pill-btn"
            onClick={() =>
              onApplyPreset([
                'uphold', 'dismiss', 'uphold', 'dismiss', 'dismiss', 'reject', 'uphold', 'uphold', 'uphold',
              ])
            }
          >
            5:4 기각
          </button>
          <button
            type="button"
            className="v3-pill-btn"
            onClick={() =>
              onApplyPreset(Array(9).fill('undecided') as VoteOption[])
            }
          >
            초기화
          </button>
        </div>
      </div>

      {/* Interactive Semicircle Court Bench SVG */}
      <div className="v3-svg-wrap">
        <svg
          viewBox="0 0 420 212"
          className="v3-bench-svg"
          role="img"
          aria-label="헌법재판관 9인 반원형 평의석. 좌석을 클릭해 인용, 기각, 각하 의견을 전환할 수 있습니다."
        >
          {/* Subtle architectural court arc */}
          <path
            d="M 70 178 A 140 140 0 0 1 350 178"
            fill="none"
            stroke="#ded8ca"
            strokeWidth="2"
            strokeDasharray="4 5"
          />
          <path
            d="M 118 178 A 92 92 0 0 1 302 178"
            fill="none"
            stroke="#ebe6da"
            strokeWidth="1.5"
          />

          {/* Center Verdict Readout inside Semicircle */}
          <text
            x={cx}
            y={cy - 44}
            textAnchor="middle"
            className="svg-center-kicker"
          >
            인용 정족수 6 / 9
          </text>
          <text
            x={cx}
            y={cy - 14}
            textAnchor="middle"
            className={`svg-center-verdict tone-${verdictTone}`}
          >
            {verdictCode}
          </text>
          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            className="svg-center-counts"
          >
            인용 {voteCounts.uphold} · 기각 {voteCounts.dismiss} · 각하 {voteCounts.reject}
          </text>

          {/* 9 Interactive Justice Seats */}
          {JUSTICES.map((justice, idx) => {
            // Angle from 172deg (left) to 8deg (right)
            const angleDeg = 172 - idx * (164 / 8);
            const rad = (angleDeg * Math.PI) / 180;
            const x = cx + radius * Math.cos(rad);
            const y = cy - radius * Math.sin(rad);
            const v = votes[justice.id];
            const isSelected = focusedId === justice.id;
            const isLead = Boolean(justice.caseRole);

            const handleClick = () => {
              setFocusedId(justice.id);
              const next = CYCLE_ORDER[(CYCLE_ORDER.indexOf(v) + 1) % CYCLE_ORDER.length];
              onCycleVote(justice.id, next);
            };

            return (
              <g
                key={justice.id}
                transform={`translate(${x}, ${y})`}
                className="svg-seat-node"
                role="button"
                tabIndex={0}
                aria-label={`${justice.name} (${VOTE_LABEL[v]}). 클릭하여 의견 변경`}
                onClick={handleClick}
                onMouseEnter={() => setFocusedId(justice.id)}
                onFocus={() => setFocusedId(justice.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClick();
                  }
                }}
              >
                {isSelected && (
                  <circle r="27" fill="none" stroke="#141517" strokeWidth="1.5" strokeDasharray="3 2" />
                )}
                <circle
                  r="22"
                  fill={VOTE_FILL[v]}
                  stroke={isLead ? '#f2b705' : '#ffffff'}
                  strokeWidth={isLead ? '2.8' : '2'}
                />
                <text
                  y="-1"
                  textAnchor="middle"
                  fill={VOTE_TEXT[v]}
                  className="svg-seat-name"
                >
                  {justice.name}
                </text>
                <text
                  y="11"
                  textAnchor="middle"
                  fill={VOTE_TEXT[v]}
                  className="svg-seat-vote"
                >
                  {VOTE_LABEL[v]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact 1-line Factual Profile Bar for Hovered/Clicked Justice */}
      <div className="v3-justice-strip">
        <div className="v3-justice-strip-main">
          <strong>{focused.name}</strong>
          <span className="v3-chip-muted">{focused.quota}</span>
          {focused.caseRole && <span className="v3-chip-gold">{focused.caseRole}</span>}
        </div>
        <div className="v3-justice-strip-sub">
          {focused.nominatedBy} ({focused.appointedDate}) · {focused.pastImpeachmentRecord}
        </div>
      </div>

      <div className="v3-legend-bar">
        <span><i className="dot dot-uphold" /> 인용</span>
        <span><i className="dot dot-dismiss" /> 기각</span>
        <span><i className="dot dot-reject" /> 각하</span>
        <span><i className="dot dot-undecided" /> 미정</span>
        <span style={{ marginLeft: 'auto', opacity: 0.75 }}>좌석 클릭 시 의견 순환</span>
      </div>
    </div>
  );
}
