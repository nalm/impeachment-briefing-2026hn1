export interface EvidenceItem {
  party: string;
  item: string;
  meta: string;
  opponentView: string;
  benchAction: string;
  status: 'adopted' | 'pending' | 'core';
  statusLabel: string;
}

export interface ProofVariable {
  id: 'v6_budget' | 'v24_witness' | 'v1_martial' | 'v3_nomination';
  groundTag: string;
  title: string;
  question: string;
  offLabel: string;
  onLabel: string;
  offSummary: string;
  onSummary: string;
  weightType: 'admin' | 'judicial';
}

export const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    party: '청구인 (국회)',
    item: '갑 제1~84호증',
    meta: '2026. 12. 10. 소추의결서 첨부 · 12. 22. 목록 신청',
    opponentView: '피청구인 측은 ‘소추권 남용 부적법’ 전제하에 예비적 인부 의견 제출(의견서 1·3)',
    benchAction: '부동의 증거는 재판부 전원 논의 후 추후 기일에 채부 일괄 고지 예정',
    status: 'pending',
    statusLabel: '인부 검토 중',
  },
  {
    party: '청구인 (국회)',
    item: '갑 제85~95호증',
    meta: '2026. 12. 28. 준비서면 첨부 추가 자료 11건',
    opponentView: '당일 아침 수령으로 목록 미정리, 사실인정 직접 증거 아닌 주장 보완 자료로 평가',
    benchAction: '사실 관련 없는 자료는 ‘참고자료’로 재분류하도록 권고, 2차 준비기일 정리',
    status: 'pending',
    statusLabel: '재분류 예정',
  },
  {
    party: '피청구인 (대법원장)',
    item: '문서송부촉탁 신청 2건',
    meta: '2026. 12. 22. 대통령비서실 · 법원행정처 대상',
    opponentView: '청구인 측 방어권 보장 차원에서 신청 자체 동의 (입증 취지 사실은 부동의)',
    benchAction: '쌍방 동의 취지 확인에 따라 촉탁 채택 결정, 회신 결과에 따라 서증 제출',
    status: 'adopted',
    statusLabel: '채택 결정',
  },
  {
    party: '청구인 (국회) 등',
    item: '증인 신청 및 추가 촉탁',
    meta: '전·현직 대법관·재판연구관 등 법관 증인, 감사원 자료 촉탁 등',
    opponentView: '피청구인 측: “대법관·연구관 증언 및 검토보고서 현출 시 사법독립 원칙 복구 불가” 반대',
    benchAction: '2027. 1. 5.(화)까지 항목별 개별 신청서 제출 시 재판부 전원 합의로 채부 결정',
    status: 'core',
    statusLabel: '핵심 쟁점',
  },
];

export const PROOF_VARIABLES: ProofVariable[] = [
  {
    id: 'v6_budget',
    groundTag: '사유 6·5 연계 (사법행정)',
    title: '대법관 현금 격려금·업추비 결재 물증',
    question:
      '감사원 자료·결재 문건에서 대법원장의 실제 인지·결재 관여 및 국감 발언(5번)과의 불일치가 확인되는가?',
    offLabel: '현재 상태 (감사보고서 대법원장 미언급)',
    onLabel: '결재·인지 물증 확보',
    offSummary:
      '예산 집행 소관이 법원행정처장이라는 방어 논리가 유지되며, 대법원장 개인의 직접 책임 입증이 과제로 남습니다.',
    onSummary:
      '‘재판 독립’ 항변이 통하지 않는 순수 사법행정·예산 영역에서 직접 책임과 국감 발언(5번) 진위 문제가 동시에 부각됩니다.',
    weightType: 'admin',
  },
  {
    id: 'v24_witness',
    groundTag: '사유 2·4 연계 (재판 진행)',
    title: '대법관·재판연구관 등 법원 내부 증언',
    question:
      '전원합의체 회부·기록 검토·합의 과정에서 타 대법관의 재판독립을 침해하는 부당 지시 증언이 채택·현출되는가?',
    offLabel: '합의의 비밀 유지 (증인 미채택·부인)',
    onLabel: '증인 채택 및 부당 지시 증언 현출',
    offSummary:
      '소송지휘와 합의 과정이 ‘재판 사항’ 장벽 안에 머물러 절차적 위법성과 타 법관 독립 침해 실체를 입증하기 어렵습니다.',
    onSummary:
      '단순 소송지휘를 넘어 ‘타 대법관의 재판상 독립 침해’ 사실이 구체화되면 재판 진행 사유의 탄핵 대상성 문턱이 낮아집니다.',
    weightType: 'judicial',
  },
  {
    id: 'v1_martial',
    groundTag: '사유 1 (비상계엄 대응)',
    title: '12·3 계엄 비상간부회의 경위·회의록',
    question:
      '재판부가 피청구인에게 소명 요구한 12·3 비상간부회의 자료에서 계엄사 협력 검토 등 부적절한 논의가 드러나는가?',
    offLabel: '계엄사 파견 거절·법원 정상작동 소명',
    onLabel: '회의록·경위서상 위헌 소지 정황 확인',
    offSummary:
      '명시적 작위의무 규정 부재와 실제 전국 법원 정상 작동 사실이 맞물려 부작위 탄핵 성립 문턱이 높게 유지됩니다.',
    onSummary:
      '단순 부작위를 넘어 사법부 수장의 계엄 대응 적절성 논란이 커지며, 다른 소추사유와 결합해 직무수행 신뢰 훼손 논거로 작용합니다.',
    weightType: 'admin',
  },
  {
    id: 'v3_nomination',
    groundTag: '사유 3 (대법관 제청)',
    title: '대통령실·법원행정처 문서송부촉탁 회신',
    question:
      '채택된 2건의 문서송부촉탁 회신에서 209일 제청 지연의 정당사유 부재 또는 후보자 4명 개별 연락 관여가 확인되는가?',
    offLabel: '권한 해석 다툼·개별 연락 미관여',
    onLabel: '고의적 지연·개별 연락 지시 정황 확인',
    offSummary:
      '대통령의 제청 반려 권한 유무라는 헌법 해석 다툼 영역에 머물러 기관 간 견해 차이를 파면 사유로 삼기 어렵다는 논리가 힘을 얻습니다.',
    onSummary:
      '단순 권한 해석 충돌을 넘어 헌법기관 구성 의무를 의도적으로 해태·개입했다는 청구인 측 주장이 보강됩니다.',
    weightType: 'admin',
  },
];
