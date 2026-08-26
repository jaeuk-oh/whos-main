/**
 * 프로젝트 사례.
 *
 * 정직성 규칙 — 반드시 지킬 것:
 *  1. 전부 개인 프로젝트다. 실사용자도, 고객사도 없다. `kind`로 명시한다.
 *     단 페이지가 먼저 "사용자가 없습니다"라고 사과하지도 않는다. 물으면 답한다.
 *  2. `metrics`는 실제로 측정한 값만 넣는다. 테스트 통과 수·외부 심사 결과처럼
 *     재현 가능한 것만 해당한다. 추정치·개선율·사용자 수는 넣지 않는다.
 *  3. `outcome`은 "실사용자 성과"가 아니라 "구현하고 검증한 것"이다. 섞지 않는다.
 *  4. 카드 표면에는 모델명·기술 용어를 쓰지 않는다. 기술은 `stack`에만 둔다.
 *
 * 서사 구조: 문제 → 원인 → 문제 정의 → 검증 → 구축 → 성과
 * 선정 근거: ax-portpolio-review/.profile-review/project-ranking.md
 */

/**
 * @typedef {Object} Project
 * @property {string}   id
 * @property {string}   title
 * @property {string}   domain      카드 배지
 * @property {string}   kind        사례의 성격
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
 * @property {{label: string, url: string}[]} repos
 * @property {string}   demoUrl
 * @property {{src: string, alt: string}|null} cover  카드 표면 히어로. null이면 텍스트 카드로 렌더
 * @property {{value: string, label: string}} headline  카드 표면에 노출할 실측값 하나
 * @property {{src: string, alt: string}[]} shots  모달 안의 실행 화면. 없으면 렌더하지 않는다
 */

