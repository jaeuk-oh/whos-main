# WhatOnSolve — Company Landing

현장의 비효율을 찾고, 스스로 돌아가는 시스템을 만듭니다.

업무 진단 · 문제 정의 · 검증 · 자동화 구축을 소개하는 단일 페이지 랜딩입니다.
운영 주소: <https://www.whatonsolve.com>

## 스택

- Vite 6 + React 19 (라우터 없는 단일 페이지, 앵커 스크롤)
- 플레인 CSS + 디자인 토큰 (`src/index.css`)
- 폰트 self-host: Pretendard Variable(한글, dynamic subset) + Inter Variable(라틴)
- 아이콘: lucide-react (GitHub 마크만 `src/components/BrandIcons.jsx`에 인라인)

## 개발

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # -> docs/ (GitHub Pages 배포 대상)
npm run preview  # 빌드 결과 확인
```

## 배포

`vite build`가 `docs/`로 산출물을 생성하고 GitHub Pages가 그 폴더를 서빙합니다.
커스텀 도메인은 `public/CNAME`으로 관리합니다.

**배포 전 반드시 `npm run build`를 실행하고 `docs/` 변경까지 커밋해야 합니다.**
소스만 커밋하면 운영 사이트에 반영되지 않습니다.

## 콘텐츠 수정

모든 카피는 데이터 파일 두 개에 모여 있습니다. 컴포넌트를 건드릴 필요가 없습니다.

| 파일 | 내용 |
|------|------|
| `src/data/company.js` | 브랜드명, 내비, Hero, Problem, Why Us, Process, Services, Founder, FAQ, Contact |
| `src/data/caseStudies.js` | 문제 해결 사례 (문제 → 원인 → 정의 → 검증 → 구축 → 성과) |

### 지켜야 할 규칙

1. **성과 수치는 실측값만.** `caseStudies.js`의 `metrics`는 측정한 값이 있을 때만 채웁니다.
   비어 있으면 UI가 렌더하지 않습니다. 추정치를 넣지 않습니다.
2. **사례는 자체 구축 프로젝트입니다.** 수주한 고객 사례가 아니므로 고객사가 있었던 것처럼
   쓰지 않습니다. 각 사례의 `kind` 필드에 성격을 명시합니다.
3. **표면 카피에 기술 용어를 쓰지 않습니다.** 모델명·프레임워크는 `stack`에만 두고,
   모달 하단의 접힌 영역에서만 노출됩니다.

### 상담 폼 연결

`src/data/company.js`의 `contact.tallyFormId`에 Tally 폼 ID를 넣으면 Contact 섹션에
폼이 임베드됩니다. 비어 있으면 카카오톡·메일 버튼으로 자동 폴백하므로 값이 없어도 동작합니다.

폼을 붙일 때 `index.html`의 CSP `frame-src`에 이미 `https://tally.so`가 허용돼 있습니다.
Tally의 자동 높이 조절 스크립트는 `script-src 'self'` 때문에 동작하지 않으므로
iframe 높이는 고정값을 씁니다.

### OG 이미지 재생성

`scripts/make-og.mjs`가 헤드리스 Chrome으로 `public/og.png`(1200×630)를 만듭니다.

```bash
node scripts/make-og.mjs
```
