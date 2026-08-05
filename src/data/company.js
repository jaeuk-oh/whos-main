/**
 * 회사 랜딩의 모든 카피가 모이는 단일 지점.
 * 회사명이 확정되면 brand.name 한 줄만 교체하면 전체에 반영된다.
 *
 * 카피 원칙 (기획서 19번):
 *   표면 카피에는 특정 모델명·기술 스택을 노출하지 않는다.
 *   문제 / 성과 / 신뢰만 이야기한다.
 */

export const brand = {
  name: 'WhatOnSolve',
  slogan: '현장의 비효율을 찾고,\n스스로 돌아가는 시스템을 만듭니다.',
  positioning: 'AI를 판매하지 않습니다. 문제를 정의하고 해결하는 방법을 제공합니다.',
};

export const nav = {
  links: [
    { id: 'problem', label: '문제' },
    { id: 'process', label: '프로세스' },
    { id: 'services', label: '서비스' },
    { id: 'cases', label: '사례' },
    { id: 'faq', label: 'FAQ' },
  ],
  cta: { label: '무료 상담하기', target: 'contact' },
};

export const hero = {
  eyebrow: '업무 진단부터 시스템 구축까지',
  headline: ['현장의 비효율을 찾고,', '스스로 돌아가는 시스템을 만듭니다.'],
  sub: '반복 업무부터 자동화까지. 소상공인부터 기업까지, 실제로 사용되는 업무 시스템을 설계합니다.',
  primaryCta: { label: '무료 상담하기', target: 'contact' },
  secondaryCta: { label: '사례 보기', target: 'cases' },
  /** Hero 우측 워크플로 다이어그램 노드 */
  workflow: [
    { id: 'mail', label: '메일', icon: 'mail' },
    { id: 'ai', label: '판단', icon: 'sparkles' },
    { id: 'task', label: '업무', icon: 'listChecks' },
    { id: 'notify', label: '공유', icon: 'send' },
    { id: 'done', label: '완료', icon: 'check' },
  ],
};

export const problem = {
  eyebrow: 'Problem',
  headline: ['대부분의 AI 프로젝트는', 'AI 때문에 실패하지 않습니다.'],
  body: '문제를 잘못 정의했기 때문입니다. 좋은 결과는 좋은 도구에서 시작되지 않습니다. 좋은 문제 정의에서 시작됩니다.',
  steps: [
    { label: '문제', detail: '현장에서 실제로 무엇이 막히는가' },
    { label: '정의', detail: '풀 수 있는 형태로 다시 쓴다' },
    { label: '검증', detail: '작게 만들어 효과를 먼저 본다' },
    { label: '시스템', detail: '검증된 것만 업무에 연결한다' },
    { label: '성과', detail: '사람이 손대지 않아도 돌아간다' },
  ],
};

export const whyUs = {
  eyebrow: 'Why Us',
  headline: '도구를 고르기 전에, 업무를 먼저 봅니다.',
  cards: [
    {
      id: 'problem-first',
      icon: 'search',
      title: '기술보다 문제',
      lead: 'AI보다 업무를 이해합니다.',
      detail:
        '무엇을 쓸지보다 무엇이 왜 비효율인지를 먼저 파악합니다. 도구를 정하는 건 그다음입니다.',
    },
    {
      id: 'validate',
      icon: 'flaskConical',
      title: '검증',
      lead: '작게 만들고 빠르게 검증합니다.',
      detail:
        '몇 달짜리 계획서 대신 몇 주 안에 동작하는 것을 만듭니다. 효과가 없으면 방향을 바꿉니다.',
    },
    {
      id: 'in-the-field',
      icon: 'hardHat',
      title: '실제 적용',
      lead: '현장에서 사용되는 시스템을 만듭니다.',
      detail:
        '데모로 끝나지 않도록 기존 업무 흐름과 담당자의 손에 맞춰 설계합니다.',
    },
  ],
};

export const process = {
  eyebrow: 'Process',
  headline: '문제를 시스템으로 바꾸는 다섯 단계',
  sub: '순서를 건너뛰지 않는 것이 우리가 지키는 유일한 원칙입니다.',
  steps: [
    {
      no: '01',
      title: '발견',
      lead: '현장을 이해합니다.',
      detail:
        '실제 업무를 따라가며 시간이 어디서 새는지 확인합니다. 담당자 인터뷰와 업무 관찰이 출발점입니다.',
    },
    {
      no: '02',
      title: '정의',
      lead: '문제를 구조화합니다.',
      detail:
        '"자동화하자"가 아니라 "무엇을 어떤 기준으로 처리할 것인가"로 바꿉니다. 대부분의 성패가 여기서 갈립니다.',
    },
    {
      no: '03',
      title: '검증',
      lead: '프로토타입으로 확인합니다.',
      detail:
        '비중이 가장 큰 한 갈래만 먼저 만들어 봅니다. 기대한 효과가 안 나오면 크게 벌리기 전에 방향을 바꿉니다.',
    },
    {
      no: '04',
      title: '구축',
      lead: '자동화를 연결합니다.',
      detail:
        '검증된 흐름을 기존 도구 위에 올립니다. 예외가 생겼을 때 사람이 개입할 지점까지 함께 설계합니다.',
    },
    {
      no: '05',
      title: '운영',
      lead: '지속적으로 개선합니다.',
      detail:
        '쓰이면서 드러나는 문제를 반영합니다. 담당자가 직접 조정할 수 있는 범위를 넓혀갑니다.',
    },
  ],
  cta: { label: '우리 업무도 진단받기', target: 'contact' },
};

