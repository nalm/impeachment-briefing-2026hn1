import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, CircleDot, ChevronRight } from 'lucide-react';
import { HEARING_RECORDS, type HearingState } from '../data/hearings';

interface HearingTimelineViewProps {
  onSelectGround: (groundId: number) => void;
}

const STATE_LABEL: Record<HearingState, string> = {
  done: '완료',
  today: '오늘',
  upcoming: '예정',
  pending: '대기',
};

export function HearingTimelineView({ onSelectGround }: HearingTimelineViewProps) {
  const [selectedId, setSelectedId] = useState<string>('h-1229'); // 오늘 1차 준비기일 기본 선택
  const current = HEARING_RECORDS.find((h) => h.id === selectedId) ?? HEARING_RECORDS[1];

  return (
    <div className="v3-timeline-view">
      {/* Horizontal Procedural Rail */}
      <nav className="v3-proc-rail" aria-label="탄핵심판 진행 절차별 기일 선택">
        {HEARING_RECORDS.map((rec) => {
          const isSelected = rec.id === selectedId;
          return (
            <button
              key={rec.id}
              type="button"
              className={`v3-proc-step st-${rec.state}${isSelected ? ' is-active' : ''}`}
              aria-current={isSelected ? 'step' : undefined}
              onClick={() => setSelectedId(rec.id)}
            >
              <div className="v3-proc-step-top">
                <span className="v3-proc-icon" aria-hidden="true">
                  {rec.state === 'done' ? (
                    <CheckCircle2 size={13} />
                  ) : rec.state === 'today' ? (
                    <CircleDot size={13} />
                  ) : (
                    <Clock size={13} />
                  )}
                </span>
                <span className="v3-proc-badge">{STATE_LABEL[rec.state]}</span>
              </div>
              <div className="v3-proc-name">{rec.stepLabel}</div>
              <div className="v3-proc-date">{rec.date.replace(/\([가-힣]\)/, '')}</div>
            </button>
          );
        })}
      </nav>

      {/* Selected Hearing Digest */}
      <article className="v3-panel v3-hearing-card" aria-live="polite">
        <div className="v3-hearing-head">
          <div className="v3-hearing-tags">
            <span className={`v3-state-pill st-${current.state}`}>{STATE_LABEL[current.state]}</span>
            <span className="v3-mono-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={13} aria-hidden="true" />
              {current.date}
            </span>
          </div>
          <h2 className="v3-hearing-title">{current.shortTitle}: {current.headline}</h2>
          <div className="v3-hearing-meta">{current.metaLine}</div>
          {current.attendance && (
            <div className="v3-hearing-attendance">{current.attendance}</div>
          )}
        </div>

        {/* 2x2 Scannable Digest Blocks */}
        <div className="v3-digest-grid">
          {current.blocks.map((block, idx) => (
            <section key={idx} className={`v3-digest-box tone-${block.tone}`}>
              <h3 className="v3-digest-title">{block.title}</h3>
              <ul className="v3-digest-list">
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {block.linkedGroundIds && block.linkedGroundIds.length > 0 && (
                <div className="v3-digest-links">
                  {block.linkedGroundIds.map((gid) => (
                    <button
                      key={gid}
                      type="button"
                      className="v3-ground-chip"
                      onClick={() => onSelectGround(gid)}
                    >
                      사유 0{gid} 상세
                      <ChevronRight size={12} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
