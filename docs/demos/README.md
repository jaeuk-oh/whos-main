# 데모 자산 드롭인 폴더

여기에 데모 파일을 넣고 `src/data/portfolio.js`의 각 프로젝트 `media` 필드에 경로만 채우면
모달 상단과 카드 배지(`▶ Demo`)가 자동으로 켜집니다. (비어 있으면 아무것도 렌더링되지 않음)

## 권장 규격

- **포맷:** GIF 대신 **무음 MP4** (`H.264`) — 같은 길이에 용량 1/10, 화질 ↑
- **길이:** 10~15초 핵심 루프
- **용량:** 개당 3MB 이하 권장 (GitHub Pages 정적 배포)
- **비율:** 16:9
- **poster:** 첫 프레임 JPG/WebP (로딩 전 표시, 선택)

빌드 시 `public/` 내용은 `docs/`로 그대로 복사됩니다. 경로는 `/demos/파일명`.

## 파일명 컨벤션 (예시)

| 프로젝트 | 파일 | 촬영 타깃 |
|---|---|---|
| 영어 변형문제 | `english-exam.mp4` | 원문 입력 → 생성 → HWPX 파일 다운로드 순간 |
| 보건소 상담 | `healthcare.mp4` | AI가 먼저 질문 → 정책 판단 → 병원 추천 |
| 코드멘토링 | `code-mentoring.mp4` | Inspector에서 analyze_code → 유도 질문(정답 코드 없음) |

## media 필드 사용법

```js
// 1) 자가호스팅 MP4 (권장 — 모달 상단에 자동 루프 재생)
media: {
  type: "video",
  src: "/demos/english-exam.mp4",
  poster: "/demos/english-exam.jpg",
  caption: "원문 입력 → 유형 선택 → 생성 → HWPX 즉시 출력",
  fullDemoUrl: "",
}

// 2) 외부 링크만 (YouTube 미등록 등 — 길거나 내레이션 있는 풀버전)
media: {
  type: "youtube",
  src: "https://www.youtube.com/embed/VIDEO_ID",  // 인라인 임베드 시
  caption: "...",
  fullDemoUrl: "https://youtu.be/VIDEO_ID",        // 새 탭 '전체 시연 ↗' 버튼
}

// 3) 둘 다: 짧은 루프(src) + '전체 시연 ↗'(fullDemoUrl) 동시 노출
```

`type`: `"video"` | `"youtube"` | `"gif"` | `"image"`
