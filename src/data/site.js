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
 * 근거: ax-portpolio-review/.profile-review/ (project-ranking.md, ax-narrative.md)
 */

export const brand = {
  name: '오재욱',
  role: 'AX Engineer',
  tagline: '현장의 불편을 찾아 AI와 코드로 직접 고칩니다.',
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
  eyebrow: 'AX Engineer · 문제 발견부터 구현·테스트까지',
  headline: ['현장의 불편을 찾아', 'AI와 코드로 직접 고칩니다.'],
  sub: '보건소 상담원으로 일하며 본 반복 실수, 매일 손으로 하던 신문 스크랩처럼 직접 겪은 문제를 골라 도구로 만들어 왔습니다. AI는 규칙으로 처리할 수 없는 부분에만 쓰고, 틀리면 안 되는 판정은 코드가 다시 확인하게 만듭니다.',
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
  headline: ['AI를 붙이기 전에,', '어디서 왜 틀리는지부터 봅니다.'],
  body: '보건소에서 의료비 지원 상담을 하면서, 같은 실수가 매번 비슷한 자리에서 반복되는 걸 봤습니다. 원인을 모른 채 그 일을 AI에 넘기면 AI도 같은 자리에서 틀립니다. 그래서 무엇을 만들지 정하기 전에, 실수가 어디서 왜 생기는지부터 확인합니다.',
};

export const approach = {
  eyebrow: '역량',
  headline: '불편한 지점을 찾고, 만들고, 직접 돌려 봅니다.',
  cards: [
    {
      id: 'boundary',
      icon: 'search',
      title: '문제 발견',
      lead: '만들기 전에 실제로 문제가 있는지 확인합니다.',
      detail:
        '직접 일하거나 매일 반복하던 작업에서 시작합니다. 보건소 전화 상담에서 반복되던 오류 두 가지, 취업 준비 중 매일 손으로 하던 경제신문 스크랩이 그렇게 프로젝트가 됐습니다.',
    },
    {
      id: 'verify',
      icon: 'flaskConical',
      title: 'AI는 필요한 곳에만',
      lead: '규칙으로 안 되는 일만 AI에 맡깁니다.',
      detail:
        '형식 없는 말을 알아듣거나 글을 만드는 일은 AI에 맡기고, 자격 판정처럼 틀리면 곤란한 결정은 코드로 처리합니다. 보건소 상담 AI와 자소서 검증기에는 AI 결과를 코드가 한 번 더 검사하는 단계가 있습니다.',
    },
    {
      id: 'subtract',
      icon: 'hardHat',
      title: '돌려 보고 확인',
      lead: '한 번 잘 나온 결과로 끝내지 않습니다.',
      detail:
        'AI가 들어간 부분은 여러 번 돌려 결과가 얼마나 달라지는지 봅니다. 코드로 막아 둔 부분은 AI가 낼 수 있는 가장 나쁜 출력을 일부러 넣어 정말 막히는지 테스트합니다. 잴 방법이 없는 숫자는 만들지 않습니다.',
    },
  ],
};

export const process = {
  eyebrow: '과정',
  headline: '일하는 순서',
  sub: '지금까지의 프로젝트는 대체로 이 네 단계를 거쳤습니다.',
  steps: [
    {
      no: '01',
      title: '발견',
      lead: '불편하거나 자꾸 틀리는 지점을 찾습니다.',
      detail:
        '에러 없이 꺼져 있던 알림 기능, 문서에는 있는데 구현은 없던 재시도 로직처럼 화면만 봐서는 모르는 문제도 함께 찾습니다.',
    },
    {
      no: '02',
      title: '원인 파악',
      lead: '왜 그런지, 일이 어떤 순서로 흘러가는지 봅니다.',
      detail:
        '보건소 상담의 실수는 정책이 어려워서가 아니라 판단 기준이 여러 조항에 흩어져 있어서 생겼습니다. 원인을 이렇게 적어 두면 무엇을 만들고 무엇을 안 만들지가 정해집니다.',
    },
    {
      no: '03',
      title: '만들기',
      lead: 'AI, 코드, 사람이 각각 할 일을 정하고 만듭니다.',
      detail:
        '규칙으로 안 되는 부분만 AI에 맡기고, 틀리면 안 되는 판정은 코드로, 서류나 대면 확인이 필요한 부분은 사람에게 남깁니다.',
    },
    {
      no: '04',
      title: '확인과 수정',
      lead: '실제로 돌려 보고 고칩니다.',
      detail:
        'AI가 낼 수 있는 가장 나쁜 출력을 일부러 넣어 코드가 막는지 확인합니다. 테스트로 확인하지 못한 부분은 숨기지 않고 문서에 적어 둡니다.',
    },
  ],
  cta: { label: '실제 프로젝트로 보기', target: 'cases' },
};

