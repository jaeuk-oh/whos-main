# AX Company Landing — 전면 개편 실행계획 (v1.0)

> 기준 문서: `AX Company Landing Page 제작 총괄 기획서 v1.0`
> 대상 저장소: `whos-main` → `https://www.whatonsolve.com`
> 작성일: 2026-08-01

---

## 0. 확정된 결정사항

| # | 항목 | 결정 |
|---|------|------|
| 1 | 브랜드 정체성 | **회사 우선 + 파운더 노출.** 회사가 주체, Contact 직전에 컴팩트한 파운더 블록 유지 |
| 2 | Case Studies 데이터 | **기존 6개 프로젝트를 "문제 해결 사례" 서사로 재구성.** 성과 수치는 넣지 않고 문제→정의→검증→구축 서사로 승부 |
| 3 | 1차 배포 범위 | **핵심 8블록.** Insights(블로그) / Building in Public은 2차 |
| 4 | 상담 CTA | **외부 폼(Tally) 임베드.** 폼 ID 미설정 시 카톡·메일로 자동 폴백 |

### 미확정 가정 (확정되면 1줄 교체로 반영)

- **회사명**: 도메인 기반 `WhatOnSolve`로 가정. `src/data/company.js` 한 곳에서만 관리하므로 확정 시 즉시 교체 가능
- **Tally 폼 ID**: 미정. 컴포넌트가 ID 유무를 감지해 폼/폴백을 자동 분기

### 정직성 가드레일 (중요)

기존 6개는 **자체 구축 프로젝트**이지 수주한 고객 사례가 아닙니다.
카피에서 고객사가 있었던 것처럼 암시하지 않습니다.

- ❌ "A 보건소 도입 후 상담 시간 70% 단축"
- ✅ "보건소 의료비 지원 상담 — 자체 구축 사례" + 도메인 배지만 표기
- 수치는 **실측값을 받기 전까지 전면 배제.** 필드는 스키마에 미리 두되 값이 비면 렌더하지 않음

---

## 1. 현재 코드베이스 진단

### 구조

```
Vite 6 + React 19 · 라우터 없음 · TS 없음 · 애니메이션 라이브러리 없음
컴포넌트별 plain CSS (src/components/*.css)
데이터 레이어: src/data/portfolio.js (profile / projects / capabilities / contact)
빌드: vite build → docs/ (GitHub Pages), public/CNAME → www.whatonsolve.com
```

| 파일 | 라인 | 개편 후 |
|------|------|---------|
| `src/index.css` | 197 | **전면 교체** (디자인 토큰) |
| `src/App.jsx` | 27 | 재작성 (섹션 조립) |
| `src/components/Hero.*` | 202 | 전면 교체 |
| `src/components/Projects.*` | 674 | → `CaseStudies` + `CaseModal`로 재작성 |
| `src/components/About.*` | 262 | → `Founder`로 축소 재작성 |
| `src/components/Contact.*` | 228 | 재작성 (폼 + 푸터 분리) |
| `src/components/Nav.*` | 167 | 재작성 (CTA·모바일 바 추가) |
| `src/hooks/useInView.js` | 39 | **유지·확장** (재사용) |
| `src/data/portfolio.js` | 179 | → `company.js` + `caseStudies.js` |

### 발견한 실제 버그 (개편과 함께 수정)

1. **웹폰트가 운영 환경에서 차단됨 🔴**
   `index.html`의 CSP가 `default-src 'self'; style-src 'self' 'unsafe-inline'`인데
   `src/index.css`는 `fonts.googleapis.com`과 `cdn.jsdelivr.net`을 `@import`합니다.
   `font-src` 지시자가 없어 `default-src 'self'`로 폴백 → **Poppins·Pretendard 둘 다 로드 실패**,
   현재 라이브 사이트는 system-ui로 렌더되고 있습니다.
   빌드 산출물(`docs/assets/index-MZ-zLe6s.css`) 첫 줄에 `@import`가 그대로 남아 있는 것으로 확인.
   → **해결: 폰트 self-host** (아래 2.3)

2. **`<html lang="en">` + 한국어 콘텐츠 🟡**
   스크린리더 발음·SEO 오판. → `lang="ko"`

3. **`og:image` 부재 🟡**
   카톡·슬랙 공유 시 썸네일 없음. B2B 리드 유입 경로에서 손해. → OG 이미지 추가

4. **`README.md`에 머지 충돌 마커 잔존 🟡**
   `<<<<<<< HEAD` / `=======` / `>>>>>>>` 그대로 커밋됨. → 정리

5. **`sitemap.xml` / `robots.txt` 없음 🟡** → 추가

### 작업 전 정리 필요

`git status`에 미커밋 변경이 다수(수정 12 / 삭제 8 / 미추적 다수)입니다.
개편 착수 전 **현재 상태를 커밋하고 작업 브랜치를 분리**합니다.