/** @type {Project[]} */
export const projects = [
  {
    id: 'healthcare-counseling',
    title: '보건소 의료비 지원 상담 AI',
    domain: '공공 · 헬스케어',
    kind: '개인 프로젝트',
    featured: true,
    summary: 'AI에게 상담을 맡기면, 사람이 하던 임의 확정도 같이 넘어갑니다. 그것부터 막았습니다.',
    problem:
      '상담원은 한 통화 안에서 진단명과 보험 유형을 파악하면서 동시에 세 개 정책의 소득기준·대상질환·신청조건을 대조해야 합니다. 여기서 두 가지가 반복됐습니다. 조건을 암산으로 맞추다 자격이 안 되는데 될 것 같다고 안내하는 일, 그리고 소득과 재산은 서류로만 확인되는데 전화에서 먼저 판정해버리는 일입니다.',
    cause:
      '정책이 어려워서가 아니었습니다. 판단 기준이 여러 조항에 흩어져 한 번에 놓고 볼 수 없는 구조였고, 대화가 이어지는 흐름상 확인이 불가능한 항목도 통화 안에서 결론지어버리기 쉬웠습니다.',
    definition:
      '"상담을 자동화하자"로 시작했지만, LLM에 그대로 맡기면 같은 임의 확정을 LLM이 반복한다는 걸 알고 목표를 바꿨습니다. 시민 발화는 형식이 없어 규칙으로 못 푸는데, AI와 코드 중 어디에 뭘 맡길지부터 정해야 했습니다.',
    validation:
      '검증을 두 가지로 나눴습니다. AI가 개입하는 부분은 여러 번 돌려 분포로 보고, 코드가 강제하는 가드레일은 LLM이 낼 수 있는 최악의 출력을 직접 주입해 결정적으로 확인했습니다. 처음엔 한 번 잘 나온 결과를 성적표로 적었다가, 여러 번 돌려보고 스스로 뒤집어 분포로 고쳐 썼습니다.',
    build:
      'LLM·코드·사람의 몫을 먼저 정했습니다. 자연어 이해와 상담 문구는 LLM, 자격 판정 상태는 코드, 소득·재산 판정은 사람이 대면으로 맡습니다. 정책마다 체크리스트를 두고 항목에 전화로 확인 가능한지 내방이 필요한지 플래그를 직접 배정했습니다. LLM은 매 턴 갱신안을 내놓지만 그대로 반영되지 않습니다. 내방 확인 항목은 무조건 미확인으로 되돌리고, 확정된 값은 후퇴하지 못하게 막고, 스키마를 어긴 제안은 버립니다.',
    outcome:
      '전화로 판정 불가한 항목은 LLM이 뭐라고 하든 코드가 미확인으로 고정합니다. 이 가드레일만 결정적 테스트로 따로 잠갔고, 분기 판별 항목이 부적격으로 잘못 표시되던 결함을 찾아 고친 뒤 회귀 테스트를 더해 19건 전부 통과합니다. 실제 상담 현장에 배포한 적은 없습니다.',
    metrics: [
      { label: '가드레일 결정적 테스트', after: '19건 전부 통과' },
      { label: '다룬 지원 정책', after: '3종' },
    ],
    stack: ['OpenAI gpt-4o function calling', 'ChromaDB RAG', 'FastAPI', 'Next.js', 'pytest'],
    repos: [{ label: 'GitHub', url: 'https://github.com/jaeuk-oh/healthcare_counseling' }],
    demoUrl: '',
    /** 카드 표면 히어로. 없으면 카드가 텍스트만으로 렌더된다 */
    cover: { src: '/shots/healthcare-02.jpg', alt: '시민 발화에서 해당 가능한 지원 정책을 자동 선별하고, 체크리스트로 조건을 하나씩 확인하는 상담 화면' },
    /** 카드 표면에 딱 하나 노출할 실측값 */
    headline: { value: '19/19', label: '가드레일 결정적 테스트 통과' },
    shots: [
      { src: '/shots/healthcare-01.jpg', alt: '상담 시작 화면 — 체크리스트가 전부 미확인 상태로 떠 있다' },
      { src: '/shots/healthcare-02.jpg', alt: '시민 발화에서 해당 가능한 지원 정책을 자동 선별한 화면' },
      { src: '/shots/healthcare-04.jpg', alt: '담당자 핸드오프 화면 — 확인된 항목과 남은 항목이 구분돼 있다' },
    ],
  },

  {
    id: 'ax-methodology',
    title: '코드 규칙 검사기 → AX 문제 발굴 방법론',
    domain: '개발 도구 · 방법론',
    kind: '개인 프로젝트 · 외부 심사 경험',
    featured: true,
    summary: '과제에서 탈락한 원인을 실력이 아니라 판정 구조에서 찾고, 심사자를 다른 모델로 분리했습니다.',
    problem:
      'AI 과제 공모에 코드 규칙 검사기를 냈습니다. 제약을 어겨도 문법 오류가 나지 않아 작성 시점엔 통과처럼 보이고, 배포 후 특정 분기에서만 데이터가 유실되는 문제를 잡는 린터였습니다. 예선은 통과했지만 본선에서 떨어졌습니다.',
    cause:
      '탈락 원인을 구현 부족으로 보지 않았습니다. 후보를 고르는 사람과 그 후보를 채점하는 사람이 같은 사람이었다는 것 — 자기가 만들기 쉬운 문제를 자기가 통과시키는 구조가 원인이었습니다.',
    definition:
      '"다음엔 더 잘 만들자"가 아니라 판정자를 저작자에게서 분리하는 쪽을 선택했습니다. 문제를 고르는 단계에서 이미 결과가 정해진다면, 고쳐야 할 건 구현이 아니라 심사 구조니까요.',
    validation:
      '과거에 탈락했던 후보를 다시 넣어 게이트가 KILL 판정을 내리는지 확인했습니다. 다만 답을 이미 아는 사람이 프롬프트를 썼으므로 후견편향을 배제할 수 없다는 것을 문서에 그대로 적었습니다.',
    build:
      '문제 후보를 적대적으로 검토하는 게이트를 만들고, 판정은 다른 모델 패밀리에 위임했습니다. 저작자와 같은 컨텍스트에서 자기승인하지 못하도록 심판을 별도 에이전트로 분리 소환하고, 통과가 아니라 "이 제안이 왜 채택되지 않을지"를 찾도록 역할을 뒤집었습니다.',
    outcome:
      '예선에서는 5,300여 명 참가자 중 상위 약 10%로 선정됐습니다(주최측 통보 기준). 방법론 자체로 새 과제를 처음부터 수행한 적은 아직 없고, 게이트는 프롬프트 수준의 규율이지 코드로 강제되지는 않습니다.',
    metrics: [{ label: 'AI 과제 공모 예선', after: '5,300여 명 중 상위 약 10%' }],
    stack: ['Python', 'AST 정적 분석', 'codex CLI (교차 모델 판정)', 'Claude Code 서브에이전트'],
    cover: { src: '/shots/alf-01.jpg', alt: '린터 실행 화면 — 위반 4건을 규칙 번호·라인·공식 문서 인용·수정안과 함께 출력한다' },
    headline: { value: '상위 10%', label: '5,300여 명 참가 예선 선정' },
    repos: [
      { label: '린터', url: 'https://github.com/jaeuk-oh/alf-code-node-validator' },
      { label: '방법론', url: 'https://github.com/jaeuk-oh/ai-transformation-forge' },
    ],
    demoUrl: '',
    shots: [],
  },

  {
    id: 'what-should-i-eat',
    title: '냉털메이트 — 영수증 한 장으로 끝내는 재고 관리',
    domain: '생활 · PWA',
    kind: '개인 프로젝트',
    featured: true,
    summary: '타입체크와 빌드가 닿지 못하는 실패 세 건을 원인까지 규명하고 재발 방지 검사를 남겼습니다.',
    problem:
      '자취를 하면 장을 봐도 절반은 버립니다. 뭐가 남았는지 기억이 안 나 또 사고, 뭘 먹을지 정하기 피곤해 배달을 시킵니다. 재고를 모른다 → 또 산다 → 버린다 → 요리를 포기한다는 고리입니다.',
    cause:
      '시작점은 재고 입력이 귀찮다는 것이었습니다. 그런데 영수증 판독과 "이 재료로 뭘 만들 수 있나"는 규칙으로 풀리지 않습니다. 상품명 표기가 가게마다 다르고, 재료 조합이 무한하며, 같은 재료라도 "매운 거" 같은 요청에 따라 답이 달라집니다.',
    definition:
      '규칙으로 못 푸는 두 지점만 생성형 모델에 맡기고 나머지는 전부 코드로 처리하는 것으로 범위를 잘랐습니다. 재고 관리·사용량 집계·인증은 결정론적 코드, 영수증 판독·레시피 추천·조리법 생성 세 함수만 LLM입니다.',
    validation:
      '타입체크와 빌드가 닿지 못하는 산출물마다 장치를 붙였습니다. 보안 규칙에 필드가 빠져 알림 기능이 에러 없이 죽어 있던 것을 발견하고 에뮬레이터 회귀 테스트를 CI에 넣은 뒤, 고친 필드를 다시 지운 브랜치로 그 테스트가 실제로 실패하는지 역검증했습니다. 배포 후 전 API가 500이 났을 때는 의존성 체인을 추적해 원인을 규명하고 재발 방지 검사를 CI에 남겼습니다.',
    build:
      '제품 정의서와 런칭 계획서를 직접 써서 사용자 여정 7단계의 이탈 지점과 출시 블로커를 정리하고, 그 우선순위를 컨텍스트로 넘겨 기능 구현을 PR 단위로 위임했습니다. AI 결과물을 되돌린 결정도 있습니다 — 에이전트가 구현한 이메일 알림을 발신 도메인 인증과 스팸 부담을 이유로 인앱 알림함으로 교체했고, 시크릿이 없으면 인증 검사를 건너뛰던 크론을 차단하도록 바꿨습니다.',
    outcome:
      '스캐폴딩부터 PWA·법적 요건·사용량 쿼터·CI·배포까지 완주했습니다. 보안 규칙 회귀 테스트 29케이스가 CI에서 통과합니다. 다만 영수증 인식은 단건 성공만 확인했고 실제 한국 영수증에서의 정확도는 측정하지 않았으며, 아직 정식 오픈 전입니다.',
    metrics: [{ label: '보안 규칙 회귀 테스트', after: '29케이스 CI 통과' }],
    stack: ['NVIDIA NIM', 'Firebase (Firestore 보안 규칙)', 'PWA', 'GitHub Actions CI'],
    cover: { src: '/shots/eat-01.jpg', alt: '냉털메이트 로그인 화면 — 구글 계정으로 시작한다' },
    headline: { value: '29케이스', label: '보안 규칙 회귀 테스트 CI 통과' },
    repos: [{ label: 'GitHub', url: 'https://github.com/jaeuk-oh/WHAT-SHOULD-I-EAT' }],
    demoUrl: '',
    shots: [],
  },

  {
    id: 'career-webtoon',
    title: '자소서 검증기 — 면접에서 답할 수 있는 문장인가',
    domain: '취업 · 문서',
    kind: '개인 프로젝트',
    featured: false,
    summary: 'AI를 생성이 아니라 검증 쪽에 붙였습니다. 자기 파이프라인이 만든 문장을 자기 검증기가 걸러냅니다.',
    problem:
      '"JD를 넣으면 자소서를 써주는 AI"를 만들려다 그 정의를 스스로 기각했습니다. 생성형 도구는 문장을 그럴듯하게 만들어주지만, 그 안의 숫자와 성과는 실제로 가진 근거와 무관하게 채워지고 정작 면접에서는 그 한 문장을 설명하지 못해 무너집니다.',
    cause:
      '문제가 "글이 안 좋다"가 아니라 "글과 근거가 분리돼 있다"였기 때문입니다. 그리고 이 분리는 문자열 매칭으로 잡히지 않습니다 — 경험과 생성된 주장을 의미 수준에서 대조해야 합니다.',
    definition:
      'AI가 좋은 글을 쓰는지가 아니라, 면접관이 그 문장을 찔렀을 때 답할 수 있는지를 기준으로 삼았습니다. 그래서 AI를 생성이 아니라 검증에 붙였습니다.',
    validation:
      '실제 계정과 실제 API 키로 전 구간을 두 번 완주시켰습니다. 1차에서 버그 11곳, 2차에서 권한 우회 2건을 찾아 고친 뒤, 실제로 터진 실패만 회귀 테스트 37건으로 남겼습니다. 원칙보다 실측을 택한 사례도 있습니다 — "생성은 Writer, 평가는 Critic"으로 나눴지만 응답시간을 재보니 48초 대 17초여서 세 모듈을 원칙 반대편으로 옮기고 그 이유를 문서에 적었습니다.',
    build:
      '경험 자산화부터 면접 방어질문까지 10단계 파이프라인으로 설계하고, AI에게는 규칙으로 못 짜는 자연어 판단만 맡겼습니다. 반대로 AI 출력을 그대로 저장하지 못하게 코드가 막습니다 — 판정값이 화이트리스트 밖이면 강제로 미검증 처리하고, AI가 만든 근거 ID가 UUID가 아니면 NULL로 떨어뜨립니다. 목업에 있던 "자신감 지수"는 정직하게 측정할 방법이 없어 만들지 않았습니다.',
    outcome:
      '한 번의 실행에서 자기 파이프라인이 만든 주장 10건 중 9건이 근거 부족으로 분류됐고, 그 9건에 대해 27개의 예상 질문이 생성됐습니다. 실제 사용자는 없고, 배포 URL이 공개된 적도 없습니다.',
    metrics: [{ label: '회귀 테스트', after: '37건' }],
    stack: ['LLM 기반 주장 추출·근거 대조', 'FastAPI', 'PostgreSQL', 'Toss Payments'],
    cover: null,
    headline: { value: '9/10', label: '자체 검증기가 근거 부족으로 분류한 주장' },
    repos: [{ label: 'GitHub', url: 'https://github.com/jaeuk-oh/CareerWebtoon' }],
    demoUrl: '',
    shots: [],
  },

  {
    id: 'news-scrap',
    title: '경제신문 스크랩 자동화',
    domain: '자동화 · 파이프라인',
    kind: '개인 프로젝트',
    featured: false,
    summary: 'LLM 호출은 파이프라인 전체에서 한 번뿐입니다. LLM이 죽어도 메일은 나갑니다.',
    problem:
      '취업 준비로 매일 경제신문 스크랩을 했습니다. 기사를 찾고, 읽고, 헤드라인과 요약을 쓰고, 수치를 뽑고, 인사이트와 현직자 질문까지 채우는 일이 매일 반복됐습니다.',
    cause:
      '검색 결과에 수상·기부·행사 같은 홍보성 기사가 섞여 고르는 데 시간이 들었고, 양식을 채우는 작업 자체는 판단이 필요해 단순 매크로로는 되지 않았습니다. 매일 지속해야 하는 루틴이라 사람이 개입하지 않아도 끝까지 도는 것이 조건이었습니다.',
    definition:
      '작업을 규칙으로 되는 것과 안 되는 것으로 나눴습니다. 검색·중복 제거·태그 정리·점수화·렌더링·발송은 전부 결정론적 코드로 두고, 기사 선정과 양식 콘텐츠 생성만 LLM에 맡겼습니다.',
    validation:
      '무인 실행이라 실패 설계를 먼저 하고 그 결정들을 테스트로 잠갔습니다. 실제로 미리보기 한 번이 그날 진짜 발송을 막던 버그와, 발송이 실패해도 마커가 남던 순서 문제를 발견해 고치고 각각 회귀 테스트로 남겼습니다. 문서에는 재시도한다고 적혀 있는데 구현이 없던 것도 이때 찾았습니다.',
    build:
      'LLM 호출은 파이프라인 전체에서 한 번뿐입니다. 재현성과 디버깅을 위해서였고, 덕분에 LLM이 죽어도 메일은 나갑니다. 랭킹 가중치는 수치가 있으면 가점, 기업 경쟁력이 드러나면 가점, 홍보성 키워드는 큰 감점으로 잡았습니다. 설정 오타는 기본값으로 흘리지 않고 종료코드를 내며 멈추고, 발송 마커는 성공한 뒤에만 남깁니다.',
    outcome:
      '설정 오류·인증 오류·중복 발송을 각각 다르게 처리하는 실패 매트릭스를 코드로 고정했습니다. 다만 실제로 메일이 발송된 기록이 저장소에 없습니다 — 남은 로그 두 건은 모두 설정 오류이고, 클라우드 배포도 스크립트만 있고 실행 흔적이 없습니다.',
    metrics: [],
    stack: ['Python', 'LLM 1회 호출 설계', 'Turso', 'AWS Lambda', 'pytest'],
    cover: { src: '/shots/scrap-01.jpg', alt: '파이프라인이 생성한 스크랩 결과 — 요약·수치·인사이트·현직자 질문까지 양식이 채워져 있다(샘플 데이터)' },
    headline: { value: '1회', label: '파이프라인 전체의 LLM 호출 횟수' },
    repos: [{ label: 'GitHub', url: 'https://github.com/jaeuk-oh/Economic_News_Scrap' }],
    demoUrl: '',
    shots: [],
  },
];

export const featuredCases = projects.filter((p) => p.featured);
export const otherCases = projects.filter((p) => !p.featured);
