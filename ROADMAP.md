# 개발자 웹 이력서 개발 로드맵

## 기술 스택

- HTML5
- CSS3
- JavaScript (Vanilla)
- Tailwind CSS (CDN)

---

## 프로젝트 구조

```
resume/
├── index.html          # 메인 이력서 페이지
├── css/
│   └── styles.css      # 커스텀 스타일 (애니메이션, 반응형 오버라이드)
└── js/
    └── app.js          # 인터랙션 (스크롤 애니메이션, 다크모드 등)
```

---

## 이력서 섹션 구성

### 1. Header (헤더)
- 이름, 직함 (예: Frontend Developer)
- 한 줄 소개
- 연락처 링크 (이메일, GitHub, LinkedIn)

### 2. About (소개)
- 간단한 자기소개 (3~5문장)
- 핵심 가치관 / 개발 철학

### 3. Skills (기술 스택)
- 언어: JavaScript, TypeScript, HTML, CSS
- 프레임워크: React, Vue (또는 해당 없음)
- 도구: Git, VS Code, Figma
- 숙련도 표시 (진행 바 또는 태그 형태)

### 4. Experience (경력)
- 회사명, 직책, 재직 기간
- 주요 업무 및 성과 (불릿 리스트)

### 5. Projects (프로젝트)
- 프로젝트명, 설명
- 사용 기술 태그
- GitHub / 데모 링크

### 6. Education (학력)
- 학교명, 전공, 졸업연도

### 7. Contact (연락처)
- 이메일, GitHub, LinkedIn
- 간단한 연락 유도 문구

---

## 개발 단계

### Phase 1 — 마크업 및 레이아웃
- [ ] `index.html` 기본 구조 작성 (헤더, 네비게이션, 섹션, 푸터)
- [ ] Tailwind CSS CDN 연결
- [ ] 각 섹션 골격 HTML 작성
- [ ] 반응형 레이아웃 적용 (모바일 우선)

### Phase 2 — 스타일링
- [ ] 컬러 팔레트 및 타이포그래피 정의
- [ ] 헤더 히어로 영역 디자인
- [ ] 각 섹션 카드/레이아웃 스타일 적용
- [ ] 다크모드 지원 (`dark:` Tailwind 클래스)
- [ ] `css/styles.css`에 커스텀 애니메이션 작성

### Phase 3 — 인터랙션
- [ ] 스크롤 시 섹션 페이드인 애니메이션 (Intersection Observer)
- [ ] 상단 고정 네비게이션 + 스크롤 시 배경색 변경
- [ ] 다크모드 토글 버튼
- [ ] 섹션 이동 스크롤 링크 (Smooth Scroll)

### Phase 4 — 마무리
- [ ] 크로스 브라우저 확인 (Chrome, Safari, Firefox)
- [ ] 모바일 반응형 최종 점검
- [ ] 접근성 확인 (alt 속성, 색상 대비)
- [ ] 정적 파일 서버로 로컬 테스트

---

## 디자인 가이드

| 항목 | 값 |
|------|-----|
| 기본 폰트 | `Inter`, `Noto Sans KR` (Google Fonts) |
| 주 색상 | Indigo (`#6366f1`) |
| 배경 (라이트) | `#ffffff` / `#f9fafb` |
| 배경 (다크) | `#111827` |
| 텍스트 | `#111827` / 다크 `#f9fafb` |

---

## 이력서 샘플 내용

```
이름:       김개발
직함:       Frontend Developer
이메일:     dev@example.com
GitHub:     github.com/devkim
LinkedIn:   linkedin.com/in/devkim

소개:
웹 사용자 경험에 관심이 많은 3년차 프론트엔드 개발자입니다.
깔끔한 코드와 직관적인 UI 구현을 중요하게 생각합니다.

경력:
- (주)테크스타트  |  Frontend Developer  |  2022.03 ~ 현재
  · React 기반 SPA 개발 및 유지보수
  · Tailwind CSS 도입으로 스타일 작업 시간 40% 단축

프로젝트:
- 버킷리스트 앱  |  HTML/CSS/JS  |  github.com/devkim/bucket-list
  인생 목표를 기록하고 관리하는 순수 프론트엔드 웹앱

학력:
- 한국대학교  |  컴퓨터공학과  |  2018 ~ 2022
```

---

## 참고 사항

- 버킷리스트 프로젝트와 동일하게 **빌드 도구 없이** `index.html` 직접 실행
- Tailwind는 CDN 방식 사용 (`<script src="https://cdn.tailwindcss.com">`)
- 스크립트는 전역 스코프 사용, `storage.js` → `app.js` 로드 순서 유지 패턴 참고
