import { useMemo, useState } from 'react';
import { JUSTICES, type VoteOption } from '../data/justices';
import { KEY_DATES } from '../data/timeline';
import type { ProofVariable } from '../data/evidence';

export type GateId = 1 | 2 | 3;
export type AbuseDecision = 'pass' | 'reject';
export type JudicialScopeDecision = 'limited' | 'immune';

export type EvidenceToggleMap = Record<ProofVariable['id'], boolean>;
export type VoteMap = Record<string, VoteOption>;

export interface GroundLiveStatus {
  groundId: number;
  status: 'excluded' | 'blocked' | 'contested' | 'substantiated' | 'linked';
  badge: string;
  note: string;
}

const INITIAL_EVIDENCE: EvidenceToggleMap = {
  v6_budget: false,
  v24_witness: false,
  v1_martial: false,
  v3_nomination: false,
};

const INITIAL_VOTES: VoteMap = Object.fromEntries(
  JUSTICES.map((j) => [j.id, 'undecided' as VoteOption]),
);

export const EVIDENCE_DAYS_IMPACT: Record<ProofVariable['id'], number> = {
  v6_budget: 10,
  v24_witness: 42, // 전·현직 대법관·연구관 증인 채택 시 기일 대폭 증가
  v1_martial: 7,
  v3_nomination: 12,
};

