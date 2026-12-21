/**
 * 포트폴리오의 모든 카피가 모이는 단일 지점.
 *
 * 정직성 규칙 — 반드시 지킬 것:
 *   1. 측정하지 않은 수치를 쓰지 않는다. 사용자 수·개선율·정확도 전부 해당.
 *   2. "배포했다 / 실제로 쓰인다"고 쓰지 않는다. 전부 개인 프로젝트이고 실사용자가 없다.
 *      단, 이 사실을 페이지에서 먼저 꺼내 사과하지도 않는다. 물으면 답한다.
 *   3. 목표 / 구현한 것 / 테스트 결과 / 실사용자 성과는 서로 다른 층이다. 섞지 않는다.
 *
 * 카피 원칙 (2026-08-26 정정):
 *   같은 은유를 여러 섹션에 복사해 반복하지 않는다. 한 섹션은 한 번만 말한다.
 *   "~가 아니라 ~로 다시 정의했다" 같은 틀을 프로젝트마다 똑같이 반복하지 않는다.
 *   지어낸 합성어("판단 경계"류)를 쓰지 않는다 — 실제로 말할 때 쓰는 단어로 쓴다.
 *
 * 카피 원칙 (2026-12-06 추가):
 *   "몫을 나눈다", "판단이 필요한 곳에 AI를 둔다"처럼 그럴듯하지만 무슨 일을 하는지
 *   안 보이는 문장을 쓰지 않는다. 철학 대신 실제로 한 일(무엇을 봤고, 무엇을 만들었고,
 *   어떻게 확인했는지)을 쓴다. 상투어(문제 정의·고도화·최적화·혁신·인사이트 등)는 피한다.
 *   예시는 반드시 projects.js에 적힌 사실에서만 가져온다.
 *
 * 형식 원칙 (2026-12-21 추가):
 *   줄글 문단을 쓰지 않는다. 라벨(상황·문제·한 일·결과 등) + 한 줄짜리 항목으로 쓴다.
 *   한 항목은 한 문장, 가능하면 40자 안팎.
 *
 * 근거: ax-portpolio-review/.profile-review/ (project-ranking.md, ax-narrative.md)
 */

export const brand = {
  name: '오재욱',
  role: 'AX Engineer',
  tagline: '반복되는 업무에서 문제를 찾아, 직접 작동하는 도구로 만듭니다.',
};

export const nav = {
  links: [
    { id: 'problem', label: '관점' },
    { id: 'approach', label: '역량' },
    { id: 'cases', label: '프로젝트' },
    { id: 'experience', label: '경력' },
    { id: 'contact', label: '연락' },
  ],
  cta: { label: '연락하기', target: 'contact' },
};

export const hero = {
  eyebrow: 'AX Engineer · 기획부터 구현, 테스트까지',
  headline: ['반복되는 업무에서 문제를 찾아,', '직접 작동하는 도구로 만듭니다.'],
  /** 줄글 대신 라벨 + 한 줄 */
  points: [
    { k: '출발점', v: '보건소 상담 실수, 매일 손으로 하던 신문 스크랩 — 직접 겪은 일' },
    { k: 'AI', v: '형식 없는 말과 글을 읽는 데만 사용' },
    { k: '코드', v: '틀리면 안 되는 판정은 코드가 한 번 더 확인' },
  ],
  primaryCta: { label: '프로젝트 보기', target: 'cases' },
  secondaryCta: { label: '어떻게 일하는지', target: 'approach' },
  /** Hero 우측 다이어그램 — "AI 출력을 코드가 다시 확인한다"는 구조 자체를 그린다 */
  workflowCaption: 'AI가 읽어낸 결과를 코드가 한 번 더 확인합니다.',
  workflow: [
    { id: 'input', label: '입력', icon: 'mail' },
    { id: 'llm', label: 'AI 해석', icon: 'sparkles' },
    { id: 'guard', label: '코드 검사', icon: 'listChecks' },
    { id: 'human', label: '사람 확인', icon: 'send' },
    { id: 'done', label: '확정', icon: 'check' },
  ],
};

