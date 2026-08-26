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
 * 근거: ax-portpolio-review/.profile-review/ (project-ranking.md, ax-narrative.md)
 */

export const brand = {
  name: '오재욱',
  role: 'AX Engineer',
  tagline: '현장의 문제를 찾고, AI가 풀 부분과 코드가 책임질 부분을 나눕니다.',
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
  eyebrow: 'AX Engineer · 문제 정의부터 구현까지',
  headline: ['현장의 문제를 찾고,', 'AI와 코드의 몫을 나눕니다.'],
  sub: '판단이 필요한 곳엔 AI를 두고, 틀리면 안 되는 곳엔 코드를 둡니다. 어디를 어느 쪽에 맡길지가 설계의 전부입니다.',
  primaryCta: { label: '프로젝트 보기', target: 'cases' },
  secondaryCta: { label: '어떻게 일하는지', target: 'approach' },
  /** Hero 우측 다이어그램 — "AI 출력을 코드가 다시 판정한다"는 구조 자체를 그린다 */
  workflowCaption: 'AI가 해석하고, 코드가 다시 판정합니다.',
  workflow: [
    { id: 'input', label: '입력', icon: 'mail' },
    { id: 'llm', label: 'AI 해석', icon: 'sparkles' },
    { id: 'guard', label: '코드 판정', icon: 'listChecks' },
    { id: 'human', label: '사람 확인', icon: 'send' },
    { id: 'done', label: '확정', icon: 'check' },
  ],
};

export const problem = {
  eyebrow: '관점',
  headline: ['대부분의 AI 프로젝트는', 'AI 때문에 실패하지 않습니다.'],
  body: '문제를 잘못 정의했기 때문입니다. AI에게 일을 넘기면 판단 기준도 같이 넘어가는데, 그 기준이 틀렸으면 AI도 똑같이 틀립니다. 저는 그 기준부터 확인합니다.',
};

export const approach = {
  eyebrow: '역량',
  headline: '기술을 늘리기보다, AI와 코드의 경계를 정합니다.',
  cards: [
    {
      id: 'boundary',
      icon: 'search',
      title: '문제 발견',
      lead: '만들기 전에 실제로 문제가 있는지 확인합니다.',
      detail:
        '업무를 지켜보고 무엇이 반복해서 틀리는지부터 봅니다. 보건소 상담에서 발견한 두 가지 오류, 자소서에서 근거 없이 채워지는 문장처럼 — 있을 법한 문제가 아니라 실제로 관찰한 문제에서 시작합니다.',
    },
    {
      id: 'verify',
      icon: 'flaskConical',
      title: 'AI·코드 역할 설계',
      lead: '자연어 판단은 AI, 확정은 코드.',
      detail:
        '규칙으로 못 푸는 것만 AI에 맡기고, 틀리면 피해가 큰 판정은 코드가 확정합니다. 7개 프로젝트 중 6개에 AI 출력을 코드가 다시 확인하는 단계를 뒀습니다.',
    },
    {
      id: 'subtract',
      icon: 'hardHat',
      title: '실측으로 검증',
      lead: '한 번 잘 나온 결과를 성적표로 쓰지 않습니다.',
      detail:
        'AI가 개입하는 부분은 여러 번 돌려 분포로 확인하고, 코드가 강제하는 부분은 최악의 입력을 직접 넣어 결정적으로 확인합니다. 측정할 수 없는 지표는 만들지 않습니다.',
    },
  ],
};