export function useWorkbench() {
  const [activeGate, setActiveGate] = useState<GateId>(1);
  const [selectedGroundId, setSelectedGroundId] = useState<number>(6);
  const [showDossier, setShowDossier] = useState<boolean>(false);

  // Gate 1: Admissibility decisions
  const [abuseDecision, setAbuseDecision] = useState<AbuseDecision>('pass');
  const [judicialScope, setJudicialScope] = useState<JudicialScopeDecision>('limited');

  // Gate 2: Evidence toggles (causally linked to Grounds + Clock!)
  const [evidence, setEvidence] = useState<EvidenceToggleMap>(INITIAL_EVIDENCE);

  // Gate 3: 9 Justices votes + pace sliders
  const [votes, setVotes] = useState<VoteMap>(INITIAL_VOTES);
  const [hearingSessions, setHearingSessions] = useState<number>(6);
  const [deliberationWeeks, setDeliberationWeeks] = useState<number>(5);

  const toggleEvidence = (id: ProofVariable['id']) => {
    setEvidence((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setEvidenceValue = (id: ProofVariable['id'], val: boolean) => {
    setEvidence((prev) => ({ ...prev, [id]: val }));
  };

  const setJusticeVote = (justiceId: string, vote: VoteOption) => {
    setVotes((prev) => ({ ...prev, [justiceId]: vote }));
  };

  const applyVotePreset = (pattern: VoteOption[]) => {
    const next: VoteMap = {};
    JUSTICES.forEach((j, idx) => {
      next[j.id] = pattern[idx] ?? 'undecided';
    });
    setVotes(next);
  };

  const resetAll = () => {
    setAbuseDecision('pass');
    setJudicialScope('limited');
    setEvidence(INITIAL_EVIDENCE);
    setVotes(INITIAL_VOTES);
    setHearingSessions(6);
    setDeliberationWeeks(5);
  };

  // Causal calculation 1: Retirement Clock (driven by Evidence + Hearing/Deliberation pace)
  const clock = useMemo(() => {
    const filedDate = new Date(KEY_DATES.filedDate);
    const secondPrepDate = new Date(KEY_DATES.secondPrepDate);
    const retirementDate = new Date(KEY_DATES.retirementDate);
    const statutory180Date = new Date(KEY_DATES.statutory180Date);

    // If Gate 1 rejects for abuse of impeachment, early dismissal can occur around Feb 2027
    if (abuseDecision === 'reject') {
      const earlyDismissDate = new Date('2027-02-18');
      const totalDays = Math.round((earlyDismissDate.getTime() - filedDate.getTime()) / 86400000);
      const margin = Math.round((retirementDate.getTime() - earlyDismissDate.getTime()) / 86400000);
      return {
        projectedDate: earlyDismissDate,
        totalDaysFromFiling: totalDays,
        daysToRetirement: margin,
        isAfterRetirement: false,
        isAfter180: false,
        evidenceExtraDays: 0,
      };
    }

    const effectiveWitnessOn = evidence.v24_witness && judicialScope !== 'immune';
    const evidenceExtraDays =
      (evidence.v6_budget ? EVIDENCE_DAYS_IMPACT.v6_budget : 0) +
      (effectiveWitnessOn ? EVIDENCE_DAYS_IMPACT.v24_witness : 0) +
      (evidence.v1_martial ? EVIDENCE_DAYS_IMPACT.v1_martial : 0) +
      (evidence.v3_nomination ? EVIDENCE_DAYS_IMPACT.v3_nomination : 0);

    // Base schedule from 2nd prep (2027-01-12): 14d prep + sessions*6.5d + deliberationWeeks*7d + evidenceExtraDays
    const daysAfterSecondPrep = Math.round(
      14 + hearingSessions * 6.5 + deliberationWeeks * 7 + evidenceExtraDays,
    );
    const projectedDate = new Date(secondPrepDate.getTime() + daysAfterSecondPrep * 86400000);
    const totalDaysFromFiling = Math.round(
      (projectedDate.getTime() - filedDate.getTime()) / 86400000,
    );
    const daysToRetirement = Math.round(
      (retirementDate.getTime() - projectedDate.getTime()) / 86400000,
    );

    return {
      projectedDate,
      totalDaysFromFiling,
      daysToRetirement,
      isAfterRetirement: projectedDate.getTime() > retirementDate.getTime(),
      isAfter180: projectedDate.getTime() > statutory180Date.getTime(),
      evidenceExtraDays,
    };
  }, [abuseDecision, judicialScope, evidence, hearingSessions, deliberationWeeks]);

  // Causal calculation 2: Live status of each of the 6 grounds
  const groundStatuses = useMemo<Record<number, GroundLiveStatus>>(() => {
    const judicialExcluded = judicialScope === 'immune';
    return {
      1: evidence.v1_martial
        ? {
            groundId: 1,
            status: 'substantiated',
            badge: '회의 경위 정황 확보',
            note: '12·3 비상간부회의 자료에서 부적절 논의 정황이 확인된 가정',
          }
        : {
            groundId: 1,
            status: 'contested',
            badge: '작위의무 법리 다툼',
            note: '명시적 작위의무 부재 vs 일반 책무 구체화 공방',
          },
      2: judicialExcluded
        ? {
            groundId: 2,
            status: 'excluded',
            badge: 'Gate 1 재판독립 제외',
            note: '재판 진행·소송지휘를 탄핵 대상에서 제외한 가정',
          }
        : evidence.v24_witness
          ? {
              groundId: 2,
              status: 'substantiated',
              badge: '내부 증언 현출',
              note: '타 대법관 재판독립 침해 지시 증언이 확보된 가정',
            }
          : {
              groundId: 2,
              status: 'blocked',
              badge: '합의의 비밀 장벽',
              note: '피청구인 전면 확인 거부 상태 · 내부 증언 미채택',
            },
      3: evidence.v3_nomination
        ? {
            groundId: 3,
            status: 'substantiated',
            badge: '촉탁 회신 정황 확보',
            note: '대통령실·법원행정처 회신에서 고의 지연·개별 연락 정황 확인 가정',
          }
        : {
            groundId: 3,
            status: 'contested',
            badge: '반려 권한 해석 다툼',
            note: '대통령 제청 반려 권한 유무 헌법 해석 공방',
          },
      4: judicialExcluded
        ? {
            groundId: 4,
            status: 'excluded',
            badge: 'Gate 1 재판독립 제외',
            note: '재판 진행·소송지휘를 탄핵 대상에서 제외한 가정',
          }
        : evidence.v24_witness
          ? {
              groundId: 4,
              status: 'substantiated',
              badge: '내부 증언 현출',
              note: '2차 합의기일 실질 합의 부재·자의적 지시 증언 확보 가정',
            }
          : {
              groundId: 4,
              status: 'blocked',
              badge: '합의의 비밀 · 훈시규정',
              note: '재판기간 훈시규정·합의 비공개 장벽 유지',
            },
      5: evidence.v6_budget
        ? {
            groundId: 5,
            status: 'linked',
            badge: '6번 연쇄 · 국감 발언 쟁점',
            note: '6번 결재 물증 확보 시 국감 “일체 관여 안 함” 발언 진위 연쇄 타격',
          }
        : {
            groundId: 5,
            status: 'contested',
            badge: '일반증인 직무관련성 다툼',
            note: '청문회 불출석 정당사유 및 일반증인 직무관련성 공방',
          },
      6: evidence.v6_budget
        ? {
            groundId: 6,
            status: 'substantiated',
            badge: '방패 밖 · 결재 물증 확보',
            note: '사법독립 항변이 통하지 않는 순수 예산·행정 영역 직접 입증 가정',
          }
        : {
            groundId: 6,
            status: 'contested',
            badge: '직접 관여 입증 과제',
            note: '감사원 보고서 대법원장 미언급 · 결재 관여 입증 필요',
          },
    };
  }, [judicialScope, evidence]);

  const substantiatedCount = useMemo(
    () =>
      Object.values(groundStatuses).filter(
        (g) => g.status === 'substantiated' || g.status === 'linked',
      ).length,
    [groundStatuses],
  );

  // Causal calculation 3: 9-Justice vote tallies + Global Verdict
  const voteCounts = useMemo(() => {
    return Object.values(votes).reduce(
      (acc, v) => {
        acc[v] += 1;
        return acc;
      },
      { undecided: 0, uphold: 0, dismiss: 0, reject: 0 },
    );
  }, [votes]);

  const globalVerdict = useMemo(() => {
    if (abuseDecision === 'reject') {
      return {
        tone: 'reject' as const,
        code: '각하 (소추권 남용)',
        summary: 'Gate 1 적법요건에서 소추권 남용으로 판단해 본안 없이 조기 각하되는 경로입니다.',
      };
    }
    if (clock.isAfterRetirement) {
      return {
        tone: 'reject' as const,
        code: '각하 위험 (정년 도과)',
        summary:
          '예상 선고일이 2027. 6. 5. 정년 퇴임일을 초과했습니다. 임성근 사건(2021헌나1) 선례상 심판이익 소멸로 각하될 수 있습니다.',
      };
    }
    if (voteCounts.uphold >= 6) {
      return {
        tone: 'uphold' as const,
        code: `인용 · 파면 (${voteCounts.uphold}인)`,
        summary: '9인 중 6인 이상 찬성 정족수를 충족해 선고 즉시 대법원장 직에서 파면됩니다.',
      };
    }
    if (voteCounts.reject >= 5 && voteCounts.undecided === 0) {
      return {
        tone: 'reject' as const,
        code: `각하 (${voteCounts.reject}인)`,
        summary: '적법요건 흠결(각하) 의견이 과반을 차지해 대법원장이 직무에 복귀합니다.',
      };
    }
    if (voteCounts.dismiss + voteCounts.reject >= 4) {
      return {
        tone: 'dismiss' as const,
        code: `기각 확정 (인용 최대 ${9 - voteCounts.dismiss - voteCounts.reject}인)`,
        summary: '기각·각하 의견이 4인 이상에 도달해 6인 인용 정족수 충족이 불가능합니다.',
      };
    }
    return {
      tone: 'neutral' as const,
      code:
        voteCounts.undecided === 9
          ? '심리 진행 중 (1차 준비기일)'
          : `평의 중 (인용 ${voteCounts.uphold}/6)`,
      summary:
        'Gate 1 적법요건을 통과한 상태입니다. Gate 2 증거 채부와 Gate 3 9인 평의를 조합해 결론 변화를 확인하세요.',
    };
  }, [abuseDecision, clock.isAfterRetirement, voteCounts]);

  return {
    activeGate,
    setActiveGate,
    selectedGroundId,
    setSelectedGroundId,
    showDossier,
    setShowDossier,
    abuseDecision,
    setAbuseDecision,
    judicialScope,
    setJudicialScope,
    evidence,
    toggleEvidence,
    setEvidenceValue,
    votes,
    setJusticeVote,
    applyVotePreset,
    voteCounts,
    hearingSessions,
    setHearingSessions,
    deliberationWeeks,
    setDeliberationWeeks,
    clock,
    groundStatuses,
    substantiatedCount,
    globalVerdict,
    resetAll,
  };
}