export const problem = {
  eyebrow: '관점',
  headline: ['같은 실수가 반복되면,', '그 실수가 생기는 자리부터 찾습니다.'],
  points: [
    { k: '상황', v: '보건소 의료비 지원 전화 상담' },
    { k: '문제', v: '자격 안 되는 분께 "될 것 같다"고 안내 · 서류로만 알 수 있는 소득·재산을 통화 중에 판단' },
    { k: '원인', v: '세 정책의 기준이 여러 조항에 흩어져, 통화 중 한 번에 대조하기 어려움' },
    { k: '그래서', v: 'AI에 맡기기 전에, 실수가 어디서 왜 생기는지부터 확인' },
  ],
};

export const approach = {
  eyebrow: '역량',
  headline: '겪어 본 일에서 출발해, 만들고, 직접 돌려 봅니다.',
  cards: [
    {
      id: 'boundary',
      icon: 'search',
      title: '문제 발견',
      lead: '직접 해 본 일에서 시작합니다.',
      points: [
        '보건소 상담에서 반복된 안내 오류 2가지',
        '취업 준비 중 매일 하던 경제신문 스크랩',
        '만들기 전, 불편이 생기는 단계부터 짚기',
      ],
    },
    {
      id: 'verify',
      icon: 'flaskConical',
      title: 'AI 활용',
      lead: '규칙으로 안 되는 일만 AI에 맡깁니다.',
      points: [
        'AI: 시민의 말 이해, 영수증 판독, 스크랩 양식 채우기',
        '코드: 자격 판정, 재고 집계',
        '7개 중 6개 프로젝트에 AI 결과 재확인 단계',
      ],
    },
    {
      id: 'subtract',
      icon: 'hardHat',
      title: '테스트 및 검증',
      lead: '한 번 잘 나온 결과로 끝내지 않습니다.',
      points: [
        'AI 부분: 같은 입력 반복 실행, 편차 확인',
        '코드 부분: 최악의 AI 출력을 넣어 차단 확인',
        '측정 못 한 수치는 쓰지 않음',
      ],
    },
  ],
};

export const process = {
  eyebrow: '과정',
  headline: '일하는 순서',
  sub: '대부분의 프로젝트가 이 네 단계를 거쳤습니다.',
  steps: [
    {
      no: '01',
      title: '문제 찾기',
      lead: '불편하거나 자꾸 틀리는 곳을 찾습니다.',
      example: '에러 없이 꺼져 있던 알림, 문서엔 있는데 코드엔 없던 재시도 로직',
    },
    {
      no: '02',
      title: '원인 파악하기',
      lead: '일이 흘러가는 순서를 따라가 봅니다.',
      example: '스크랩이 느린 이유 = 홍보성 기사 → 순위에서 큰 감점',
    },
    {
      no: '03',
      title: '도구 만들기',
      lead: 'AI · 코드 · 사람의 역할을 나눈 뒤 만듭니다.',
      example: '상담 문구는 AI, 조건 상태는 코드, 소득·재산은 대면 담당자',
    },
    {
      no: '04',
      title: '테스트하고 개선하기',
      lead: '직접 돌려 보고, 고친 결함은 테스트로 남깁니다.',
      example: '자소서 검증기: 실계정 2회 완주 → 버그 11곳 · 권한 우회 2건 수정',
    },
  ],
  cta: { label: '실제 프로젝트로 보기', target: 'cases' },
};

export const cases = {
  eyebrow: '프로젝트',
  headline: '직접 만든 것들',
  sub: '카드를 누르면 문제 → 한 일 → 결과와 한계를 볼 수 있습니다.',
  cta: { label: 'GitHub에서 전체 보기', target: 'contact' },
  otherLabel: '그 외 작업',
};

