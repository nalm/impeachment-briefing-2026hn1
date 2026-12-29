import { useState, type CSSProperties } from 'react';
import { BookOpen, ChevronRight, Lock, RotateCcw, Shield, Sparkles } from 'lucide-react';
import { useWorkbench, EVIDENCE_DAYS_IMPACT } from './state/useWorkbench';
import { GROUNDS_DATA } from './data/grounds';
import { PROOF_VARIABLES } from './data/evidence';
import { SemicircleBenchSVG } from './components/SemicircleBenchSVG';
import { BalanceScaleSVG } from './components/BalanceScaleSVG';
import { GroundDetailSheet } from './components/GroundDetailSheet';
import { HearingTimelineView } from './components/HearingTimelineView';
import { VisitStats } from './components/VisitStats';
import { CaseInfoModal } from './components/CaseInfoModal';

function fmtMonthDay(d: Date) {
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

export default function App() {
  const wb = useWorkbench();
  const [viewMode, setViewMode] = useState<'board' | 'hearings'>('board');
  const [openGroundId, setOpenGroundId] = useState<number | null>(null);

  const adminGrounds = GROUNDS_DATA.filter((g) => g.category === 'admin');
  const judicialGrounds = GROUNDS_DATA.filter((g) => g.category === 'judicial');

  const adminProofCount =
    (wb.evidence.v6_budget ? 1 : 0) +
    (wb.evidence.v1_martial ? 1 : 0) +
    (wb.evidence.v3_nomination ? 1 : 0);
  const judicialProofCount =
    wb.evidence.v24_witness && wb.judicialScope !== 'immune' ? 1 : 0;

  // Timeline Runway scale: 0 ~ 210 days (Retirement = 177d, Today = 19d)
  const maxDays = 210;
  const verdictPct = Math.min(98, Math.max(12, (wb.clock.totalDaysFromFiling / maxDays) * 100));
  const retirePct = (177 / maxDays) * 100;
  const todayPct = (19 / maxDays) * 100;

  // Compact pace slider (maps 2~12 hearingSessions cleanly)
  const paceStyle = {
    '--control-value': wb.hearingSessions,
    '--attr-min': 2,
    '--attr-max': 12,
  } as CSSProperties;

  return (
    <div className="v3-app">
      {/* 1. Slim Top Header */}
      <header className="v3-header">
        <div className="v3-header-inner">
          <div className="v3-brand">
            <span className="v3-case-tag">2026헌나1</span>
            <h1 className="v3-title">조희대 대법원장 탄핵심판</h1>
          </div>

          <div className="v3-mode-switch" role="group" aria-label="화면 모드 전환">
            <button
              type="button"
              className="v3-mode-btn"
              aria-pressed={viewMode === 'board'}
              onClick={() => setViewMode('board')}
            >
              심판 보드
            </button>
            <button
              type="button"
              className="v3-mode-btn"
              aria-pressed={viewMode === 'hearings'}
              onClick={() => setViewMode('hearings')}
            >
              기일별 쟁점 (1차 준비기일)
            </button>
          </div>

          <div className="v3-header-actions">
            <button
              type="button"
              className="v3-ghost-btn"
              onClick={() => wb.setShowDossier(true)}
            >
              <BookOpen size={15} aria-hidden="true" />
              사건 개요
            </button>
            <button type="button" className="v3-ghost-btn" onClick={wb.resetAll}>
              <RotateCcw size={14} aria-hidden="true" />
              초기화
            </button>
          </div>
        </div>
      </header>

      <main className="v3-canvas">
        {viewMode === 'hearings' ? (
          <HearingTimelineView onSelectGround={(gid) => setOpenGroundId(gid)} />
        ) : (
          <>
        {/* 2. Visual Time Runway (Retirement Wall 2027.06.05) */}
        <section className={`v3-runway${wb.clock.isAfterRetirement ? ' is-over' : ''}`} aria-label="정년 퇴임 시계">
          <div className="v3-runway-top">
            <div className="v3-runway-meta">
              <span className="v3-kicker">정년 퇴임 런웨이</span>
              <strong className={wb.clock.isAfterRetirement ? 'text-alert' : ''}>
                {wb.clock.isAfterRetirement
                  ? `정년 도과 (+${Math.abs(wb.clock.daysToRetirement)}일) · 각하 위험`
                  : `예상 선고 ${fmtMonthDay(wb.clock.projectedDate)} (정년까지 ${wb.clock.daysToRetirement}일 여유)`}
              </strong>
            </div>

            <div className="v3-pace-control">
              <label htmlFor="v3-pace-slider">본 변론 {wb.hearingSessions}회</label>
              <input
                id="v3-pace-slider"
                type="range"
                className="editorial-range v3-mini-range"
                min={2}
                max={12}
                step={1}
                value={wb.hearingSessions}
                aria-valuetext={`본 변론 ${wb.hearingSessions}회`}
                style={paceStyle}
                onChange={(e) => wb.setHearingSessions(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="v3-track-wrap" aria-hidden="true">
            <div className="v3-track-bg">
              <div
                className={`v3-track-fill${wb.clock.isAfterRetirement ? ' is-over' : ''}`}
                style={{ width: `${verdictPct}%` }}
              />
            </div>
            <div className="v3-marker-today" style={{ left: `${todayPct}%` }} title="오늘 12.29" />
            <div
              className={`v3-marker-verdict${wb.clock.isAfterRetirement ? ' is-over' : ''}`}
              style={{ left: `${verdictPct}%` }}
            />
            <div className="v3-marker-wall" style={{ left: `${retirePct}%` }} />
          </div>

          <div className="v3-track-labels">
            <span>12.10 접수</span>
            <span>01.12 2차 준비</span>
            <span className="v3-wall-label">06.05 정년 벽 (177일)</span>
          </div>
        </section>

        {/* 3. Main 2-Column Visual Chamber */}
        <div className="v3-grid">
          {/* Left Column: Semicircle 9-Justice Bench + Balance Scale + Admissibility Toggles */}
          <div className="v3-col-left">
            <SemicircleBenchSVG
              votes={wb.votes}
              onCycleVote={wb.setJusticeVote}
              onApplyPreset={wb.applyVotePreset}
              voteCounts={wb.voteCounts}
              verdictCode={wb.globalVerdict.code}
              verdictTone={wb.globalVerdict.tone}
            />

            <div className="v3-panel v3-scale-card">
              <BalanceScaleSVG
                abuseDecision={wb.abuseDecision}
                judicialScope={wb.judicialScope}
                substantiatedCount={wb.substantiatedCount}
                adminProofCount={adminProofCount}
                judicialProofCount={judicialProofCount}
              />

              <div className="v3-gate1-toggles">
                <span className="v3-kicker">적법요건 관문 (Gate 1)</span>
                <button
                  type="button"
                  className={`v3-switch-row${wb.abuseDecision === 'reject' ? ' is-alert' : ''}`}
                  aria-pressed={wb.abuseDecision === 'reject'}
                  onClick={() =>
                    wb.setAbuseDecision(wb.abuseDecision === 'pass' ? 'reject' : 'pass')
                  }
                >
                  <span>소추권 남용 (조기 각하)</span>
                  <span className="v3-switch-pill">
                    {wb.abuseDecision === 'reject' ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  className={`v3-switch-row${wb.judicialScope === 'immune' ? ' is-warn' : ''}`}
                  aria-pressed={wb.judicialScope === 'immune'}
                  onClick={() =>
                    wb.setJudicialScope(wb.judicialScope === 'limited' ? 'immune' : 'limited')
                  }
                >
                  <span>재판 진행(2·4) 탄핵 제외</span>
                  <span className="v3-switch-pill">
                    {wb.judicialScope === 'immune' ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Tactile Evidence Switches + 6 Minimal Ground Tiles */}
          <div className="v3-col-right">
            {/* 4 Evidence Switches */}
            <div className="v3-panel">
              <div className="v3-panel-head" style={{ marginBottom: '0.7rem' }}>
                <div>
                  <span className="v3-kicker">핵심 입증 스위치 · 정년 시계 연동</span>
                  <h2 className="v3-panel-title">증거·증인 채부</h2>
                </div>
                <span className="v3-mono-muted">증거 가산 +{wb.clock.evidenceExtraDays}일</span>
              </div>

              <div className="v3-ev-grid">
                {PROOF_VARIABLES.map((v) => {
                  const locked = v.id === 'v24_witness' && wb.judicialScope === 'immune';
                  const on = wb.evidence[v.id] && !locked;
                  const shortName =
                    v.id === 'v6_budget'
                      ? '격려금·업추비 물증'
                      : v.id === 'v24_witness'
                        ? '대법관·연구관 증언'
                        : v.id === 'v1_martial'
                          ? '12·3 계엄 회의록'
                          : '대통령실 촉탁 회신';

                  return (
                    <button
                      key={v.id}
                      type="button"
                      className={`v3-ev-btn${on ? ' is-on' : ''}${locked ? ' is-locked' : ''}`}
                      aria-pressed={on}
                      disabled={locked}
                      onClick={() => wb.toggleEvidence(v.id)}
                    >
                      <span className="v3-ev-name">{shortName}</span>
                      <span className="v3-ev-meta">
                        {locked ? '제외됨' : `+${EVIDENCE_DAYS_IMPACT[v.id]}일`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6 Ground Tiles Split by Judicial Independence Shield */}
            <div className="v3-panel v3-grounds-panel">
              <div className="v3-panel-head" style={{ marginBottom: '0.85rem' }}>
                <div>
                  <span className="v3-kicker">6대 탄핵소추 사유 · 클릭 시 상세</span>
                  <h2 className="v3-panel-title">쟁점 보드</h2>
                </div>
                <span className="v3-mono-muted">활성 {wb.substantiatedCount} / 6</span>
              </div>

              {/* Zone A: Outside Shield */}
              <div className="v3-zone-label">
                <Sparkles size={13} aria-hidden="true" />
                <span>사법행정·직무 (방패 밖)</span>
              </div>
              <div className="v3-tile-grid">
                {adminGrounds.map((g) => {
                  const st = wb.groundStatuses[g.id];
                  return (
                    <button
                      key={g.id}
                      type="button"
                      className={`v3-tile st-${st.status}`}
                      onClick={() => setOpenGroundId(g.id)}
                    >
                      <div className="v3-tile-top">
                        <span className="v3-tile-num">{g.num}</span>
                        <span className={`v3-status-pill st-${st.status}`}>{st.badge}</span>
                      </div>
                      <div className="v3-tile-title">{g.shortTitle}</div>
                      <div className="v3-tile-foot">
                        <span>석명 {g.benchToClaimant.length + g.benchToRespondent.length}건</span>
                        <ChevronRight size={14} aria-hidden="true" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Zone B: Inside Judicial Independence Shield */}
              <div className="v3-zone-label is-shield" style={{ marginTop: '1rem' }}>
                {wb.judicialScope === 'immune' ? (
                  <Lock size={13} aria-hidden="true" />
                ) : (
                  <Shield size={13} aria-hidden="true" />
                )}
                <span>재판 진행 · 사법독립 방패 안 (헌법 제103조)</span>
              </div>
              <div className="v3-tile-grid">
                {judicialGrounds.map((g) => {
                  const st = wb.groundStatuses[g.id];
                  return (
                    <button
                      key={g.id}
                      type="button"
                      className={`v3-tile is-judicial st-${st.status}`}
                      onClick={() => setOpenGroundId(g.id)}
                    >
                      <div className="v3-tile-top">
                        <span className="v3-tile-num">{g.num}</span>
                        <span className={`v3-status-pill st-${st.status}`}>{st.badge}</span>
                      </div>
                      <div className="v3-tile-title">{g.shortTitle}</div>
                      <div className="v3-tile-foot">
                        <span>석명 {g.benchToClaimant.length + g.benchToRespondent.length}건</span>
                        <ChevronRight size={14} aria-hidden="true" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
          </>
        )}
        <VisitStats />
      </main>

      {/* Slide-over Ground Detail Sheet (Only visible on click) */}
      <GroundDetailSheet
        groundId={openGroundId}
        status={openGroundId ? wb.groundStatuses[openGroundId] : undefined}
        onClose={() => setOpenGroundId(null)}
      />

      {/* On-demand Case Info Modal */}
      <CaseInfoModal open={wb.showDossier} onClose={() => wb.setShowDossier(false)} />
    </div>
  );
}