---

## 2. 기술 결정

### 2.1 CSS — Tailwind 도입하지 않음

**plain CSS + 디자인 토큰 유지.**
이유: 기존 구조와 일관, 빌드 파이프라인 무변경, 의존성 0 추가.
기획서의 디자인 시스템(8pt·12col·1280px)은 CSS 커스텀 프로퍼티로 충분히 강제 가능하며,
섹션 8개 규모에서 Tailwind의 이점(유틸 재사용)보다 마이그레이션 비용이 큽니다.

### 2.2 모션 — framer-motion 도입하지 않음

**CSS 트랜지션 + 기존 `useInView` 훅.**
기획서 16번이 명시적으로 "과한 효과는 금지"이고 필요한 건 fade/slide/hover/워크플로 라인뿐입니다.
framer-motion은 gzip 기준 약 +40KB로, 얻는 것 대비 비쌉니다.
`prefers-reduced-motion` 대응은 이미 `index.css`에 있으므로 승계합니다.

### 2.3 폰트 — self-host (CDN 폐기)

```
npm i pretendard @fontsource-variable/inter
```

- 본문·한글: **Pretendard Variable**
- 영문·숫자·코드: **Inter Variable** (기획서의 Geist는 Inter로 대체 — 라이선스·가용성·한글 병기 안정성)
- `@import` 제거 → `import 'pretendard/dist/web/variable/pretendardvariable.css'` 형태로 번들
- **CSP를 완화하지 않고 `font-src 'self'`로 문제 해결.** 성능(외부 왕복 제거)과 보안 모두 이득

### 2.4 아이콘 — lucide-react

```
npm i lucide-react
```
기획서 16번 명시. 트리셰이킹되므로 사용 아이콘만 번들에 포함.

### 2.5 라우터 — 1차에서는 미도입

단일 페이지 + 앵커 스크롤. 사례 상세는 **모달**(기존 `Projects.jsx` 모달 패턴 재사용).
Insights/사례 상세 페이지가 필요해지는 2차에서 `react-router` 도입.

### 최종 의존성 변화

```diff
+ pretendard
+ @fontsource-variable/inter
+ lucide-react
```
런타임 의존성 3개 추가, 제거 없음. 예상 번들 증가: 아이콘 ~5KB + 폰트(별도 캐시).

---

## 3. 디자인 시스템 (index.css 전면 교체)

### 컬러 — 기존 purple/blue 그라데이션 전면 폐기

```
--ink-950  #0A0A0A   Primary (텍스트·버튼)
--ink-700  #3F3F46
--ink-500  #71717A   본문
--ink-400  #A1A1AA   보조
--line     #E4E4E7   1px 헤어라인
--surface  #FFFFFF
--surface-alt #FAFAFA  섹션 교차 배경
--accent   #2563EB   Blue (링크·강조·워크플로 라인)
--accent-soft #EFF6FF
```

그라데이션은 **워크플로 다이어그램 라인 1곳**에만 제한적으로 사용.
`bg-orbs`(현재 App.jsx의 배경 오브) 제거 — 미니멀 B2B와 상충.

### 타이포그래피 (기획서 16번 스케일)

| 역할 | 크기 | clamp |
|------|------|-------|
| Hero | 64 | `clamp(38px, 5.5vw, 64px)` |
| H1 | 48 | `clamp(32px, 4.5vw, 48px)` |
| H2 | 36 | `clamp(26px, 3.5vw, 36px)` |
| Body | 18 | `clamp(16px, 1.4vw, 18px)` |
| Caption | 14 | 고정 |

`letter-spacing: -0.02em` (한글 가독성 위해 헤드라인만), `line-height` 헤드 1.25 / 본문 1.7.

### 스페이싱 — 8pt 시스템

`--sp-1: 8px` … `--sp-16: 128px`. 섹션 상하 패딩 `clamp(80px, 10vw, 160px)`.

### 레이아웃

컨테이너 `1280px`, 좌우 패딩 24px(모바일 20px), 12컬럼 그리드 유틸 `.grid-12`.

### 기타

- Radius `12px` / 카드 `16px` (기획서 준수)
- 그림자 최소화 — `1px solid var(--line)` 기본, hover 시에만 미세 shadow
- 모션: fade-up 400ms `cubic-bezier(0.22, 1, 0.36, 1)`, hover `translateY(-2px)`

---

## 4. 정보구조 & 섹션 설계

```
Nav (sticky)
 ├ 1. Hero
 ├ 2. Problem
 ├ 3. Why Us
 ├ 4. Process          ← 핵심
 ├ 5. Services
 ├ 6. Case Studies     ← 핵심
 ├ 7. Founder          ← 신생 회사 신뢰
 ├ 8. FAQ
 └ 9. Contact + Footer
[모바일] 하단 고정 CTA 바
```

