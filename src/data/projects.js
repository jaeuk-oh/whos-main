/**
 * 프로젝트 사례.
 *
 * 정직성 규칙 — 반드시 지킬 것:
 *  1. 전부 개인 프로젝트다. 실사용자도, 고객사도 없다. `kind`로 명시한다.
 *     단 페이지가 먼저 '사용자가 없습니다'라고 사과하지도 않는다. 물으면 답한다.
 *  2. `metrics`는 실제로 측정한 값만 넣는다. 테스트 통과 수·외부 심사 결과처럼
 *     재현 가능한 것만 해당한다. 추정치·개선율·사용자 수는 넣지 않는다.
 *  3. `outcome`은 '실사용자 성과'가 아니라 '구현하고 검증한 것'이다. 섞지 않는다.
 *  4. 카드 표면에는 모델명·기술 용어를 쓰지 않는다. 기술은 `stack`에만 둔다.
 *
 * 서사 구조: 문제 → 원인 → 접근 → 검증 → 만든 것 → 결과와 한계
 * 형식: 줄글 금지. 각 단계는 짧은 항목 배열. `brief`는 상황·문제·한 일·결과 한 줄씩.
 * 선정 근거: ax-portpolio-review/.profile-review/project-ranking.md
 */

/**
 * @typedef {Object} Project
 * @property {string}   id
 * @property {string}   title
 * @property {string}   domain      카드 배지
 * @property {string}   kind        사례의 성격
 * @property {boolean}  featured
 * @property {{k: string, v: string}[]} brief  상세 상단 '한눈에' (상황·문제·한 일·결과)
 * @property {string}   summary     카드 표면 한 줄
 * @property {string[]} problem
 * @property {string[]} cause
 * @property {string[]} definition
 * @property {string[]} validation
 * @property {string[]} build
 * @property {string[]} outcome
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
    brief: [
      { k: '상황', v: '보건소 의료비 지원 전화 상담 (3개 정책)' },
      { k: '문제', v: '자격 안 되는데 "될 것 같다" 안내 · 소득·재산을 통화 중에 판정' },
      { k: '한 일', v: '말 이해는 AI, 판정 상태는 코드, 소득·재산은 대면 담당자' },
      { k: '결과', v: '가드레일 테스트 19건 전부 통과 · 현장 배포 없음' },
    ],
    summary: 'AI가 상담을 정리하고, 전화로 확인 못 하는 소득·재산은 코드가 미확인으로 남기는 상담 보조 도구',
    problem: [
      '상담원이 한 통화에서 진단명·보험 유형 파악 + 3개 정책 기준 대조를 동시에 함',
      '반복 실수 ①: 암산으로 맞추다 자격 없는데 "될 것 같다"고 안내',
      '반복 실수 ②: 서류로만 확인되는 소득·재산을 전화로 먼저 판정',
    ],
    cause: [
      '정책이 어려운 게 아니라, 기준이 여러 조항에 흩어져 한 번에 볼 수 없음',
      '대화 흐름상 확인 불가 항목도 통화 안에서 결론 내기 쉬움',
    ],
    definition: [
      '처음 목표: 상담 자동화 → AI도 같은 자리에서 틀림',
      '바꾼 목표: 확인 안 된 조건이 확정되지 않게 막기',
      '형식 없는 말은 AI, 판정은 코드',
    ],
    validation: [
      'AI 부분: 같은 입력 반복 실행 → 결과 편차 확인',
      '코드 가드레일: 최악의 AI 출력을 넣어 매번 막히는지 확인',
      '처음엔 1회 결과를 적었다가, 반복 실행 결과로 고쳐 적음',
    ],
    build: [
      '정책별 체크리스트, 항목마다 "전화 확인 / 방문 필요" 표시',
      'AI는 매 턴 수정안만 제안, 그대로 반영되지 않음',
      '방문 항목은 무조건 미확인 · 확정값은 후퇴 금지 · 스키마 위반은 폐기',
    ],
    outcome: [
      'AI 응답과 무관하게 방문 항목은 미확인으로 고정',
      'AI 없이 도는 가드레일 테스트 19건 전부 통과 (결함 1건 수정 후 회귀 테스트 추가)',
      '한계: 실제 상담 현장 배포 없음',
    ],
    metrics: [
      { label: '가드레일 테스트(AI 없이, 매번 같은 결과)', after: '19건 전부 통과' },
      { label: '다룬 지원 정책', after: '3종' },
    ],
    stack: ['OpenAI gpt-4o function calling', 'ChromaDB RAG', 'FastAPI', 'Next.js', 'pytest'],
    repos: [{ label: 'GitHub', url: 'https://github.com/jaeuk-oh/healthcare_counseling' }],
    demoUrl: '',
    /** 카드 표면 히어로. 없으면 카드가 텍스트만으로 렌더된다 */
    cover: { src: '/shots/healthcare-02.jpg', alt: '시민이 말한 내용을 바탕으로 신청해 볼 수 있는 지원 정책을 추려 보여 주고, 체크리스트로 조건을 하나씩 확인하는 상담 화면' },
    /** 카드 표면에 딱 하나 노출할 실측값 */
    headline: { value: '19/19', label: 'AI 제안을 걸러내는 코드 규칙 테스트 통과' },
    shots: [
      { src: '/shots/healthcare-01.jpg', alt: '상담 시작 화면 — 체크리스트가 전부 미확인 상태로 떠 있다' },
      { src: '/shots/healthcare-02.jpg', alt: '시민이 말한 내용을 바탕으로 신청해 볼 수 있는 지원 정책을 추려 보여 주는 화면' },
      { src: '/shots/healthcare-04.jpg', alt: '담당자 핸드오프 화면 — 확인된 항목과 남은 항목이 구분돼 있다' },
    ],
  },

  {
    id: 'ax-methodology',
    title: '코드 규칙 검사기 → AX 문제 발굴 방법론',
    domain: '개발 도구 · 방법론',
    kind: '개인 프로젝트 · 외부 심사 경험',
    featured: true,
    brief: [
      { k: '상황', v: 'AI 과제 공모에 코드 규칙 검사기(린터) 제출' },
      { k: '문제', v: '예선 통과, 본선 탈락' },
      { k: '한 일', v: '후보 생성과 평가를 분리 — 다른 회사 AI 모델이 반대 입장 심사' },
      { k: '결과', v: '예선 5,300여 명 중 상위 약 10% · 방법론으로 새 과제 수행은 아직' },
    ],
    summary: '공모전 본선 탈락 후, 과제를 고른 사람이 평가까지 하지 않도록 다른 회사 AI가 반대 입장에서 검토하는 절차',
    problem: [
      '제출작: 문법 오류 없이 통과하지만 배포 후 특정 분기에서 데이터가 유실되는 문제를 잡는 린터',
      '예선 통과, 본선 탈락',
    ],
    cause: [
      '과제 후보 선정도, 평가도 혼자 함',
      '= 내가 만들기 쉬운 과제를 내가 통과시키는 구조',
    ],
    definition: [
      '더 잘 만드는 것보다, 고른 사람이 평가까지 하지 않게 하는 게 먼저',
      '과제 선택에서 결과가 상당 부분 정해짐',
    ],
    validation: [
      '예전 탈락 후보를 다시 넣어 "채택 안 함(KILL)" 판정이 나오는지 확인',
      '한계: 결과를 아는 내가 프롬프트를 써서 후견편향 가능성 있음 (문서에 명시)',
    ],
    build: [
      '후보를 반대 입장에서 검토하는 단계(게이트)',
      '심사는 다른 회사 AI 모델, 별도 에이전트로 호출',
      '역할: "왜 채택되지 않을지"를 찾기',
    ],
    outcome: [
      '예선: 5,300여 명 중 상위 약 10% (주최측 통보 기준)',
      '한계: 방법론으로 새 과제를 처음부터 수행한 적 없음',
      '한계: 게이트는 프롬프트 규칙, 코드로 강제 안 됨',
    ],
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
    title: '냉털메이트 — 영수증 사진으로 등록하는 냉장고 재고 관리',
    domain: '생활 · PWA',
    kind: '개인 프로젝트',
    featured: true,
    brief: [
      { k: '상황', v: '자취 — 장 본 재료의 절반을 버림' },
      { k: '문제', v: '재고를 몰라 또 사고, 버리고, 배달' },
      { k: '한 일', v: '영수증 판독·레시피만 AI, 재고·집계·인증은 코드' },
      { k: '결과', v: '보안 규칙 회귀 테스트 29케이스 CI 통과 · 정식 오픈 전' },
    ],
    summary: '영수증 사진으로 재고를 등록하고, 남은 재료로 레시피를 추천하는 앱. 에러 없이 꺼져 있던 알림을 찾아 고침',
    problem: [
      '재고를 모름 → 또 삼 → 버림 → 요리 포기 → 배달',
      '시작점: 재고 입력이 귀찮음',
    ],
    cause: [
      '영수증 상품명 표기가 가게마다 다름',
      '"이 재료로 뭘 만들지"는 조합이 무한, 요청("매운 거")마다 답이 다름',
      '→ 규칙만으로 안 풀림',
    ],
    definition: [
      'AI는 3곳만: 영수증 판독, 레시피 추천, 조리법 생성',
      '나머지(재고·사용량 집계·인증)는 코드',
    ],
    validation: [
      '보안 규칙 필드 누락으로 알림이 에러 없이 꺼져 있던 것 발견 → 에뮬레이터 회귀 테스트를 CI에 추가',
      '고친 필드를 일부러 다시 지워 테스트가 실제로 실패하는지 확인',
      '배포 후 전 API 500 에러 → 의존성 추적, 재발 방지 검사 CI 추가',
    ],
    build: [
      '제품 정의서·출시 계획서 작성, 7단계 사용 흐름에서 이탈 지점 정리',
      '우선순위를 AI 코딩 에이전트에 넘겨 PR 단위 구현',
      '되돌린 것: 이메일 알림 → 앱 안 알림함 / 시크릿 없을 때 인증 건너뛰던 크론 → 실행 차단',
    ],
    outcome: [
      '스캐폴딩 → PWA·법적 요건·쿼터·CI·배포까지 완주',
      '보안 규칙 회귀 테스트 29케이스 CI 통과',
      '한계: 영수증 인식은 단건만 확인, 정확도 미측정 · 정식 오픈 전',
    ],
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
    brief: [
      { k: '상황', v: 'AI가 써 준 자소서 — 숫자·성과가 경험과 무관하게 채워짐' },
      { k: '문제', v: '면접에서 그 문장을 설명 못 함' },
      { k: '한 일', v: 'AI를 글쓰기 대신 문장 검사에 사용, 출력은 코드가 검증' },
      { k: '결과', v: '실계정 2회 완주로 버그 11곳·권한 우회 2건 수정 · 회귀 테스트 37건' },
    ],
    summary: '자소서 문장마다 실제 경험 근거가 있는지 확인하고, 약한 문장엔 면접 예상 질문을 만들어 주는 도구',
    problem: [
      '처음 계획: 채용공고 → 자소서 작성 AI',
      '이런 도구는 숫자·성과를 경험과 무관하게 채움 → 면접에서 설명 불가',
    ],
    cause: [
      '글솜씨가 아니라 글과 실제 경험이 따로 노는 것',
      '단어 일치로는 안 잡힘 → 의미 단위 비교 필요',
    ],
    definition: [
      '기준 변경: "잘 쓴 글인가" → "파고들어도 답할 수 있는가"',
      'AI는 쓰기보다 검사에 사용',
    ],
    validation: [
      '실계정·실 API 키로 전 구간 2회 완주',
      '1차 버그 11곳, 2차 권한 우회 2건 수정 → 실제 실패만 회귀 테스트 37건',
      '응답 시간 48초 vs 17초 측정 → 모듈 3개 배치 변경, 이유 문서화',
    ],
    build: [
      '경험 정리 → 면접 예상 질문까지 10단계 파이프라인',
      '판정값이 화이트리스트 밖이면 강제 미검증 · 근거 ID가 UUID 아니면 NULL',
      '"자신감 지수"는 정직하게 잴 방법이 없어 만들지 않음',
    ],
    outcome: [
      '1회 실행: 주장 10건 중 9건 근거 부족 분류 → 예상 질문 27개 생성',
      '한계: 실사용자 없음, 배포 URL 공개 안 함',
    ],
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
    brief: [
      { k: '상황', v: '취업 준비로 매일 경제신문 스크랩' },
      { k: '문제', v: '기사 찾기·요약·수치·인사이트·질문 작성이 매일 반복' },
      { k: '한 일', v: '기사 선정·양식 작성만 AI(1회 호출), 나머지는 코드' },
      { k: '결과', v: '실패 유형별 처리를 코드로 고정 · 실제 발송 기록은 없음' },
    ],
    summary: '매일 손으로 하던 경제신문 스크랩을 자동 작성해 메일로 보내는 파이프라인. AI 호출은 1회, 실패해도 메일은 발송',
    problem: [
      '매일 반복: 기사 찾기 → 읽기 → 헤드라인·요약 → 수치 → 인사이트·현직자 질문',
    ],
    cause: [
      '검색 결과에 수상·기부·행사 홍보 기사가 섞여 고르는 데 시간 소요',
      '양식 채우기는 판단이 필요해 매크로로 안 됨',
      '매일 돌아야 하므로 사람 개입 없이 끝까지 가야 함',
    ],
    definition: [
      '코드: 검색·중복 제거·태그·점수화·렌더링·발송',
      'AI: 기사 선정과 양식 콘텐츠 생성만',
    ],
    validation: [
      '실패 시 동작을 먼저 정하고 테스트로 고정',
      '발견·수정: 미리보기 1회가 그날 발송을 막던 버그, 발송 실패에도 마커가 남던 순서 문제',
      '문서엔 있는데 구현 없던 재시도 로직 발견',
    ],
    build: [
      'AI 호출은 전체에서 1회 — 재현·디버깅 쉽게, AI 실패해도 메일 발송',
      '랭킹: 수치 있으면 가점, 기업 경쟁력 가점, 홍보성 키워드 큰 감점',
      '설정 오타는 기본값 대신 종료코드로 멈춤, 마커는 성공 후에만 기록',
    ],
    outcome: [
      '설정 오류·인증 오류·중복 발송을 각각 다르게 처리 (코드로 고정)',
      '한계: 실제 메일 발송 기록 없음 (로그 2건 모두 설정 오류)',
      '한계: 클라우드 배포는 스크립트만, 실행 흔적 없음',
    ],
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
