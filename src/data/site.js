/**
 * 포트폴리오의 모든 카피가 모이는 단일 지점.
 *
 * 정직성 규칙 — 반드시 지킬 것:
 *   1. 측정하지 않은 수치를 쓰지 않는다. 사용자 수·개선율·정확도 전부 해당.
 *   2. "배포했다 / 실제로 쓰인다"고 쓰지 않는다. 전부 개인 프로젝트이고 실사용자가 없다.
 *      단, 이 사실을 페이지에서 먼저 꺼내 사과하지도 않는다. 물으면 답한다.
 *   3. 목표 / 구현한 것 / 테스트 결과 / 실사용자 성과는 서로 다른 층이다. 섞지 않는다.
 *
 * 근거: ax-portpolio-review/.profile-review/ (project-ranking.md, ax-narrative.md)
 */

export const brand = {
  name: '오재욱',
  role: 'AX Engineer',
  tagline: 'AI가 사람의 실수를 물려받는 지점을 찾아, 코드로 잠급니다.',
};

export const nav = {
  links: [
    { id: 'problem', label: '관점' },
    { id: 'approach', label: '방식' },
    { id: 'process', label: '과정' },
    { id: 'cases', label: '프로젝트' },
    { id: 'about', label: '소개' },
  ],
  cta: { label: '연락하기', target: 'contact' },
};

export const hero = {
  eyebrow: 'AX Engineer · 문제 정의부터 구현까지',
  headline: ['AI가 사람의 실수를', '물려받는 지점을 잠급니다.'],
  sub: '자동화할 것과 잠글 것을 먼저 가릅니다. 판단이 필요한 곳엔 AI를, 틀리면 안 되는 곳엔 코드를 둡니다.',
  primaryCta: { label: '프로젝트 보기', target: 'cases' },
  secondaryCta: { label: '어떻게 일하는지', target: 'approach' },
  /** Hero 우측 다이어그램 — "AI 출력을 코드가 다시 판정한다"는 구조 자체를 그린다 */
  workflowCaption: 'AI가 해석하고, 코드가 다시 판정합니다. 틀리면 안 되는 항목은 사람 확인 전까지 잠깁니다.',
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
  body: '문제를 잘못 정의했기 때문입니다. 그리고 AI에게 일을 넘기면, 사람이 하던 실수도 같이 넘어갑니다. 저는 그 지점을 먼저 찾습니다.',
  steps: [
    { label: '관찰', detail: '업무에서 무엇이 조용히 실패하는가' },
    { label: '정의', detail: 'AI가 물려받을 실수까지 포함해 다시 쓴다' },
    { label: '경계', detail: 'AI에 맡길 것과 코드로 잠글 것을 가른다' },
    { label: '검증', detail: '잠근 것은 결정적으로, 맡긴 것은 분포로 확인한다' },
    { label: '기록', detail: '안 만든 것과 못 한 것도 남긴다' },
  ],
};

export const approach = {
  eyebrow: '방식',
  headline: '기술을 늘리는 쪽이 아니라, AI를 어디에 가둘지 정하는 쪽으로 일합니다.',
  cards: [
    {
      id: 'boundary',
      icon: 'search',
      title: '판단 경계 설계',
      lead: '해석은 AI, 판정은 코드.',
      detail:
        '자연어 이해처럼 규칙으로 못 푸는 것만 AI에 맡기고, 틀리면 피해가 큰 판정은 코드가 확정합니다. 7개 프로젝트 중 6개에 AI 출력을 코드가 다시 판정하는 층을 뒀습니다.',
    },
    {
      id: 'verify',
      icon: 'flaskConical',
      title: '층을 나눈 검증',
      lead: '확률적인 것과 결정적인 것을 따로 잽니다.',
      detail:
        'AI가 개입하는 층은 여러 번 돌려 분포로 보고, 코드가 강제하는 층은 최악의 출력을 직접 주입해 결정적으로 확인합니다. 한 번 잘 나온 결과를 성적표로 쓰지 않습니다.',
    },
    {
      id: 'subtract',
      icon: 'hardHat',
      title: '빼는 방향의 설계',
      lead: '측정할 수 없는 것은 만들지 않습니다.',
      detail:
        'LangChain·청킹·지도 기능을 각각 이유와 함께 제거했고, 정직하게 측정할 방법이 없던 지표는 구현하지 않고 그 판단을 코드에 남겼습니다.',
    },
  ],
};

export const process = {
  eyebrow: '과정',
  headline: '문제를 시스템으로 바꾸는 다섯 단계',
  sub: '순서를 건너뛰지 않는 것이 제가 지키는 유일한 원칙입니다.',
  steps: [
    {
      no: '01',
      title: '관찰',
      lead: '무엇이 조용히 실패하는지 봅니다.',
      detail:
        '에러 없이 죽어 있는 기능, 로그만 남기고 통과하는 가드, 문법 오류가 안 나서 통과처럼 보이는 위반 — 겉으로 드러나지 않는 실패를 먼저 찾습니다.',
    },
    {
      no: '02',
      title: '정의',
      lead: '문제를 다시 씁니다.',
      detail:
        '"자동화하자"가 아니라 "무엇을 어떤 기준으로 판정할 것인가"로 바꿉니다. AI에게 넘기면 같이 넘어갈 실수까지 정의에 포함합니다.',
    },
    {
      no: '03',
      title: '경계',
      lead: 'AI와 코드와 사람의 몫을 가릅니다.',
      detail:
        '규칙으로 못 푸는 것만 AI에, 틀리면 안 되는 판정은 코드에, 확인이 필요한 것은 사람에게 남깁니다. 이 경계가 곧 설계입니다.',
    },
    {
      no: '04',
      title: '검증',
      lead: '잠근 것을 따로 시험합니다.',
      detail:
        '가드레일에는 AI가 낼 수 있는 최악의 출력을 주입해 결정적으로 확인하고, 그 하네스가 증명하지 못하는 범위까지 문서에 적습니다.',
    },
    {
      no: '05',
      title: '기록',
      lead: '한계를 먼저 적습니다.',
      detail:
        '되돌린 결정, 안 만든 기능, 아직 못 한 것을 남깁니다. 불리한 사실이 먼저 보이지 않으면 나머지도 믿을 수 없습니다.',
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

export const about = {
  eyebrow: '소개',
  name: '오재욱',
  role: 'AX Engineer',
  bio: [
    '보건소 상담 업무를 지켜보며 "AI에게 맡기면 사람이 하던 실수도 같이 넘어간다"는 것을 문제로 잡은 뒤, 그 지점을 코드로 잠그는 방식으로 일해 왔습니다.',
    '문제 정의부터 구현·검증까지 직접 다룹니다. 만든 것보다 되돌린 것과 안 만든 것을 더 정확히 설명할 수 있습니다.',
  ],
  github: 'https://github.com/jaeuk-oh',
};

export const contact = {
  eyebrow: '연락',
  headline: '문제를 어떻게 정의했는지부터 이야기하고 싶습니다.',
  body: '프로젝트의 코드·커밋·테스트는 전부 공개돼 있어 바로 확인하실 수 있습니다. 궁금한 부분이 있으면 어디든 열어보셔도 됩니다.',
  ctaLabel: '메일 보내기',
  email: 'tony66@whatonsolve.com',
  kakao: 'https://open.kakao.com/o/sdMx0Cxi',
  github: 'https://github.com/jaeuk-oh',
  /** 개인 포트폴리오에는 상담 폼을 두지 않는다. 비우면 메일·GitHub 버튼으로 폴백된다. */
  tallyFormId: '',
};