### 1. Hero

- **좌**: 포지셔닝 eyebrow / H1 `현장의 비효율을 찾고, 스스로 돌아가는 시스템을 만듭니다.` / 서브카피 / CTA 2개(`무료 상담하기` primary, `사례 보기` ghost)
- **우**: **워크플로 애니메이션** — `메일 → AI → 업무 → Slack → Done`
  SVG 노드 + 연결선. `stroke-dashoffset` 순차 드로잉 + 노드 fade-in, 무한 루프 아님(1회 재생 후 정지).
  `prefers-reduced-motion` 시 완성 상태 정적 렌더
- 배경: 순백 + 상단 미세 그리드 패턴(1px, opacity 0.03)

### 2. Problem

- H2 `대부분의 AI 프로젝트는 AI 때문에 실패하지 않습니다.`
- 본문 `문제를 잘못 정의했기 때문입니다.`
- 5단계 수평 다이어그램: `문제 → 정의 → 검증 → 시스템 → 성과`
- **배경 반전**(`--ink-950`) — 섹션 리듬을 만들고 이 메시지에 시각적 무게를 실음

### 3. Why Us

3카드: `기술보다 문제` / `검증` / `실제 적용`.
Lucide 아이콘(outline) + 제목 + 2줄. 1px 보더, hover lift.

### 4. Process (핵심)

5단계 `① 발견 → ② 정의 → ③ 검증 → ④ 구축 → ⑤ 운영`

- 데스크톱: 좌측 sticky 단계 인덱스 + 우측 스크롤 설명
- 모바일: 세로 타임라인(연결선 + 번호 노드)
- 각 단계 진입 시 `useInView`로 fade-up
- 섹션 하단 CTA: `우리 업무도 진단받기`

### 5. Services

8개 그리드 (데스크톱 4×2 / 태블릿 2×4 / 모바일 1열)
`업무 진단` `AI 자동화` `Workflow 구축` `AI Agent` `문서 자동화` `데이터 분석` `사내 AI` `업무 시스템 구축`
각 항목: 아이콘 + 제목 + 1줄 설명. 배경 `--surface-alt`.

### 6. Case Studies (핵심)

- 상단 대표 3개(헬스케어 상담 AI / 영어 변형문제 제작기 / 코드멘토링 MCP) 카드
- 하단 보조 3개 컴팩트 리스트
- 카드 표면: 도메인 배지 + **문제 한 줄** + 접근 한 줄 (기술 스택 노출 X)
- 클릭 → 모달, 기획서 11번 구조:
  ```
  문제 → 원인 → 문제 정의 → 검증 → 구축 → 성과
  ```
- **기술 스택은 모달 최하단 접힌 영역에만.** 기획서 19번(GPT/RAG/Vector DB 자랑 금지) 준수
- 성과는 정성 서술 (예: "상담사가 정책 문서를 검색하는 단계 자체를 제거")
- 섹션 CTA: `비슷한 사례 상담하기`

### 7. Founder

컴팩트 블록 — 이니셜/사진 + 이름 + 2줄 + GitHub 링크.
"회사 우선 + 파운더 노출" 결정 반영. 신생 회사의 실체를 보여주는 신뢰 장치.

### 8. FAQ

`<details>/<summary>` 기반 아코디언 (키보드 접근성 무료로 확보).
`AI가 꼭 필요한가요?` `비용은 얼마인가요?` `얼마나 걸리나요?` `우리 회사도 가능한가요?`
`어느 정도 규모부터 가능한가요?` `기존 시스템과 연동되나요?`

### 9. Contact + Footer

- H2 `현장의 문제를 함께 정의해드립니다.`
- **Tally 폼 임베드** (업종 / 반복 업무 / 연락처)
  - `company.contact.tallyFormId`가 있으면 iframe 렌더
  - 없으면 → 카톡 오픈채팅 + 메일 버튼으로 자동 폴백 **(현재 기본값)**
- 푸터: 이메일 / 카톡 / GitHub / 카피라이트

### 모바일 UX (기획서 17번)

섹션 순서를 재배치하지 않고 **하단 고정 CTA 바**로 요구사항 충족
(`무료 상담하기` — Hero 벗어나면 등장, Contact 도달 시 사라짐).
전 구간에서 항상 1탭 거리 유지.

---

## 5. 파일 계획

### 신규

