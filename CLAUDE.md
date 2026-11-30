# sunblisher.github.io

퍼블리싱 포트폴리오 사이트 (GitHub Pages, https://sunblisher.github.io/)

## 기술 스택
- React 19 + Vite 7 (JSX, TypeScript 미사용)
- react-router-dom 7 (`createHashRouter`), framer-motion, gsap
- 순수 CSS (CSS 변수 기반, 프레임워크 없음)
- ESLint 9 (flat config)

## 명령어
- `npm run dev` — 개발 서버 (localhost:5173)
- `npm run build` — `dist/` 빌드
- `npm run lint` — ESLint
- 배포: `main` push 시 `.github/workflows/deploy.yml`이 빌드 후 Pages 배포

## 구조
- `src/main.jsx` → `App.jsx` → `app/router.jsx` → `layouts/DefaultLayout.jsx`
- `src/pages/` 페이지, `src/components/common|modal|project/` 공통 컴포넌트
- `src/data/` 콘텐츠 데이터: `projects.js`(프로젝트·필드 설명 주석), `profile.js`(히어로·경력), `aiWorkflow.js`
- 헤더 메뉴는 `.c_section` 순서(index)로 스크롤하므로 섹션 추가 시 기존 `c_section` 안에 `c_inner`로 넣는다.
- `src/style/common/` 토큰·리셋·레이아웃, `components/`, `pages/` 스타일
- `src/assets/` 이미지·폰트
- `src/publishing/` 정적 HTML 퍼블리싱 작업물 (빌드 시 `dist/src/publishing`으로 복사, `vite.config.js` 참고)
- `*_백업.*` 파일은 백업본이므로 수정·참조하지 않는다.

## 작업 원칙
- 기존 디자인 및 기능을 임의로 변경하지 않는다.
- 반복되는 UI는 재사용 가능한 공통 컴포넌트로 구성한다.
- 시맨틱 마크업, 웹 접근성, 반응형 웹을 고려한다.
- 불필요한 라이브러리 및 의존성을 추가하지 않는다.
- 요청 범위 외의 코드는 수정하지 않는다.
- 파일 삭제 및 Git commit, push는 사용자 승인 후 진행한다.
- 불필요한 검사, 장문의 보고서 및 문서 생성을 최소화한다.

## 콘텐츠 원칙
- 포지셔닝: 퍼블리싱 역량을 갖춘 UI/UX 디자이너. AI 결과물을 검수·판단하는 "보는 눈"을 강조한다.
- 히어로 문구는 임시이며 사용자가 직접 바꿀 수 있다 (`profile.js`).
- 기여도는 %가 아닌 역할(기획/디자인/구현)로 표기한다. 회사명은 카드가 아닌 상세에만 표시한다.
- 성과 수치·사실은 지어내지 않는다. 디자인 의도 초안은 `TODO 검토 필요` 주석으로 표시한다.

## 참고
- PATH에 git이 없으면 GitHub Desktop 내장 git 사용: `%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`