export const process = {
  eyebrow: '과정',
  headline: '문제를 시스템으로 바꾸는 네 단계',
  sub: '어느 프로젝트든 이 순서를 건너뛰지 않습니다.',
  steps: [
    {
      no: '01',
      title: '발견 (Find)',
      lead: '무엇이 조용히 실패하는지 봅니다.',
      detail:
        '에러 없이 죽어 있는 기능, 로그만 남기고 통과하는 가드, 문법 오류가 안 나서 통과처럼 보이는 위반 — 겉으로 안 드러나는 실패를 먼저 찾습니다.',
    },
    {
      no: '02',
      title: '정의 (Define)',
      lead: '무엇을 어떤 기준으로 판정할지 씁니다.',
      detail:
        '"자동화하자"로 끝내지 않고 판정 기준을 문장으로 씁니다. AI에게 넘기면 같이 넘어갈 실수까지 그 기준에 포함시킵니다.',
    },
    {
      no: '03',
      title: '구축 (Build)',
      lead: 'AI와 코드와 사람의 몫을 나눠 만듭니다.',
      detail:
        '규칙으로 못 푸는 것만 AI에, 틀리면 안 되는 판정은 코드에, 확인이 필요한 것은 사람에게 남깁니다.',
    },
    {
      no: '04',
      title: '검증 (Verify)',
      lead: '잠근 부분을 따로 시험합니다.',
      detail:
        'AI가 낼 수 있는 최악의 출력을 직접 주입해 코드가 막는지 확인하고, 이 검증이 증명하지 못하는 범위까지 문서에 적습니다.',
    },
  ],
  cta: { label: '실제 프로젝트로 보기', target: 'cases' },
};

export const cases = {
  eyebrow: '프로젝트',
  headline: '무엇을 어떻게 풀었는가',
  sub: '기술이 아니라 문제로 읽어주세요. 카드를 누르면 정의부터 한계까지 전 과정을 볼 수 있습니다.',
  cta: { label: 'GitHub에서 전체 보기', target: 'contact' },
  otherLabel: '그 외 작업',
};

/**
 * 프로젝트 간 연결 — 세 프로젝트가 실제로 이어진 순서다(지어낸 서사 아님).
 * ALF에서 떨어진 원인을 Forge로 방법론화하고, Healthcare에서 실제 도메인에
 * 적용했다. 근거: ax-narrative.md, FIXLOG.md.
 */
export const journey = {
  eyebrow: '연결',
  headline: '세 프로젝트는 이렇게 이어집니다',
  steps: [
    {
      tag: '실패',
      title: '코드 규칙 검사기',
      detail: 'AI 과제 공모 본선에서 탈락. 원인을 판정 구조 문제로 특정했습니다.',
      projectId: 'ax-methodology',
    },
    {
      tag: '방법론화',
      title: 'AX 문제 발굴 방법론',
      detail: '판정자를 저작자에게서 분리하는 게이트를 코드로 만들었습니다.',
      projectId: 'ax-methodology',
    },
    {
      tag: '실제 적용',
      title: '보건소 상담 AI',
      detail: '실제 도메인 업무에서 AI·코드·사람의 경계를 설계했습니다.',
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
  headline: '무엇을 하다가 AX로 왔는가',
  items: [
    {
      id: 'health-center',
      org: '하남시 보건소 만성질환팀',
      role: '의료비 지원 상담원',
      period: '',
      axNote: '전화 상담 중 반복되던 오류 두 가지를 관찰 — 이후 보건소 상담 AI 프로젝트로 이어짐',
    },
    {
      id: 'ax-challenge',
      org: 'AI 인재전쟁',
      role: '참가자',
      period: '',
      axNote: '예선 5,300여 명 중 상위 약 10% 선정, 본선 탈락 — 탈락 원인 분석이 AX 방법론 프로젝트로 이어짐',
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
    '문제 정의부터 구현·검증까지 직접 다룹니다. 만든 것보다 되돌린 것과 안 만든 것을 더 정확히 설명할 수 있습니다.',
  ],
  github: 'https://github.com/jaeuk-oh',
};

export const contact = {
  eyebrow: '연락',
  headline: '문제를 어떻게 정의했는지부터 이야기하고 싶습니다.',
  body: '프로젝트의 코드·커밋·테스트는 전부 공개돼 있어 바로 확인하실 수 있습니다. 궁금한 부분이 있으면 어디든 열어보셔도 됩니다.',
  email: 'tony66@whatonsolve.com',
  kakao: 'https://open.kakao.com/o/sdMx0Cxi',
  github: 'https://github.com/jaeuk-oh',
};
