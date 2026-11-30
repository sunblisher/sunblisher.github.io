const IMG = "/src/assets/images/home";

// imgs("sealecon", [1, 2], "app") → [{ src: ".../sealecon_01.jpg", type: "app" }, ...]
// 번호 대신 문자열을 넣으면 그대로 파일명으로 사용 (예: "03.png", "08_1")
const imgs = (prefix, nums, type) =>
  nums.map((n) => {
    const name = typeof n === "number" ? String(n).padStart(2, "0") : n;
    const file = name.includes(".") ? name : `${name}.jpg`;
    return { src: `${IMG}/${prefix}_${file}`, type };
  });

const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const categories = [
  { key: "all", label: "전체" },
  { key: "uiux", label: "UI·UX" },
  { key: "publishing", label: "퍼블리싱" },
  { key: "graphic", label: "그래픽·프로모션" },
];

/*
 * 프로젝트 데이터 필드
 * - categories: "uiux" | "publishing" | "graphic" (복수 가능)
 * - hidden: 목록에서 숨김 (데이터·파일은 유지)
 * - featured: 대표 프로젝트 영역에 노출
 * - live: 실서비스 운영 중 (카드에 Live 표시)
 * - status: "preparing" → 이미지 준비 중 상태로 노출
 * - company: 상세 개요에만 표시
 * - role: { plan, design, build } 담당 역할
 * - labels: 작업 형태 (반응형, 리디자인 등)
 * - problem / ai / outcome: 문자열 배열, 있을 때만 상세에 표시
 * - intents: [{ screen, type, goal, intent, methods: [] }] 디자인 의도
 * - before: { issues: [], imgs: [] } 리디자인 전 문제점/이미지
 */
