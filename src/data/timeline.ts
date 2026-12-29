export interface MilestoneNode {
  date: string;
  title: string;
  description: string;
  state: 'done' | 'current' | 'upcoming' | 'deadline';
}

export interface ProcedureStage {
  id: string;
  step: string;
  name: string;
  basis: string;
  currentHere?: boolean;
  summary: string;
  constitutionalFeature: string;
}

export const KEY_DATES = {
  filedDate: '2026-12-10',
  firstPrepDate: '2026-12-29',
  submissionDeadline: '2027-01-05',
  secondPrepDate: '2027-01-12',
  retirementDate: '2027-06-05', // 조희대 대법원장 정년 퇴임일
  statutory180Date: '2027-06-08', // 헌법재판소법 제38조 180일 기한 (훈시규정)
};

export const TIMELINE_MILESTONES: MilestoneNode[] = [
  {
    date: '2026. 12. 10.(목)',
    title: '탄핵소추의결서 접수',
    description:
      '국회 본회의 가결(찬성 169표) 및 헌재 접수(2026헌나1). 대법원장 직무정지 개시(천대엽 선임 대법관 권한대행).',
    state: 'done',
  },
  {
    date: '2026. 12. 11. ~ 28.',
    title: '주심 배당 · 서면 공방',
    description:
      '수명재판관(정형식·정계선) 지정, 9인 재판관회의, 답변서(132쪽)·입증계획서·문서송부촉탁 신청서 제출.',
    state: 'done',
  },
  {
    date: '2026. 12. 29.(화)',
    title: '제1차 변론준비기일',
    description:
      '6대 소추사유 양측 석명사항 정리, 적법요건·소추권 남용 공방, 대통령실·법원행정처 문서송부촉탁 2건 채택.',
    state: 'current',
  },
  {
    date: '2027. 01. 05.(화)',
    title: '보완 서면 · 증거 마감',
    description:
      '양측 석명 답변 서면 및 청구인 측 개별 증인·문서송부촉탁 신청서 제출 기한.',
    state: 'upcoming',
  },
  {
    date: '2027. 01. 12.(화)',
    title: '제2차 변론준비기일 (15:00)',
    description:
      '쟁점·증거 정리 마무리 및 전원합의 증인 채부 방향 확인 후 첫 정식 변론기일 지정 예정.',
    state: 'upcoming',
  },
  {
    date: '2027. 06. 05.(토)',
    title: '조희대 대법원장 정년 퇴임',
    description:
      '헌재법 180일 훈시규정(2027. 6. 8.)보다 3일 빠름. 임성근 사건(2021헌나1) 선례상 정년 도과 시 심판이익 소멸로 각하 가능성 존재.',
    state: 'deadline',
  },
];

export const PROCEDURE_STAGES: ProcedureStage[] = [
  {
    id: 'prep',
    step: '1단계',
    name: '변론준비절차',
    basis: '헌법재판소법 제30조 · 수명재판관 주재',
    currentHere: true,
    summary:
      '본 변론에 앞서 정형식·정계선 수명재판관이 양측의 모호한 주장을 특정(석명)하고, 서증 인부와 문서송부촉탁·증인 신청을 압축하는 단계입니다.',
    constitutionalFeature:
      '준비기일에 신청하지 않은 증거는 원칙적으로 본 변론에서 제한되므로(형소법 제266조의13 준용), 1월 5일 제출 목록이 향후 심리 범위를 좌우합니다.',
  },
  {
    id: 'hearing',
    step: '2단계',
    name: '본 변론 (공개 심판)',
    basis: '헌법재판소법 제30조·제34조 · 9인 전원 출석',
    summary:
      '김상환 소장을 포함한 9인 재판관 전원이 참여해 양측 변론, 채택된 증인 신문(대법관·행정처 관계자 등), 사실조회·문서송부촉탁 증거조사를 진행합니다.',
    constitutionalFeature:
      '전·현직 대법관 등 법관 증인 채택 여부와 출석 범위가 본 변론 기간을 결정짓는 가장 큰 변수입니다.',
  },
  {
    id: 'deliberation',
    step: '3단계',
    name: '재판관 평의 (비공개)',
    basis: '헌법재판소법 제34조 1항 · 평의 비공개 원칙',
    summary:
      '변론 종결 후 9인 재판관이 비공개 평의를 열어 ① 적법요건(소추권 남용) → ② 6대 사유별 헌법·법률 위반 여부 → ③ 파면을 정당화할 중대성을 순차 판단합니다.',
    constitutionalFeature:
      '평의 내용과 표결 과정은 철저히 비공개이며, 다수의견·별개의견·소수의견(반대의견) 결정문 작성에 통상 수 주가 소요됩니다.',
  },
  {
    id: 'verdict',
    step: '4단계',
    name: '종국 결정 선고',
    basis: '헌법 제113조 1항 · 6인 이상 찬성 시 파면',
    summary:
      '9인 중 6인 이상이 인용(파면)에 찬성하면 선고 즉시 파면 효력이 발생하며, 5인 이하이면 기각(직무 복귀) 또는 적법요건 미달 시 각하됩니다.',
    constitutionalFeature:
      '선고 전 2027년 6월 5일 정년 퇴임일이 도래하면 피청구인의 공직 신분이 소멸해 임성근 사건(2021헌나1)처럼 각하될 수 있습니다.',
  },
];