```
src/data/company.js        브랜드·nav·hero·problem·whyUs·process·services·faq·contact·founder
src/data/caseStudies.js    사례 6개 (신규 스키마)

src/components/Nav.jsx|css
src/components/Hero.jsx|css
src/components/WorkflowDiagram.jsx|css     Hero 우측 SVG 애니메이션
src/components/Problem.jsx|css
src/components/WhyUs.jsx|css
src/components/Process.jsx|css
src/components/Services.jsx|css
src/components/CaseStudies.jsx|css
src/components/CaseModal.jsx|css
src/components/Founder.jsx|css
src/components/FAQ.jsx|css
src/components/Contact.jsx|css
src/components/Footer.jsx|css
src/components/MobileCta.jsx|css

public/robots.txt
public/sitemap.xml
public/og.png              1200×630
```

### 삭제

```
src/data/portfolio.js      → company.js + caseStudies.js로 이관 후 삭제
src/components/About.jsx|css       → Founder로 대체
src/components/Projects.jsx|css    → CaseStudies로 대체
```

### 수정

```
src/index.css      디자인 토큰 전면 교체
src/App.jsx        섹션 조립 재작성 (bg-orbs 제거)
src/App.css        정리
index.html         lang=ko / title·description·OG·JSON-LD / CSP 수정
src/hooks/useInView.js   재사용 (필요 시 threshold 옵션만 확장)
README.md          머지 충돌 마커 제거 + 프로젝트 설명
```

### 데이터 스키마 매핑 (기존 → 신규)

| portfolio.js | caseStudies.js | 비고 |
|---|---|---|
| `name` | `title` | |
| `tagline` | `summary` | 기술 표현 제거, 업무 언어로 |
| `problem` | `problem` | 그대로 |
| `why` | `cause` | "왜 만들었나" → "원인" 관점으로 재작성 |
| — | `definition` | **신규** — 문제를 어떻게 정의했는가 |
| `solution` + `flow` | `validation` + `build` | 검증/구축 2단계로 분리 |
| `competencies` | `outcome` | 역량 나열 → 결과 서술로 전환 |
| `stack` | `stack` | 모달 하단 접힘 영역으로 강등 |
| `githubUrl` `demoUrl` | 동일 | |
| — | `metrics` | **신규, 값 없음** — 실측치 확보 시에만 렌더 |

---

## 6. 실행 단계

| Phase | 내용 | 산출물 |
|---|---|---|
| **0. 정리** | 현재 변경 커밋, `feat/company-landing` 브랜치 생성, 의존성 3개 설치 | 클린 작업 기반 |
| **1. 기반** | `index.css` 토큰 교체, 폰트 self-host, `index.html`(lang/CSP/메타/JSON-LD) 수정 | 디자인 시스템 + 폰트 버그 해결 |
| **2. 데이터** | `company.js`, `caseStudies.js` 작성 — 전 카피를 기획서 기준으로 집필 | 콘텐츠 확정 |
| **3. 섹션** | Nav → Hero+Workflow → Problem → WhyUs → Process → Services → CaseStudies+Modal → Founder → FAQ → Contact+Footer | 페이지 완성 |
| **4. 반응형·접근성** | 모바일 CTA 바, 브레이크포인트(1280/1024/768/480), 포커스 링, aria, reduced-motion, 모달 포커스 트랩 | 품질 확보 |
| **5. 검증·배포** | `npm run lint`, `npm run build`, 실제 브라우저 확인(데스크톱/모바일), CSP 위반 0 확인, `docs/` 커밋 | 배포 가능 상태 |

**Phase 3은 섹션 단위로 독립적**이므로 병렬 실행 가능합니다.

### 완료 판정 기준

- [ ] `npm run lint` 통과
- [ ] `npm run build` 성공, `docs/` 갱신
- [ ] 브라우저 콘솔에 CSP 위반 0건, **Pretendard·Inter 실제 적용 확인**
- [ ] 320px / 768px / 1280px / 1920px 레이아웃 깨짐 없음
- [ ] 키보드만으로 전 섹션 + 모달 조작 가능
- [ ] 기획서 19번 금지어(GPT·LLM·LangGraph·MCP·RAG·Vector DB)가 카드 표면·섹션 본문에 노출되지 않음
- [ ] 근거 없는 성과 수치 0건

---

## 7. 리스크

| 리스크 | 대응 |
|---|---|
| 회사명 미확정 | `company.js` 단일 지점 관리 → 확정 시 1줄 교체 |
| Tally 폼 ID 미확보 | 폴백 자동 분기 구현 → ID 없어도 배포 가능 |
| 자체 프로젝트를 고객 사례로 오인시킬 위험 | 카피에서 고객사 암시 금지, 수치 전면 배제 (§0 가드레일) |
| `docs/` 빌드 산출물이 git 추적 대상 | 배포 전 `npm run build` 필수 — Phase 5에 명시 |
| 미커밋 변경 다수 | Phase 0에서 선커밋·브랜치 분리 |
| 2차(Insights) 확장 시 라우터 필요 | 섹션을 라우터 도입에 영향받지 않는 독립 컴포넌트로 작성 |