export const services = {
  eyebrow: 'Services',
  headline: '진단에서 운영까지, 필요한 만큼만',
  sub: '전부 한 번에 하지 않습니다. 어디가 가장 아픈지부터 함께 정합니다.',
  items: [
    { id: 'diagnosis', icon: 'stethoscope', title: '업무 진단', detail: '어디서 시간이 새는지 찾아 우선순위를 정합니다.' },
    { id: 'automation', icon: 'zap', title: '업무 자동화', detail: '반복되는 수작업을 사람 손에서 떼어냅니다.' },
    { id: 'workflow', icon: 'gitBranch', title: 'Workflow 구축', detail: '흩어진 도구와 단계를 하나의 흐름으로 잇습니다.' },
    { id: 'agent', icon: 'bot', title: '업무 에이전트', detail: '판단이 필요한 일을 대신 처리하는 실무 도우미를 만듭니다.' },
    { id: 'document', icon: 'fileText', title: '문서 자동화', detail: '보고서·견적서·회신을 양식에 맞춰 자동으로 만듭니다.' },
    { id: 'analytics', icon: 'barChart3', title: '데이터 분석', detail: '쌓이기만 하던 데이터를 판단 근거로 바꿉니다.' },
    { id: 'internal', icon: 'building2', title: '사내 지식 검색', detail: '회사 자료를 찾아 답하는 내부 전용 도구를 만듭니다.' },
    { id: 'system', icon: 'layers', title: '업무 시스템 구축', detail: '진단부터 운영까지 하나의 시스템으로 완성합니다.' },
  ],
};

export const cases = {
  eyebrow: 'Case Studies',
  headline: '무엇을 어떻게 풀었는가',
  sub: '기술이 아니라 문제로 읽어주세요. 카드를 누르면 정의부터 성과까지 전 과정을 볼 수 있습니다.',
  cta: { label: '비슷한 사례 상담하기', target: 'contact' },
  otherLabel: '그 외 사례',
};

export const founder = {
  eyebrow: 'Who we are',
  name: '오재욱',
  role: '대표 · AX Engineer',
  bio: [
    '헬스케어·교육·개발 도메인에서 업무 시스템을 직접 설계하고 배포해 왔습니다.',
    '문제 정의부터 구축, 운영까지 전 과정을 직접 다룹니다. 만든 사람이 끝까지 책임집니다.',
  ],
  github: 'https://github.com/jaeuk-oh',
};

export const faq = {
  eyebrow: 'FAQ',
  headline: '자주 받는 질문',
  items: [
    {
      q: 'AI가 꼭 필요한가요?',
      a: '아니요. 진단해 보면 업무 순서만 바꿔도 해결되거나, 단순 자동화만으로 충분한 경우가 많습니다. AI가 필요 없다고 판단되면 그렇게 말씀드립니다.',
    },
    {
      q: '비용은 얼마인가요?',
      a: '문제 범위에 따라 달라집니다. 첫 진단은 무료이며, 진단 후 어디까지 자동화할지 함께 정하고 그 범위에 맞춰 산정합니다. 정하지 않은 범위에 비용이 붙는 일은 없습니다.',
    },
    {
      q: '얼마나 걸리나요?',
      a: '검증용 프로토타입은 보통 2~4주, 실제 업무에 올리는 구축은 범위에 따라 1~3개월입니다. 한 번에 전부 만들지 않고 단계별로 나눠 진행합니다.',
    },
    {
      q: '우리 회사도 가능한가요?',
      a: '직원이 한두 명인 곳도 가능합니다. 오히려 규모가 작을수록 반복 업무가 한 사람에게 몰려 있어 효과가 빨리 드러납니다.',
    },
    {
      q: '지금 쓰는 프로그램은 그대로 둬야 하는데요.',
      a: '기존 도구를 바꾸지 않는 것을 기본으로 합니다. 쓰시던 엑셀·메신저·그룹웨어 위에 자동화를 얹는 방식으로 설계합니다.',
    },
    {
      q: '만들어 놓고 저희가 못 다루면 어떡하죠?',
      a: '담당자가 직접 수정할 수 있는 범위를 정해 함께 인수인계합니다. 운영 단계에서 사용법과 조정 방법까지 전달하는 것이 기본 범위에 포함됩니다.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  headline: '현장의 문제를 함께 정의해드립니다.',
  body: '무엇을 자동화할지 미리 정해두지 않으셔도 됩니다. 어떤 업무가 반복되는지만 알려주시면, 그게 풀 수 있는 문제인지부터 함께 확인합니다.',
  ctaLabel: '무료 상담하기',
  email: 'tony66@whatonsolve.com',
  kakao: 'https://open.kakao.com/o/sdMx0Cxi',
  github: 'https://github.com/jaeuk-oh',
  /**
   * Tally 폼 ID. 값이 있으면 상담 폼이 임베드되고,
   * 비어 있으면 카카오톡·메일 버튼으로 자동 폴백한다.
   * 예: 'wAbCdE'  ->  https://tally.so/embed/wAbCdE
   */
  tallyFormId: 'BzYKk4',
};