const allProjects = [
  // ── 현 회사 (인하우스) ─────────────────────────────
  {
    id: "h2",
    title: "요금제·유심·eSIM 가입 프로세스 고도화",
    desc: "외주 기획자·개발자와 협업해 가입 플로우를 개선하고 UI/UX를 고도화한 프로젝트",
    company: "통신사 (재직 중)",
    categories: ["uiux", "publishing"],
    status: "preparing",
    role: {
      plan: "외주 기획자와 플로우 개선 협업",
      design: "UI/UX 디자인 전담",
      build: "퍼블리싱 전담 · 동적 스크립트 AI 활용",
    },
    labels: ["인하우스", "레거시 .NET 환경"],
    tools: ["html", "css", "javascript", "gpt", "copilot"],
    problem: [
      "요금제·유심·eSIM 가입 과정의 플로우 개선과 UI 고도화가 필요했습니다.",
      "프레임워크 없는 레거시 .NET 환경이라 기본 CSS/JS로 화면을 구현해야 했습니다.",
    ],
    ai: [
      "GPT와 구현 방향을 정리한 뒤, Copilot에 전달할 지시문을 먼저 설계했습니다.",
      "동적 스크립트는 Copilot으로 구현했습니다.",
      "처음부터 끝까지 AI에 맡기면 화면마다 코드 구조가 달라지는 문제가 있었습니다. 그래서 공통 UI를 컴포넌트로 먼저 정의하고, 그 단위로만 생성하도록 지시해 일관성을 유지했습니다.",
    ],
    outcome: [
      "개발자 리소스 없이도 디자이너가 동적 화면까지 구현할 수 있게 됐습니다.",
      "데이터 처리를 제외한 프론트엔드 영역의 다수 업무를 직접 수행했습니다.",
    ],
  },
  {
    id: "h3",
    title: "프로모션·배너 디자인",
    desc: "인하우스 프로모션 페이지, 배너, 썸네일 디자인",
    company: "통신사 (재직 중)",
    categories: ["graphic"],
    status: "preparing",
    role: { design: "디자인 전담" },
    labels: ["인하우스"],
    tools: ["photoshop", "gpt"],
    ai: [
      "GPT로 배너를 통이미지로 만들지 않고 배경·오브젝트 등 작은 단위의 에셋으로 제작합니다.",
      "에셋을 패밀리 단위로 관리해 프로모션 간 톤앤매너를 일관되게 유지합니다.",
      "최종 배치와 완성은 직접 진행합니다.",
    ],
  },

  {
    // TODO: 기간, 사용 툴, 설명 확인 후 입력
    id: "h4",
    title: "유심 카드 디자인",
    desc: "통신사 유심 카드 디자인",
    company: "통신사 (재직 중)",
    categories: ["graphic"],
    status: "preparing",
    role: { design: "디자인 전담" },
    labels: ["인하우스"],
  },

  // ── 대표 프로젝트 ─────────────────────────────────
  {
    id: "1",
    title: "실리콘 APP",
    desc: "모바일쿠폰을 자동으로 찾아 스마트하게 관리할 수 있는 어플",
    period: "2025.01 - 2025.05",
    categories: ["uiux"],
    featured: true,
    live: true,
    role: { plan: "화면설계 일부 참여", design: "UI 디자인 전담" },
    labels: ["앱"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/sealecon_thumbnail.png`,
    // TODO 검토 필요: 화면을 보고 작성한 디자인 의도 초안
    intents: [
      {
        screen: "기프티콘 자동 탐색",
        type: "기능 진입·대기 화면",
        goal: "앱의 핵심 기능을 이해하고 탐색 진행 상황을 파악",
        intent: "첫 행동을 명확히 하고, 기다림에 대한 불안을 줄인다",
        methods: [
          "'숨어있는 기프티콘을 찾아볼까요?' 질문형 카피와 중앙 단일 액션으로 첫 행동을 명확히",
          "탐색 중 진행률(%)과 발견 개수를 실시간으로 노출해 대기 시간을 예측 가능하게",
          "3D 쿠폰 오브젝트로 기능의 성격을 직관적으로 전달",
          "'앱을 열 때마다 자동으로 찾기' 토글을 하단에 배치해 반복 사용 설정을 한 번에",
        ],
      },
      {
        screen: "업로드 이미지 선택",
        type: "선택·확인 화면",
        goal: "등록할 쿠폰을 빠르게 고르기",
        intent: "선택 실수를 줄이고 완료까지의 동선을 짧게",
        methods: [
          "바코드 이미지를 그리드 썸네일로 나열해 한눈에 비교",
          "체크 표시로 선택 상태를 즉시 확인",
          "'전체 선택'과 선택 개수를 표시한 '다음으로' 버튼을 하단 엄지 영역에 고정",
        ],
      },
    ],
    imgs: imgs(
      "sealecon",
      [1, 2, "03.png", ...range(4, 12), "13.png", ...range(14, 17), "18.png", ...range(19, 26)],
      "app"
    ),
    link: "https://apps.apple.com/kr/app/%EC%8B%A4%EB%A6%AC%EC%BD%98-%EB%82%B4-%EC%86%90-%EC%95%88%EC%9D%98-%EC%BF%A0%ED%8F%B0%EB%A7%A4%EB%8B%88%EC%A0%80/id6744006001",
  },
  {
    id: "4",
    title: "데버 Gift 사이트",
    desc: "개인/단체 주문이 가능한 기프티콘 발송 사이트",
    period: "2025.07 - 2025.08",
    company: "데버",
    categories: ["uiux"],
    featured: true,
    live: true,
    role: { plan: "화면설계 주도", design: "UI 디자인 전담" },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/deverGift_thumbnail.png`,
    // TODO 검토 필요: 화면을 보고 작성한 디자인 의도 초안
    intents: [
      {
        screen: "메인 · 가격대별 추천",
        type: "탐색형 커머스 화면",
        goal: "예산 안에서 보낼 선물을 빠르게 고르기",
        intent:
          "선물 구매자는 '무엇을'보다 '얼마짜리'를 먼저 정한다는 점에 착안해 가격대를 첫 진입점으로",
        methods: [
          "상단에 가격대 탭(1만~4만 원 이상)을 둬 첫 화면에서 예산 기준 선택을 유도",
          "할인율은 주황색, 판매가는 굵게 처리해 가격 비교 시선 흐름을 단축",
          "브랜드 카테고리는 로고 아이콘 그리드로 구성해 텍스트를 읽지 않고도 인지 가능",
          "정렬 옵션(인기순·최신순·가격순)을 목록 바로 위에 둬 탐색 중 재정렬 부담 감소",
        ],
      },
      {
        screen: "PC 퀵 내비게이션",
        type: "탐색 보조 UI",
        goal: "긴 상품 페이지에서 원하는 영역으로 바로 이동",
        intent: "스크롤 피로를 줄이고 현재 위치를 인지시키기",
        methods: [
          "가격대별 추천·카테고리/브랜드·전체상품 앵커 메뉴를 좌측에 고정",
          "광고 배너를 콘텐츠와 분리된 영역에 배치해 탐색 흐름을 방해하지 않도록",
        ],
      },
    ],
    imgs: [
      ...imgs("deverGift", [...range(1, 8), "08_1", "08_2", ...range(9, 18)], "desktop"),
      ...imgs("deverGift", range(19, 22), "app"),
    ],
    link: "https://gift.dever.team/#price-range-recommendation",
  },
  {
    id: "3",
    title: "데버 Careers 사이트",
    desc: "기업 비전과 문화를 담은 채용/영입 전용 사이트",
    period: "2024.12",
    company: "데버",
    categories: ["uiux"],
    featured: true,
    live: true,
    role: { plan: "화면설계 주도", design: "UI 디자인 전담" },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/deverCareers_thumbnail.png`,
    // TODO 검토 필요: 화면을 보고 작성한 디자인 의도 초안
    intents: [
      {
        screen: "메인 · 기업 문화 소개",
        type: "브랜딩 화면",
        goal: "회사의 분위기와 가치를 짧은 시간 안에 파악",
        intent: "긴 설명보다 이미지와 키워드로 문화를 전달",
        methods: [
          "어두운 톤의 실사 이미지 위 한 줄 메시지로 첫 화면 인상을 집중",
          "'기술 그 이상의 가치'를 카드형 이미지 그리드로 구성해 키워드 단위로 훑어보기 쉽게",
          "일하는 방식 4가지를 번호가 붙은 카드로 나눠 순서대로 읽히도록",
          "구성원 인터뷰 카드 슬라이드로 실제 사람의 이야기를 통한 신뢰 형성",
          "우측 하단 '지원하기' 플로팅 버튼으로 어느 지점에서든 지원 동선 확보",
        ],
      },
    ],
    imgs: imgs("deverCareers", range(1, 22), "desktop"),
    link: "https://careers.dever.team/",
  },
  {
    id: "2",
    title: "온기 랜딩페이지",
    desc: "기부 플랫폼 홍보용 랜딩페이지",
    period: "2025.10",
    categories: ["uiux"],
    featured: true,
    live: true,
    role: { plan: "화면설계 전담", design: "UI 디자인 전담" },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/ongi_thumbnail.png`,
    // TODO 검토 필요: 화면을 보고 작성한 디자인 의도 초안
    intents: [
      {
        screen: "Why ON:GI · 서비스 소개",
        type: "설득형 랜딩 화면",
        goal: "서비스가 왜 필요한지 이해하고 도입을 검토",
        intent: "문제 공감 → 해결 → 신뢰 → 행동 순서의 스토리 구조",
        methods: [
          "'QR 하나로 간편하게, 단 2초만에' 핵심 가치를 첫 화면 헤드라인으로",
          "기존 방식의 불편을 질문 리스트로 제시하고 바로 옆에 해결 답변을 짝지어 배치",
          "결제 과정을 아이콘 5단계 플로우로 시각화해 '간단하다'를 증명",
          "기존 결제방식과의 비교표에서 ON:GI 열을 브랜드 컬러로 강조",
          "실사용자 리뷰·파트너사 로고로 신뢰를 확보한 뒤 문의 폼과 도입 CTA로 마무리",
        ],
      },
    ],
    imgs: imgs("ongi", [1, "02.png", 3, 4], "desktop"),
    link: "https://www.ongi.site/",
  },
  {
    id: "9",
    title: "온기 관리자페이지",
    desc: "기부관련하여 여러개의 관리자페이지로 구성됐으며, 관리자페이지들의 데이터 로직을 고려하여 제작된 관리 플랫폼",
    period: "2025.09",
    categories: ["uiux"],
    featured: true,
    role: { plan: "화면설계 공동 참여", design: "UI 디자인 전담" },
    labels: ["출시 전", "일부 반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/ongiAdmin_thumbnail.png`,
    imgs: [
      ...imgs("ongiAdmin", range(1, 12), "desktop"),
      ...imgs("ongiAdmin", range(13, 20), "wide"),
    ],
  },

  // ── UI·UX ──────────────────────────────────────
  {
    id: "5",
    title: "헤이홀더 커뮤니티 사이트",
    desc: "주주가 쉽고 빠르게 의결권을 행사하고 기업 가치 제고에 참여할 수 있도록 돕는 플랫폼",
    period: "2025.07",
    categories: ["uiux"],
    role: { plan: "기존 서비스 구조 기반", design: "UI 리디자인 전담" },
    labels: ["출시 전", "리디자인", "PC 최적화"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/heyholder_thumbnail.png`,
    // before: { issues: ["기존 문제점"], imgs: [{ src: "...", type: "wide" }] },
    imgs: imgs("heyholder", range(1, 5), "wide"),
  },
  {
    id: "6",
    title: "임상시험 데이터 관리 솔루션",
    desc: "임상시험 데이터 수집/관리등을 지원하는 관리 솔루션",
    period: "2025.08",
    categories: ["uiux"],
    role: { plan: "화면설계 주도", design: "UI 디자인 전담" },
    labels: ["PC 최적화"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/dataAdmin_thumbnail.png`,
    imgs: imgs("dataAdmin", range(2, 15), "wide"),
  },
  {
    id: "7",
    title: "통합 관리자페이지",
    desc: "여러개의 플랫폼을 통합적으로 관리하고 인사관리를 처리할 수 있는 통합 관리 솔루션",
    period: "2025.07",
    categories: ["uiux"],
    role: { plan: "외부 기획 기반", design: "UI 디자인 전담" },
    labels: ["PC 최적화"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/admin_thumbnail.png`,
    imgs: [
      ...imgs("admin", range(1, 6), "wide"),
      ...imgs("admin", [7, 8], "desktop"),
      ...imgs("admin", [9], "wide"),
    ],
  },
  {
    id: "8",
    title: "데버 Accounts 사이트",
    desc: "관련 솔루션의 통합 로그인/계정 설정을 할 수 있는 통합 로그인 플랫폼",
    period: "2024.10",
    company: "데버",
    categories: ["uiux"],
    live: true,
    role: { plan: "외부 기획 기반", design: "UI 디자인 전담" },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/accounts_thumbnail.png`,
    imgs: [
      ...imgs("accounts", range(1, 6), "desktop"),
      ...imgs("accounts", range(7, 11), "wide"),
    ],
    link: "https://accounts.dever.team/auth/login",
  },
  {
    id: "10",
    title: "데버 고객센터 사이트",
    desc: "솔루션별 자주묻는질문/1:1문의를 지원하는 고객센터",
    period: "2024.10",
    company: "데버",
    categories: ["uiux"],
    live: true,
    role: { plan: "화면기획 공동 참여", design: "UI 디자인 전담" },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/deverCs_thumbnail.png`,
    imgs: [
      ...imgs("deverCs", [...range(1, 12), 14, 15], "desktop"),
      ...imgs("deverCs", [13], "wide"),
    ],
    link: "https://cs.dever.team/",
  },
  {
    id: "11",
    title: "데버 Tech 기술블로그",
    desc: "사내 기술과 프로젝트 인사이트를 공유하는 기업형 테크 블로그",
    period: "2025.01",
    company: "데버",
    categories: ["uiux"],
    live: true,
    role: { plan: "화면기획 전담", design: "UI 디자인 전담" },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/deverTech_thumbnail.png`,
    imgs: imgs("deverTech", range(1, 4), "desktop"),
    link: "https://tech.dever.team/",
  },
  {
    id: "15",
    title: "함께하는 요양보호사교육원 사이트",
    desc: "기존 기능은 유지하며, UI/UX를 재정의한 교육원 사이트",
    period: "2025.06",
    categories: ["uiux"],
    role: { plan: "기존 서비스 구조 기반", design: "UI 리디자인 주도" },
    labels: ["출시 전", "반응형", "리디자인"],
    tools: ["photoshop", "illustrator", "figma"],
    thumbnail: `${IMG}/together_thumbnail.png`,
    // before: { issues: ["기존 문제점"], imgs: [{ src: "...", type: "desktop" }] },
    imgs: imgs("together", range(1, 28), "desktop"),
  },

  // ── 퍼블리싱 ────────────────────────────────────
  {
    id: "12",
    title: "인쇄 주문제작 사이트",
    desc: "아이콘 형태 위주의 인쇄 주문 제작 사이트",
    period: "2025.03 - 2025.05",
    categories: ["uiux", "publishing"],
    role: {
      plan: "화면기획 공동 참여",
      design: "UI 디자인 주도",
      build: "퍼블리싱 공동 참여",
    },
    labels: ["출시 전", "반응형"],
    tools: ["photoshop", "illustrator", "figma", "html", "css", "javascript"],
    thumbnail: `${IMG}/print_thumbnail.png`,
    link: "/src/publishing/paperseven/Home/Home.html",
  },
  {
    id: "13",
    title: "인쇄 주문제작 사이트2",
    desc: "실사형/목업 위주의 인쇄 주문 제작 사이트",
    period: "2025.01 - 2025.02",
    categories: ["uiux", "publishing"],
    role: {
      plan: "화면기획 공동 참여",
      design: "UI 디자인 주도",
      build: "퍼블리싱 공동 참여",
    },
    labels: ["출시 전", "반응형"],
    tools: ["photoshop", "illustrator", "figma", "html", "css", "javascript"],
    thumbnail: `${IMG}/print2_thumbnail.png`,
    link: "/src/publishing/boxguide/Home/Home.html",
  },
  {
    id: "17",
    title: "JNSONS KOREA 사이트",
    desc: "미용 관련 소품을 볼 수 있으며, 기업 정보를 확인할 수 있는 사이트",
    period: "2024.07",
    categories: ["uiux", "publishing"],
    live: true,
    role: {
      plan: "화면기획 주도",
      design: "UI 디자인 전담",
      build: "퍼블리싱 전담",
    },
    labels: ["반응형"],
    tools: ["photoshop", "illustrator", "figma", "html", "css", "javascript"],
    thumbnail: `${IMG}/jnsonskorea_thumbnail.png`,
    link: "https://www.jnsonskorea.com/",
  },
  {
    id: "16",
    hidden: true,
    title: "2023 권효선 포트폴리오",
    desc: "UIUX 퍼블리셔 권효선 포트폴리오",
    period: "2023.10 - 2023.11",
    categories: ["uiux", "publishing"],
    isPersonal: true,
    role: {
      plan: "화면기획 전담",
      design: "UI 디자인 전담",
      build: "퍼블리싱 전담",
    },
    labels: ["사이드프로젝트", "반응형"],
    tools: ["photoshop", "illustrator", "figma", "html", "css", "javascript"],
    thumbnail: `${IMG}/2024portfolio_thumbnail.png`,
    link: "/src/publishing/portpolio/home.html",
  },

  // ── 그래픽·프로모션 ──────────────────────────────
  {
    id: "14",
    title: "실리콘 BI구축",
    desc: "실리콘 서비스의 브랜드아이덴티티 구축",
    period: "2025.01",
    categories: ["graphic"],
    role: { plan: "기획 공동 참여", design: "BI 디자인 전담" },
    tools: ["photoshop", "illustrator"],
    thumbnail: `${IMG}/sealeconBi_thumbnail.png`,
    imgs: imgs("sealeconBi", ["01.png"], "wide"),
  },
  {
    id: "19",
    hidden: true,
    title: "아로마티카 이벤트페이지",
    desc: "기존 이벤트를 재해석/리디자인한 아로마티카 이벤트페이지",
    period: "2023.09",
    categories: ["graphic"],
    isPersonal: true,
    role: { plan: "화면기획 전담", design: "디자인 전담" },
    labels: ["사이드프로젝트"],
    tools: ["photoshop", "illustrator"],
    thumbnail: `${IMG}/aromatica_thumbnail.png`,
    imgs: imgs("aromatica", [1], "wide"),
  },
  {
    id: "20",
    title: "마리끌레르 22fw 컬렉션 인트로",
    desc: "시즌 컬렉션의 브랜드 무드와 컨셉을 녹여낸 브랜드 인트로",
    period: "2022.07",
    categories: ["graphic"],
    role: { design: "디자인 전담" },
    tools: ["photoshop"],
    thumbnail: `${IMG}/graphic01_thumbnail.png`,
  },
  {
    id: "21",
    title: "마리끌레르 22ss 컬렉션 인트로",
    desc: "시즌 컬렉션의 브랜드 무드와 컨셉을 녹여낸 브랜드 인트로",
    period: "2022.01",
    categories: ["graphic"],
    role: { design: "디자인 전담" },
    tools: ["photoshop"],
    thumbnail: `${IMG}/graphic02_thumbnail.png`,
  },
  {
    id: "22",
    title: "시엔 23ss 컬렉션 인트로",
    desc: "시즌 컬렉션의 브랜드 무드와 컨셉을 녹여낸 브랜드 인트로",
    period: "2023.01",
    categories: ["graphic"],
    role: { design: "디자인 전담" },
    tools: ["photoshop"],
    thumbnail: `${IMG}/graphic03_thumbnail.png`,
  },
  {
    id: "23",
    title: "마리끌레르 23ss 컬렉션 인트로",
    desc: "시즌 컬렉션의 브랜드 무드와 컨셉을 녹여낸 브랜드 인트로",
    period: "2023.01",
    categories: ["graphic"],
    role: { design: "디자인 전담" },
    tools: ["photoshop"],
    thumbnail: `${IMG}/graphic04_thumbnail.png`,
  },
];

export const projects = allProjects.filter((item) => !item.hidden);
