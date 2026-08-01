/**
 * 문제 해결 사례.
 *
 * 정직성 규칙 — 반드시 지킬 것:
 *  1. 이 사례들은 전부 자체 구축 프로젝트다. 수주한 고객 사례가 아니다.
 *     카피에서 고객사가 있었던 것처럼 암시하지 않는다. `kind`로 명시한다.
 *  2. `metrics`는 실제로 측정한 값이 있을 때만 채운다.
 *     비어 있으면 UI가 아예 렌더하지 않는다. 추정치를 넣지 않는다.
 *  3. 카드 표면과 서사에는 모델명·기술 용어를 쓰지 않는다.
 *     기술은 `stack`에만 두고 모달 하단 접힘 영역에서만 노출한다.
 *
 * 서사 구조 (기획서 11번): 문제 → 원인 → 문제 정의 → 검증 → 구축 → 성과
 */

/**
 * @typedef {Object} CaseStudy
 * @property {string}   id
 * @property {string}   title
 * @property {string}   domain      카드 배지
 * @property {string}   kind        '자체 구축 사례' 등 사례의 성격
 * @property {boolean}  featured
 * @property {string}   summary     카드 표면 한 줄
 * @property {string}   problem
 * @property {string}   cause
 * @property {string}   definition
 * @property {string}   validation
 * @property {string}   build
 * @property {string}   outcome
 * @property {{label: string, before?: string, after?: string}[]} metrics  실측값 전용. 없으면 빈 배열
 * @property {string[]} stack
 * @property {string}   githubUrl
 * @property {string}   demoUrl
 */

