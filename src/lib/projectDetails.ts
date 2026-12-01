import { haruProject } from "@/lib/haru"

export type ProjectStatusVariant = "default" | "info" | "success" | "warning"

export type ProjectScreenshot = {
  src: string
  alt: string
  caption: string
}

export type TechGroup = {
  name: string
  items: string[]
}

export type ArchitectureStep = {
  title: string
  description: string
}

export type ProjectDecision = {
  title: string
  reason: string
}

export type ProjectDetail = {
  slug: string
  title: string
  type: string
  status: string
  statusVariant: ProjectStatusVariant
  subtitle: string
  summary: string
  description: string
  role: string
  problem: string
  constraints: string[]
  decisions: ProjectDecision[]
  tags: string[]
  techGroups: TechGroup[]
  architecture: ArchitectureStep[]
  architectureNotes: string[]
  currentScope: string[]
  highlights: string[]
  screenshots: ProjectScreenshot[]
  screenshotNote?: string
}

export const projectDetails: ProjectDetail[] = [
  haruProject,
  {
    slug: "routoon",
    title: "Routoon",
    type: "AI / 웹소설 플랫폼",
    status: "개발 중",
    statusVariant: "info",
    subtitle: "독자 서비스와 AI 집필 도구를 연결한 웹소설 플랫폼",
    summary:
      "AI가 세계관과 이전 회차를 참고해 초안을 씁니다. 작가가 검토해 발행한 회차만 독자에게 공개됩니다.",
    description:
      "작가와 AI가 대화를 통해 작품의 정본을 만들고, 회차 생성·비평·품질 검증·발행 후보 선정을 하나의 제품 흐름으로 연결합니다. 독자 서비스와 작가 작업실을 함께 운영하면서 장편 문맥 유지, 세계관 일관성, 문체 자연스러움과 발행 안전성을 지속적으로 고도화하고 있습니다.",
    role: "서비스 구조 설계 · 서버와 웹 화면 개발 · AI 집필·검토 기능 구현",
    problem:
      "회차가 쌓이면 AI가 앞선 사건을 놓치거나 인물의 말투를 바꿀 수 있습니다. 기존 설정과 이전 회차를 참고해 초안을 쓰고, 공개 전에 작가가 검토하는 흐름을 만들었습니다.",
    constraints: [
      "장편 연재에서 세계관·인물·사건의 연속성을 장기간 유지해야 함",
      "AI 초안과 독자에게 공개한 원고를 따로 관리",
      "작가의 의도와 인물의 말투를 다음 회차 작성에도 반영",
      "기능을 바꾼 뒤에도 기존 회차와 발행 과정이 정상인지 확인",
    ],
    decisions: [
      {
        title: "작품의 공식 설정을 원고와 별도로 관리",
        reason:
          "세계관과 인물 설정을 따로 저장해 다음 회차를 쓸 때도 같은 기준을 씁니다.",
      },
      {
        title: "AI 초안 작성과 원고 검토를 별도 단계로 나눔",
        reason:
          "초안 작성과 검토 결과를 따로 보면 어느 단계에서 설정이나 문체가 어긋났는지 찾기 쉽습니다.",
      },
      {
        title: "검토용 초안과 공개 원고를 분리",
        reason:
          "AI가 새 초안을 만들어도 독자 화면은 바뀌지 않습니다. 작가가 검토하고 발행한 원고만 공개합니다.",
      },
    ],
    tags: ["React", "TypeScript", "ASP.NET Core", "MS SQL Server", "Neo4j", "LLM", "MCP"],
    techGroups: [
      { name: "웹 화면", items: ["React 19", "TypeScript", "Vite", "TanStack Query"] },
      { name: "서버", items: [".NET / ASP.NET Core", "C#", "REST API", "SignalR"] },
      { name: "데이터 저장", items: ["MS SQL Server", "Neo4j", "작품 설정·회차 상태"] },
      { name: "AI", items: ["LLM", "MCP", "초안 작성·검토"] },
    ],
    architecture: [
      { title: "독자 화면과 작가 작업실", description: "독자 화면과 작가 작업실을 React 애플리케이션으로 제공" },
      { title: "ASP.NET Core API", description: "서버에서 인증·작품·회차·생성 요청을 처리" },
      { title: "작품과 회차 관리", description: "작품 설정과 회차 상태, 발행 규칙, 초안 작성 절차를 나눠 관리" },
      { title: "MS SQL + Neo4j", description: "운영 상태와 세계관·관계 그래프를 역할에 맞게 저장" },
      { title: "AI 초안 작성과 검토", description: "작품 설정·인물 말투·이전 회차를 참고해 초안을 작성하고 점검" },
      { title: "작가 검토와 발행", description: "작가가 초안을 검토한 뒤 공개할 회차를 결정합니다." },
    ],
    architectureNotes: [
      "AI가 데이터베이스를 직접 수정하지 않고 애플리케이션 계층을 통해 상태를 변경합니다.",
      "정본, 생성 후보, 공개 원고를 분리해 생성 실패가 독자 공개 상태를 바로 훼손하지 않도록 설계합니다.",
      "작품 설정과 인물·사건 사이의 관계를 기록해 다음 회차에도 활용합니다.",
      "초안이 자연스럽게 읽히는지, 기존 설정과 맞는지, 사건 전개에 무리가 없는지 따로 점검합니다.",
    ],
    currentScope: [
      "작가가 AI와 대화하며 작품 설정을 정리하는 기능 개선 중",
      "회차의 문체·개연성·설정 일관성을 점검하는 기능 개선 중",
      "독자 화면: 작품 둘러보기, 회차 읽기, 설정집",
    ],
    highlights: [
      "공식 설정·인물 말투·이전 회차를 새 원고에 반영",
      "초안 작성 → 검토 → 발행 후보 선정",
      "독자 화면과 작가 작업실을 하나의 서비스로 통합",
      "세계관·사건·관계 데이터를 구조화해 장편 연재 일관성 강화",
    ],
    screenshots: [
      { src: "/projects/routoon/home.png", alt: "Routoon 메인 화면과 작품 슬라이드", caption: "메인 화면 · 실제 작품 슬라이드가 표시된 상태" },
      { src: "/projects/routoon/works.png", alt: "Routoon 공개 작품 목록 화면", caption: "공개 작품 목록" },
      { src: "/projects/routoon/work-detail.png", alt: "Routoon 공개 작품 상세 화면", caption: "공개 작품 상세" },
      { src: "/projects/routoon/reader.png", alt: "Routoon 실제 회차 읽기 화면", caption: "실제 공개 회차 읽기 화면" },
    ],
    screenshotNote: "실제 독자 화면에서 작품을 찾고 회차를 읽은 뒤 설정집을 볼 수 있습니다.",
  },
  {
    slug: "light-knights",
    title: "빛의 기사단",
    type: "모바일 RPG / Unity",
    status: "개발 중",
    statusVariant: "warning",
    subtitle: "파티 전투와 영웅 성장·편성을 구현한 모바일 RPG",
    summary: "기사·마법사·궁수로 파티를 꾸리는 Unity 모바일 RPG입니다. 공격이 명중하는 순간 체력, 피해 숫자, 피격 효과가 함께 표시되도록 구현했습니다.",
    description: "Unity에서 구현한 모바일 RPG입니다. 9:16 세로 화면에 전투, 영웅 성장과 편성 UI를 배치했습니다.",
    role: "게임 기획 · 모바일 화면 설계 · 전투 구현과 검수",
    problem: "세로 화면에서 전투를 가리지 않으면서 행동 순서, 체력과 스킬 상태를 한눈에 읽을 수 있도록 화면을 구성했습니다.",
    constraints: ["모바일 가독성과 터치 영역 검수"],
    decisions: [{title:"피해 판정과 전투 연출 분리",reason:"실제 명중을 기준으로 체력과 피해 숫자, 피격 효과를 표시합니다. 전투 규칙을 바꾸지 않고 연출을 조정할 수 있습니다."}],
    tags: ["Unity", "C#", "Android", "모바일 UI"],
    techGroups: [{name:"게임 개발",items:["Unity", "C#", "Android"]}],
    architecture: [{title:"전투",description:"전투 화면과 진행 상태"},{title:"영웅 성장·편성",description:"영웅 선택과 성장, 위치 배치"}],
    architectureNotes: ["행동 순서는 화면 상단에, 스킬과 재사용 대기시간은 하단에 배치해 전투 영역을 확보했습니다."],
    currentScope: ["세로 전투: 행동 순서, 스킬, 체력, 피해 수치 표시", "기사 삼연참·마법사 메테오·궁수 트리플샷, 오크 접근과 피격 연출", "영웅 성장과 파티 편성"],
    highlights: ["전투·성장·편성을 연결한 모바일 화면 구성"],
    screenshots: [
      {
        src: "/projects/light-knights/portrait-meteor.webp",
        alt: "빛의 기사단 세로 전투에서 마법사의 메테오가 오크에게 명중하는 장면",
        caption: "마법사 · 메테오 명중",
      },
      {
        src: "/projects/light-knights/portrait-triple-shot.webp",
        alt: "빛의 기사단 세로 전투에서 궁수의 트리플샷이 오크에게 명중하는 장면",
        caption: "궁수 · 트리플샷 명중",
      },
    ],
  },
  {
    slug: "showroom",
    title: "ShowRoom",
    type: "AI / 게임 에셋",
    status: "개발 중",
    statusVariant: "warning",
    subtitle: "게임 캐릭터 그림과 동작을 만들고 검수하는 도구",
    summary:
      "빛의 기사단에 쓸 2D 캐릭터 이미지와 효과를 만들고 검수하는 데 활용한 Windows 도구입니다. 이 페이지에서는 기사 발도술 32프레임의 보정 전후를 보여줍니다.",
    description:
      "WPF 화면에서 원화와 후보 프레임을 골라 재생하고 보정 전후를 비교합니다. 작업 상태와 후보 버전은 실행 서비스에 기록하고, 검수한 결과를 Unity에 전달할 수 있게 구성했습니다.",
    role: "Windows 앱 구조 설계 · WPF 화면 개발 · 제작과 검수 도구 구현",
    problem:
      "캐릭터가 고개를 돌리거나 움직일 때 얼굴과 의상, 장비가 달라지면 같은 캐릭터로 보이지 않습니다. 원화와 여러 동작을 비교하고, 수정 전후를 확인한 뒤 Unity에 넘길 수 있도록 제작 흐름을 만들었습니다.",
    constraints: [
      "원화의 인상과 캐릭터 정체성을 여러 방향·액션에서도 유지해야 함",
      "같은 PC와 도구에서 제작과 검수를 반복할 수 있어야 함",
      "도구마다 실패한 작업을 확인하고 다시 실행할 수 있어야 함",
      "2D 제작과 3D·2.5D 실험을 구분하고 작업 기록은 같은 방식으로 관리",
    ],
    decisions: [
      {
        title: "검수 화면과 작업 실행을 분리",
        reason:
          "WPF 화면은 요청을 보내고 결과를 보여줍니다. 실행 서비스가 요청과 작업 상태를 관리해 도구를 바꾸거나 실패한 작업을 복구하기 쉽습니다.",
      },
      {
        title: "수정할 때마다 새 버전으로 저장",
        reason:
          "수정 전 결과를 덮어쓰지 않아 원화와 비교하거나, 이전 버전과 승인 기록을 다시 확인할 수 있습니다.",
      },
      {
        title: "도구별로 작업을 나누고 검수 후 전달",
        reason:
          "이미지 생성·방향 변환·동작 제작을 나눠 실행합니다. 검수 기준을 통과한 결과만 다음 단계로 넘깁니다.",
      },
    ],
    tags: [".NET 10", "WPF", "C#", "WebView2", "SQLite", "MCP", "Unity", "Blender", "ComfyUI"],
    techGroups: [
      { name: "Windows 화면", items: [".NET 10 Windows", "WPF / XAML", "WebView2", "작업·검수 화면"] },
      { name: "작업 실행", items: ["C#", "Microsoft.Extensions.Hosting", "프로세스 간 통신(IPC)"] },
      { name: "작업 기록과 파일 저장", items: ["SQLite", "로컬 이미지·영상 저장소"] },
      { name: "제작 도구", items: ["MCP", "명령줄 생성 도구(CLI)", "ComfyUI", "Blender", "SAM 계열 도구"] },
      { name: "게임 적용", items: ["Unity", "PNG 프레임", "스프라이트 아틀라스", "2D·2.5D·3D"] },
    ],
    architecture: [
      { title: "WPF 작업 화면", description: "원화 입력, 작업 계획, 진행 상태, 비교·검수와 승인 UI" },
      { title: "작업 요청과 결과 조회", description: "화면에서 작업을 요청하고 실행 서비스에서 결과를 조회" },
      { title: "작업 실행 서비스", description: "작업 요청과 진행 상태, 실행 한도, 재시도·취소를 한곳에서 관리" },
      { title: "작업 기록과 이미지 저장", description: "작업 상태, 결과 버전과 검수 기록은 SQLite에 저장합니다. 이미지와 영상은 별도의 로컬 저장소에 두고, 파일 이름이 달라도 내용이 같으면 중복 저장하지 않습니다." },
      { title: "도구별 작업 실행", description: "이미지 생성·Blender 작업·2D 동작 제작을 도구별로 실행" },
      { title: "결과 검수", description: "방향·외형·배경 투명도·동작 연결을 확인하고 결과 버전을 확정" },
      { title: "Unity 전달", description: "검수한 이미지와 이미지 묶음을 Unity에서 쓸 수 있게 정리" },
    ],
    architectureNotes: [
      "화면이나 생성 도구가 저장소를 직접 바꾸지 않습니다. 작업 상태는 실행 서비스가 관리합니다.",
      "이전 결과를 보관해 수정 전후를 비교하고 필요하면 되돌릴 수 있습니다.",
      "생성 모델과 검수 모델을 분리하고 기술 검증·시각 검수·사용자 승인을 서로 다른 단계로 기록합니다.",
      "현재는 2D 제작이 중심입니다. 3D·2.5D 실험 결과는 따로 검수합니다.",
    ],
    currentScope: [
      "WPF 제작·검수 화면 구현",
      "2D 캐릭터 이미지와 동작 장면 제작·검수",
      "캐릭터 방향별 결과와 모션 프레임 검수",
      "남자 기사 발도술 32프레임의 보정 전후 비교 시연",
      "작업 결과와 다음 검수 항목은 하루에 기록해 이어서 확인",
    ],
    highlights: [
      "WPF 데스크톱 제작·검수 UI와 Host 실행 계층 분리",
      "원화와 결과물의 버전·검수 이력 관리",
      "방향별·액션별 PNG 모션 프레임 생성과 품질 검토",
      "Unity 게임 자산으로 넘기기 위한 패키징·전달 구조",
    ],
    screenshots: [
      {
        src: "/projects/showroom/fullbody-reference.png",
        alt: "ShowRoom 캐릭터 원화 전신",
        caption: "기준 원화 전신 · 캐릭터 정체성과 디테일 기준",
      },
      {
        src: "/projects/showroom/directional-row.png",
        alt: "ShowRoom 방향별 캐릭터 결과",
        caption: "동일 원화를 바탕으로 만든 8방향 결과 예시",
      },
      {
        src: "/projects/showroom/motion-lab.png",
        alt: "ShowRoom WPF Motion Lab 화면",
        caption: "별도 불늑대 예시 · WPF Motion Lab 모션 프레임 검토",
      },
    ],
    screenshotNote: "빛의 기사단에 적용한 기사 발도술을 쇼룸에서 어떻게 보정했는지 보여줍니다. 쇼룸 영상은 보정 과정, 빛의 기사단 영상은 실제 전투 장면입니다.",
  },
  {
    slug: "impactsuite",
    title: "ImpactSuite",
    type: "AI / 레거시 분석",
    status: "종료된 프로젝트",
    statusVariant: "default",
    subtitle: "운영 중인 시스템을 바꾸지 않고 동작을 분석하는 도구",
    summary:
      "브라우저 조작부터 API 호출과 SQL 실행까지 이어지는 기록을 모으는 분석 도구입니다. SQL 분석 예제를 볼 수 있으며, AI가 변경 영향을 자동으로 탐색하는 기능은 설계·개발 단계에서 종료했습니다.",
    description:
      "문서가 부족한 레거시 시스템에서도 추측이 아니라 실제 실행 흐름을 근거로 분석하는 것을 목표로 설계했습니다. 브라우저 사용자 행동과 API 호출, SQL 실행을 하나의 흐름으로 연결하고 Neo4j에 의존성 그래프를 구성한 뒤, AI(MCP)가 해당 증거를 바탕으로 변경 영향과 병목 원인을 탐색하도록 설계했습니다.",
    role: "분석 도구 설계 · 실행 기록 수집 · 연결 관계 분석 · MCP 연동",
    problem:
      "오래 운영된 업무 시스템은 문서와 실제 동작이 다르거나, 화면 하나의 변경이 어떤 API와 SQL에 영향을 주는지 사람이 기억에 의존해야 하는 경우가 많습니다. 소스를 읽는 것만으로는 실제 런타임 흐름을 놓칠 수 있어 ‘실제로 실행된 증거’를 중심으로 구조를 복원할 필요가 있었습니다.",
    constraints: [
      "분석 대상 시스템의 코드는 변경하지 않음",
      "브라우저·API·SQL처럼 서로 다른 증거를 하나의 흐름으로 연결해야 함",
      "AI가 추측이 아니라 실제 실행 증거를 우선 사용하도록 해야 함",
      "관계형 로그의 나열을 변경 영향 탐색이 가능한 그래프로 전환해야 함",
    ],
    decisions: [
      {
        title: "화면 조작부터 API와 SQL 실행까지 한 흐름으로 연결",
        reason:
          "화면에서 한 조작이 어떤 API 호출과 SQL 실행으로 이어졌는지 순서대로 볼 수 있게 했습니다.",
      },
      {
        title: "Neo4j로 의존성 그래프 구성",
        reason:
          "화면·API·서비스·SQL의 관계를 단순 로그가 아니라 탐색 가능한 그래프로 만들어 변경 영향 범위를 빠르게 좁힐 수 있게 했습니다.",
      },
      {
        title: "AI가 MCP로 실행 기록을 조회하도록 연결",
        reason:
          "AI가 수집한 실행 기록과 연결 관계를 조회하도록 인터페이스를 만들었습니다. 자동 탐색은 완료하지 않았습니다.",
      },
    ],
    tags: ["C#", "ASP.NET Core", "Playwright", "Neo4j", "GraphRAG", "MCP"],
    techGroups: [
      { name: "기록 수집", items: ["Playwright", "브라우저·API·SQL 기록"] },
      { name: "서버", items: ["C#", "ASP.NET Core", ".NET", "분석 서비스"] },
      { name: "관계 분석", items: ["Neo4j", "의존성 분석", "GraphRAG"] },
      { name: "AI", items: ["MCP", "실행 기록 기반 분석"] },
    ],
    architecture: [
      { title: "화면 조작 기록", description: "사용자 행동과 화면 이동을 수집" },
      { title: "API·SQL 실행 기록", description: "행동에 연결된 서버 호출과 SQL 실행을 추적" },
      { title: "기록 형식 통일", description: "서로 다른 실행 기록을 같은 형식으로 정리" },
      { title: "Neo4j 관계 분석", description: "화면·API·서비스·SQL 간 의존성을 그래프로 구축" },
      { title: "AI로 영향 범위 확인", description: "그래프와 실행 증거를 기반으로 영향 범위·병목·원인을 탐색" },
      { title: "분석 결과 확인", description: "사람이 검토할 수 있는 근거와 분석 결과로 제공" },
    ],
    architectureNotes: [
      "분석 대상의 소스 코드는 바꾸지 않고 실행 기록을 수집합니다.",
      "AI가 임의로 구조를 추측하기보다 수집된 Browser/API/SQL 실행 증거를 우선 근거로 사용합니다.",
      "관계형 로그를 단순 나열하지 않고 Neo4j 그래프로 연결해 변경 영향 탐색을 가능하게 합니다.",
    ],
    currentScope: [
      "브라우저 행동·API·SQL 실행 흐름 연결",
      "Neo4j 기반 의존성 그래프와 영향 분석",
      "MCP를 통한 AI 탐색 인터페이스 설계·개발 기록 (자동 탐색 미완)",
    ],
    highlights: [
      "운영 코드를 건드리지 않는 실행 흐름 분석",
      "브라우저 행동 → API → SQL 실행 흐름 추적",
      "Neo4j 그래프로 의존성과 변경 영향 시각화",
      "AI(MCP)를 이용한 구조 탐색·원인 분석 자동화 설계",
    ],
    screenshots: [],
  },
]

export function getProjectDetail(slug: string) {
  return projectDetails.find((project) => project.slug === slug)
}