/**
 * 프로젝트 간 연결 — 세 프로젝트를 거치며 "만든 것을 어떻게 확인하는가"가 바뀐 순서다.
 * "탈락했으니 이렇게 됐다"는 인과로 쓰지 않는다. 각 단계에서 실제로 한 일만 적는다.
 * 근거: ax-narrative.md, FIXLOG.md.
 * 주의: Forge의 게이트는 프롬프트 수준 규율이지 코드로 강제되지 않는다(projects.js outcome).
 *       방법론으로 새 과제를 처음부터 수행한 적도 없으므로 "방법론을 적용했다"고 쓰지 않는다.
 */
export const journey = {
  eyebrow: '연결',
  headline: '세 프로젝트를 거치며 확인하는 방식이 바뀌었습니다',
  steps: [
    {
      tag: '혼자 평가',
      title: '코드 규칙 검사기',
      detail: '예선 통과, 본선 탈락. 과제 선정과 평가를 혼자 했음',
      projectId: 'ax-methodology',
    },
    {
      tag: '평가 분리',
      title: 'AX 문제 발굴 방법론',
      detail: '다른 회사 AI 모델이 반대 입장에서 검토. 단, 프롬프트 규칙이라 강제는 안 됨',
      projectId: 'ax-methodology',
    },
    {
      tag: '코드로 확인',
      title: '보건소 상담 AI',
      detail: '전화로 확인 못 하는 항목은 코드가 미확인으로 고정. 테스트로 확인',
      projectId: 'healthcare-counseling',
    },
  ],
};

/**
 * 경력. period·role은 본인이 직접 채워 넣을 것 — 추측해서 채우지 않는다.
 * axNote만 이미 확인된 사실(FIXLOG.md, README) 기준으로 썼다.
 */
export const experience = {
  eyebrow: '경력',
  headline: '어떤 일을 거쳐 왔는지',
  items: [
    {
      id: 'health-center',
      org: '하남시 보건소 만성질환팀',
      role: '의료비 지원 상담원',
      period: '',
      axNote: '같은 안내 오류 2가지를 직접 겪음 → 보건소 상담 AI 프로젝트의 계기',
    },
    {
      id: 'ax-challenge',
      org: 'AI 인재전쟁',
      role: '참가자',
      period: '',
      axNote: '예선 5,300여 명 중 상위 약 10%, 본선 탈락 → AX 문제 발굴 방법론의 계기',
    },
    {
      id: 'kt-aivle',
      org: 'KT AIVLE School',
      role: '',
      period: '',
      // TODO(본인 확인 필요): 기간·역할·무엇을 배웠는지 채운 뒤 hidden을 지울 것. 추측해서 쓰지 않음.
      hidden: true,
      axNote: '',
    },
    {
      id: 'startup-edu',
      org: '창업교육',
      role: '',
      period: '',
      // TODO(본인 확인 필요): 기간·역할·무엇을 배웠는지 채운 뒤 hidden을 지울 것. 추측해서 쓰지 않음.
      hidden: true,
      axNote: '',
    },
  ],
  bioTitle: '혼자 끝까지 해 봐서, 뺀 것까지 이유를 설명할 수 있습니다',
  bio: [
    '이메일 알림 → 앱 안 알림함으로 바꾼 이유',
    '응답 시간(48초 vs 17초)을 재고 역할 분담을 바꾼 이유',
    '잴 방법이 없어 "자신감 지수"를 만들지 않은 이유',
  ],
  github: 'https://github.com/jaeuk-oh',
};

export const contact = {
  eyebrow: '연락',
  headline: '궁금한 프로젝트가 있다면 편하게 연락 주세요.',
  body: '코드·커밋·테스트는 모두 GitHub에 공개돼 있습니다. 왜 그렇게 만들었는지 직접 설명드리겠습니다.',
  email: 'tony66@whatonsolve.com',
  kakao: 'https://open.kakao.com/o/sdMx0Cxi',
  github: 'https://github.com/jaeuk-oh',
};