/** @type {CaseStudy[]} */
export const caseStudies = [
  {
    id: 'healthcare-counseling',
    title: '보건소 의료비 지원 상담',
    domain: '공공 · 헬스케어',
    kind: '자체 구축 사례',
    featured: true,
    summary: '전화를 받으며 정책 문서를 뒤지던 시간을 없앴습니다.',
    problem:
      '상담사가 시민의 전화를 받는 도중에 의료비 지원 정책 문서를 직접 찾아야 했습니다. 통화는 이어지는데 답을 찾는 데 시간이 걸리고, 담당자마다 안내 내용이 달라졌습니다.',
    cause:
      '정책이 어려워서가 아니었습니다. 지원 여부를 판단하는 기준이 여러 조항에 흩어져 있어 한 번에 놓고 볼 수 없는 구조였기 때문입니다. 소득 기준과 신청 방법이 서로 다른 자리에 있으면 사람도 기계도 조합을 놓칩니다.',
    definition:
      '"정책을 빨리 찾는 문제"가 아니라 "흩어진 기준을 한자리에 놓고 판단하는 문제"로 다시 정의했습니다. 검색 속도를 올리는 대신, 판단에 필요한 조건이 절대 떨어지지 않도록 하는 것을 목표로 삼았습니다.',
    validation:
      '자료를 잘게 나눠 저장하는 일반적인 방식과, 통째로 놓고 비교하는 방식을 나란히 두고 실제 상담 질문으로 답변을 대조했습니다. 조건이 여러 개 겹치는 질문에서 차이가 분명하게 갈렸습니다.',
    build:
      '판단 근거가 분리되지 않는 구조를 택하고, 안내문에 실제 조항 번호가 함께 나오도록 출력 형식을 고정했습니다. 상담사가 근거를 즉시 확인할 수 있습니다. 안내 마지막에는 인근 병원 추천까지 이어지도록 연결했습니다.',
    outcome:
      '상담 중 문서를 찾는 단계 자체가 사라졌습니다. 근거가 화면에 함께 표시되어 담당자별 안내 편차도 줄었습니다. 별도 교육 없이 쓸 수 있도록, 시스템이 먼저 말을 거는 방식으로 사용 흐름을 뒤집었습니다.',
    metrics: [],
    stack: ['FastAPI', 'Next.js', 'ChromaDB', 'OpenAI GPT-4o', 'Naver Maps API'],
    githubUrl: 'https://github.com/jaeuk-oh/healthcare_counseling',
    demoUrl: '',
  },
  {
    id: 'english-exam-maker',
    title: '영어 변형문제 제작',
    domain: '교육',
    kind: '자체 구축 사례',
    featured: true,
    summary: '밤새 만들던 시험지를 원문 입력에서 출력물까지 한 흐름으로 이었습니다.',
    problem:
      '수능·내신 변형문제는 유형마다 출제 규칙이 엄격합니다. 그런데 선생님이 원문을 읽고, 규칙에 맞춰 문제를 만들고, 한글 문서 양식까지 맞추는 일을 전부 손으로 했습니다.',
    cause:
      '문제를 만드는 일 자체보다 "지켜야 할 규칙"과 "정해진 출력 양식"이 병목이었습니다. 규칙은 담당자 머릿속에만 있고, 양식은 매번 처음부터 다시 맞춰야 했습니다.',
    definition:
      '"문제를 대신 만들어주는 문제"가 아니라 "출제 규칙을 어기지 않도록 강제하는 문제"로 정의했습니다. 초안을 뽑는 건 쉽지만, 쓸 수 없는 초안은 오히려 검수 시간을 늘립니다.',
    validation:
      '유형 5종의 출제 금지 조건을 목록으로 뽑아, 만들어진 문제가 그 조건을 어겼을 때 자동으로 걸러지는지부터 확인했습니다. 걸러지지 않는 조건은 규칙을 다시 썼습니다.',
    build:
      '원문을 텍스트·PDF·이미지 어느 형태로 넣어도 받도록 하고, 규칙 검사를 통과한 문제만 남겼습니다. 정답 번호가 한쪽에 몰리지 않도록 분산시키고, 최종 결과를 그대로 인쇄할 수 있는 한글 문서 파일로 내보냅니다.',
    outcome:
      '원문 입력에서 출력물까지 끊기는 지점이 없어졌습니다. 선생님이 하던 일이 "만들기"에서 "고르고 확인하기"로 바뀌었습니다.',
    metrics: [],
    stack: ['FastAPI', 'Next.js', 'SQLite', 'OpenAI GPT-4o', 'Vision API'],
    githubUrl: 'https://github.com/jaeuk-oh/English-Exam-Maker',
    demoUrl: '',
  },
  {
    id: 'code-mentoring',
    title: '학습자용 코드 리뷰 멘토링',
    domain: '교육 · 개발',
    kind: '자체 구축 사례',
    featured: true,
    summary: '"정답을 알려주지 않는다"를 약속이 아니라 구조로 강제했습니다.',
    problem:
      '코드 리뷰 도구가 고쳐진 코드를 바로 돌려주면, 학습자는 스스로 문제를 짚어내는 능력을 기르지 못합니다. 답을 받는 순간 생각할 이유가 사라집니다.',
    cause:
      '"정답 코드를 주지 말 것"은 지시문 한 줄로 부탁하는 순간 언제든 깨지는 종류의 요구사항이기 때문입니다. 매번 사람이 결과를 확인할 수도 없습니다.',
    definition:
      '"좋은 피드백을 만드는 문제"가 아니라 "정답을 주지 않는다는 원칙이 코드가 바뀐 뒤에도 유지되게 만드는 문제"로 정의했습니다. 품질보다 원칙의 내구성이 핵심이었습니다.',
    validation:
      '결과물에 코드 블록이 섞여 나오는지를 기계적으로 판별하고, 그 검사를 자동 테스트로 고정했습니다. 원칙이 깨지면 사람이 눈치채기 전에 테스트가 먼저 실패합니다.',
    build:
      '제출된 코드를 정적 분석으로 먼저 훑어 문제가 될 지점을 찾고, 그 지점에 대해 답 대신 유도 질문을 돌려줍니다. 외부 연동 키가 없어도 기본 동작은 그대로 유지되도록 분리했습니다.',
    outcome:
      '철학이 사람의 주의력이 아니라 테스트로 지켜집니다. 나중에 누가 코드를 고치더라도 원칙이 깨지는 순간 바로 드러납니다.',
    metrics: [],
    stack: ['Python 3.14', 'FastMCP 3.x', 'Anthropic SDK', 'Supabase', 'pytest'],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'product-review',
    title: '상품 리뷰 분석',
    domain: '커머스',
    kind: '자체 구축 사례',
    featured: false,
    summary: '수천 개 리뷰를 사람이 읽던 일을 하나의 흐름으로 만들었습니다.',
    problem:
      '리뷰를 모으고, 성격별로 나누고, 요약하고, 시사점을 뽑는 일이 전부 수작업이었습니다. 물량이 늘면 그대로 멈추는 구조였습니다.',
    cause:
      '단계마다 담당자의 판단이 끼어 있어 어느 한 곳도 떼어낼 수 없었습니다. 한 사람이 끝까지 붙잡고 있어야 결과가 나왔습니다.',
    definition:
      '"요약을 잘하는 문제"가 아니라 "수집부터 보고까지 사람이 중간에 붙잡지 않아도 이어지는 문제"로 정의했습니다.',
    validation:
      '한 상품을 대상으로 수집 → 분류 → 요약 → 보고 전 단계를 끊김 없이 통과시켜, 사람이 개입해야만 넘어가는 지점이 남아 있는지부터 확인했습니다.',
    build:
      '수집·분류·요약을 각각 독립된 역할로 나눠 동시에 처리하고, 결과를 정해진 형식으로 받아 후처리 없이 그대로 보고서에 쓰도록 했습니다.',
    outcome:
      '리뷰 개수가 늘어도 사람이 쓰는 시간은 늘지 않는 구조가 됐습니다. 담당자는 결과를 읽고 판단하는 일만 남습니다.',
    metrics: [],
    stack: ['Python', 'OpenAI API', 'Multi-Agent', 'Tool Use'],
    githubUrl: 'https://github.com/jaeuk-oh/Product-Review-Agent',
    demoUrl: '',
  },
  {
    id: 'repo-qna',
    title: '사내 코드 질의 봇',
    domain: '개발 · 사내 도구',
    kind: '자체 구축 사례',
    featured: false,
    summary: '새로 합류한 사람이 쓰던 메신저에서 바로 물어볼 수 있게 했습니다.',
    problem:
      '새 프로젝트에 합류하면 수백 개 파일을 직접 열어보며 구조를 파악해야 했습니다. 물어볼 사람이 바쁘면 온보딩이 그대로 늘어졌습니다.',
    cause:
      '질문의 성격이 서로 달랐습니다. 코드 위치를 묻는 질문과 맥락을 묻는 질문에 같은 방식으로 답하면 어느 쪽도 쓸 만하지 않았습니다.',
    definition:
      '"검색을 붙이는 문제"가 아니라 "질문 종류를 먼저 구분하는 문제"로 정의했습니다. 무엇을 묻는지 모르면 좋은 답도 나오지 않습니다.',
    validation:
      '질문을 세 갈래로 나눈 뒤 각각에 다른 답변 방식을 적용해, 하나의 방식으로 처리했을 때와 답변 품질을 비교했습니다.',
    build:
      '질문을 세 갈래로 분류해 각기 다른 방식으로 답하고, 답변에 근거가 된 파일을 함께 표시합니다. 설정 한 줄만 추가하면 새 프로젝트를 독립적으로 붙일 수 있게 했습니다.',
    outcome:
      '쓰던 메신저를 벗어나지 않고 물어볼 수 있게 됐습니다. 답변에 근거 파일이 붙어 있어 바로 확인하고 넘어갈 수 있습니다.',
    metrics: [],
    stack: ['Python', 'ChromaDB', 'Slack API', 'OpenAI GPT-4o-mini'],
    githubUrl: 'https://github.com/jaeuk-oh/REPO_QNA_BOT',
    demoUrl: '',
  },
  {
    id: 'leadership-training',
    title: '리더십 교육 피드백',
    domain: '교육 · HR',
    kind: '자체 구축 사례',
    featured: false,
    summary: '강사 한 명에게 묶여 있던 피드백을 반복 가능한 흐름으로 바꿨습니다.',
    problem:
      '리더십 교육은 개인별 피드백이 핵심인데, 그 피드백이 전적으로 강사 한 사람에게 달려 있었습니다. 인원이 늘면 품질이 먼저 무너집니다.',
    cause:
      '평가 기준이 강사의 경험 안에만 있어 밖으로 꺼낼 수 없었습니다. 기준이 글로 적혀 있지 않으면 누구도 대신할 수 없습니다.',
    definition:
      '"피드백을 자동으로 쓰는 문제"가 아니라 "무엇을 잘한 것으로 볼지 기준을 먼저 밖으로 꺼내는 문제"로 정의했습니다.',
    validation:
      '평가 기준을 항목으로 적어 내려간 뒤, 같은 답변에 같은 평가가 반복해서 나오는지부터 확인했습니다. 흔들리는 항목은 기준을 다시 썼습니다.',
    build:
      '상황을 제시하고 답변을 받아 기준에 따라 평가한 뒤, 개인별 피드백과 다음 상황을 이어서 제시하는 반복 흐름으로 구성했습니다.',
    outcome:
      '평가 기준이 문서로 남아 강사가 바뀌어도 이어집니다. 인원이 늘어도 피드백의 결이 유지됩니다.',
    metrics: [],
    stack: ['Python', 'Claude API', 'LangChain'],
    githubUrl: 'https://github.com/jaeuk-oh/Leadership-Training-Service',
    demoUrl: '',
  },
];

export const featuredCases = caseStudies.filter((c) => c.featured);
export const otherCases = caseStudies.filter((c) => !c.featured);
