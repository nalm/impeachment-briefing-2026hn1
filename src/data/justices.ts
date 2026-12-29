export type QuotaType = '대통령 지명' | '국회 선출' | '대법원장 지명';
export type VoteOption = 'undecided' | 'uphold' | 'dismiss' | 'reject';

export interface JusticeProfile {
  id: string;
  name: string;
  title: string;
  quota: QuotaType;
  nominatedBy: string;
  appointedDate: string;
  caseRole?: string;
  careerNote: string;
  pastImpeachmentRecord: string;
}

/**
 * 2026년 12월 29일 기준 헌법재판소 9인 전원재판부 객관적 사실 프로필
 * (정치적 성향 분류 배제, 임명·선출 몫 및 공식 이력·과거 탄핵심판 참여 사실만 기재)
 */
export const JUSTICES: JusticeProfile[] = [
  {
    id: 'kim-sang-hwan',
    name: '김상환',
    title: '헌법재판소장',
    quota: '대통령 지명',
    nominatedBy: '이재명 대통령 지명·임명',
    appointedDate: '2025. 7. 23.',
    caseRole: '재판장 (헌재소장)',
    careerNote: '전 대법관 · 전 법원행정처장 (사법연수원 20기)',
    pastImpeachmentRecord: '조지호 전 경찰청장 탄핵(전원일치 인용) 참여',
  },
  {
    id: 'kim-hyung-du',
    name: '김형두',
    title: '헌법재판관',
    quota: '대법원장 지명',
    nominatedBy: '김명수 전 대법원장 지명',
    appointedDate: '2023. 3. 31.',
    careerNote: '전 법원행정처 차장 · 서울고법 부장판사 (19기)',
    pastImpeachmentRecord: '윤석열 인용 · 이진숙 기각 · 조지호 인용',
  },
  {
    id: 'jung-jung-mi',
    name: '정정미',
    title: '헌법재판관',
    quota: '대법원장 지명',
    nominatedBy: '김명수 전 대법원장 지명',
    appointedDate: '2023. 4. 17.',
    careerNote: '전 대전고등법원 판사 · 대전지법 부장판사 (25기)',
    pastImpeachmentRecord: '윤석열 인용 · 이진숙 인용 · 조지호 인용',
  },
  {
    id: 'jeong-hyeong-sik',
    name: '정형식',
    title: '헌법재판관',
    quota: '대통령 지명',
    nominatedBy: '윤석열 전 대통령 지명·임명',
    appointedDate: '2023. 12. 18.',
    caseRole: '수명재판관 (절차·증거 정리)',
    careerNote: '전 대전고등법원장 · 서울회생법원장 (17기)',
    pastImpeachmentRecord: '윤석열 인용 · 한덕수 각하 · 이진숙 기각 · 조지호 인용',
  },
  {
    id: 'kim-bok-hyeong',
    name: '김복형',
    title: '헌법재판관',
    quota: '대법원장 지명',
    nominatedBy: '조희대 대법원장 지명',
    appointedDate: '2024. 9. 21.',
    careerNote: '전 서울고등법원 부장판사 (24기)',
    pastImpeachmentRecord: '윤석열 인용 · 한덕수 기각 · 이진숙 기각 · 조지호 인용',
  },
  {
    id: 'jo-han-chang',
    name: '조한창',
    title: '헌법재판관',
    quota: '국회 선출',
    nominatedBy: '국회 선출 (국민의힘 추천)',
    appointedDate: '2025. 1. 1.',
    careerNote: '전 서울행정법원장 · 대법원 선임재판연구관 (18기)',
    pastImpeachmentRecord: '윤석열 인용 · 한덕수 각하 · 이진숙 기각 · 조지호 인용',
  },
  {
    id: 'jeong-gye-seon',
    name: '정계선',
    title: '헌법재판관',
    quota: '국회 선출',
    nominatedBy: '국회 선출 (더불어민주당 추천)',
    appointedDate: '2025. 1. 1.',
    caseRole: '주심 · 수명재판관 (쟁점 정리)',
    careerNote: '전 서울서부지방법원장 · 서울중앙지법 부장판사 (27기)',
    pastImpeachmentRecord: '윤석열 인용 · 한덕수 인용 · 조지호 인용',
  },
  {
    id: 'ma-eun-hyeok',
    name: '마은혁',
    title: '헌법재판관',
    quota: '국회 선출',
    nominatedBy: '국회 선출 (더불어민주당 추천)',
    appointedDate: '2025. 4. 9.',
    careerNote: '전 서울서부지방법원 부장판사 (29기)',
    pastImpeachmentRecord: '조지호 전 경찰청장 탄핵(전원일치 인용) 참여',
  },
  {
    id: 'oh-yeong-jun',
    name: '오영준',
    title: '헌법재판관',
    quota: '대통령 지명',
    nominatedBy: '이재명 대통령 지명·임명',
    appointedDate: '2025. 7. 23.',
    careerNote: '전 서울고법 부장판사 · 대법원 수석재판연구관 (23기)',
    pastImpeachmentRecord: '조지호 전 경찰청장 탄핵(전원일치 인용) 참여',
  },
];

export const QUORUM_EXPLAINER = {
  constitutionalBasis: '헌법 제113조 제1항 · 헌법재판소법 제23조 제2항',
  ruleSummary:
    '탄핵의 결정(파면 인용)에는 재판관 6인 이상의 찬성이 필요합니다. 9인 전원재판부 기준 4인 이상이 기각 또는 각하 의견을 내면 탄핵청구는 인용되지 않습니다.',
  disclaimer:
    '이 시뮬레이터는 특정 재판관의 결론을 예단하지 않으며, 헌법상 6인 인용 정족수와 각하·기각·인용 의견 조합의 제도적 구조를 이해하기 위한 체험 도구입니다.',
};