export const cases = {
  eyebrow: '프로젝트',
  headline: '직접 만든 것들',
  sub: '어떤 불편에서 시작했고, 무엇을 만들었고, 어디까지 확인했는지 적었습니다. 카드를 누르면 한계까지 포함한 전체 과정을 볼 수 있습니다.',
  cta: { label: 'GitHub에서 전체 보기', target: 'contact' },
  otherLabel: '그 외 작업',
};

/**
 * 프로젝트 간 연결 — 세 프로젝트가 실제로 이어진 순서다(지어낸 서사 아님).
 * ALF에서 떨어진 원인을 Forge로 정리했고, 같은 교훈을 Healthcare에 가져갔다.
 * 근거: ax-narrative.md, FIXLOG.md.
 * 주의: Forge의 게이트는 프롬프트 수준 규율이지 코드로 강제되지 않는다(projects.js outcome).
 *       방법론으로 새 과제를 처음부터 수행한 적도 없으므로 "방법론을 적용했다"고 쓰지 않는다.
 */
export const journey = {
  eyebrow: '연결',
  headline: '세 프로젝트는 이렇게 이어집니다',
  steps: [
    {
      tag: '탈락',
      title: '코드 규칙 검사기',
      detail: '예선 상위 약 10%였지만 본선 진출에는 못 미쳤습니다. 현장에서 확인한 문제가 아니라 문서에서 찾은 문제를 고른 게 가장 큰 원인이었습니다.',
      projectId: 'ax-methodology',
    },
    {
      tag: '정리',
      title: 'AX 문제 발굴 방법론',
      detail: '문제를 고르고 검증하는 절차를 단계별로 만들고, 후보 평가는 다른 AI 모델에 맡겼습니다.',
      projectId: 'ax-methodology',
    },
    {
      tag: '적용',
      title: '보건소 상담 AI',
      detail: '다음 프로젝트는 제가 보건소에서 직접 겪은 문제에서 시작했습니다. AI가 내놓은 판단은 코드가 다시 확인하게 만들었습니다.',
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
      axNote: '전화 상담에서 같은 오류 두 가지가 반복되는 것을 직접 봄 — 보건소 상담 AI 프로젝트의 출발점',
    },
    {
      id: 'ax-challenge',
      org: 'AI 인재전쟁',
      role: '참가자',
      period: '',
      axNote: '예선 5,300여 명 중 상위 약 10%로 "AI 인재" 선정, 본선(60명) 진출 실패 — 원인을 따져 본 것이 AX 방법론 프로젝트로 이어짐',
    },
    {
      id: 'kt-aivle',
      org: 'KT AIVLE School',
      role: '',
      period: '',
      // TODO(본인 수정 필요): 기간·역할·무엇을 배웠는지 채울 것. 추측해서 쓰지 않음.
      axNote: '(내용 채우는 중)',
    },
    {
      id: 'startup-edu',
      org: '창업교육',
      role: '',
      period: '',
      // TODO(본인 수정 필요): 기간·역할·무엇을 배웠는지 채울 것. 추측해서 쓰지 않음.
      axNote: '(내용 채우는 중)',
    },
  ],
  bio: [
    '문제를 찾는 것부터 만들고 테스트하는 것까지 혼자 해 왔습니다. 만든 기능뿐 아니라, 만들었다가 되돌린 것과 일부러 안 만든 것도 이유와 함께 설명할 수 있습니다.',
  ],
  github: 'https://github.com/jaeuk-oh',
};

export const contact = {
  eyebrow: '연락',
  headline: '궁금한 프로젝트가 있다면 편하게 연락 주세요.',
  body: '프로젝트 코드와 커밋, 테스트는 모두 GitHub에 공개돼 있습니다. 어떤 불편에서 시작했는지, 왜 그렇게 만들었는지 직접 설명드리겠습니다.',
  email: 'tony66@whatonsolve.com',
  kakao: 'https://open.kakao.com/o/sdMx0Cxi',
  github: 'https://github.com/jaeuk-oh',
};
