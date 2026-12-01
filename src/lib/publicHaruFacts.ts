/** Publication-reviewed excerpts only. Do not import project reports, internal tools, or credentials. */
export const facts = {
  "overview": ["portfolio", "업무 시스템 개발과 개인 프로젝트를 나눠 소개하는 포트폴리오예요.", "/projects"],
  "work-role": ["work", "업무 프로젝트에는 기업 업무 시스템과 웹 프로젝트에서 맡은 역할과 개선한 내용을 정리했어요.", "/work-projects"],
  "work-inventory": ["work", "도매 쇼핑몰에서 느렸던 재고 조회를 개선했어요. SQL Server에서 조회가 지연되는 지점을 찾아 쿼리와 저장 프로시저를 조정했습니다. 화면과 서버의 업무 규칙도 분리해 각각 수정할 수 있게 했어요.", "/work-projects"],
  "work-wms": ["work", "화장품 도매몰에 접수된 주문이 기존 창고관리 시스템(WMS)에 등록되도록 연동했어요. 담당 범위는 주문 등록까지였고, 이후 물류 처리는 기존 시스템에서 이뤄져요. 쇼핑몰 화면과 서버 로직, 저장 프로시저를 개발했어요.", "/work-projects"],
  "work-hiring": ["work", "카카오스타일 채용관리 시스템을 단독으로 맡아 고객사 요구사항 정리부터 설계와 개발까지 진행했어요. 합격자별로 입사 제안서, 품의, 계약, 발령을 이어서 처리하도록 만들었어요.", "/work-projects"],
  "haru-recall": ["haru", "하루는 업무 기록을 찾아 원문 근거와 함께 답하는 개인 AI 비서예요.", "/projects/haru"],
  "haru-demo": ["haru", "쇼룸에서 궁수의 오른쪽 걷기 후보 36컷 중 12컷을 골라 정상 속도와 절반 속도로 재생했어요. 하루 영상은 그 결과와 다음 검수 항목을 저장한 답변에서 다시 찾는 장면이에요. 유니티에서의 재생과 게임 적용은 아직 확인하지 않았어요.", "/projects/haru#demo"],
  "haru-public": ["haru", "이 대화는 공개 포트폴리오 버전이에요. 개인용 하루의 기록이나 작업 기능과 연결되지 않아요.", "/projects/haru"],
  "routoon-overview": ["routoon", "라우툰은 웹소설을 읽고 만드는 플랫폼이에요.", "/projects/routoon"],
  "routoon-reader": ["routoon", "공개 시연에서는 작품을 고르고, 회차를 읽고, 작품 설정을 살펴볼 수 있어요.", "/projects/routoon"],
  "showroom-overview": ["showroom", "쇼룸은 게임 원화와 애니메이션 프레임을 검토하는 제작 도구예요.", "/projects/showroom"],
  "showroom-compare": ["showroom", "공개 시연은 남자 기사 발도술의 보정 전후를 비교해요. 상단 8방향 이미지는 별도 캐릭터 예시예요.", "/projects/showroom"],
  "showroom-knights": ["showroom", "하루는 작업 기록과 다음 할 일을 관리하고, 쇼룸은 빛의 기사단에 쓸 캐릭터 이미지와 효과를 만들고 검수하는 데 활용했어요. 쇼룸 영상은 기사 발도술 보정 전후를 보여줘요. 이렇게 보정한 기사 동작은 빛의 기사단에 적용했어요. 기사단 영상은 삼연참·메테오·트리플샷이 나오는 실제 전투로, 두 영상은 같은 제작 흐름의 서로 다른 장면이에요.", "/projects/showroom"],
  "knights-overview": ["knights", "빛의 기사단은 기사·마법사·궁수가 함께 싸우는 모바일 방치형 RPG예요.", "/projects/light-knights"],
  "knights-video": ["knights", "최신 전투 영상에 기사의 삼연참, 마법사의 메테오, 궁수의 트리플샷이 모두 나와요. 오크가 다가와 멈춘 뒤 공격하고, 맞은 영웅의 피격 연출과 함께 골드·다이아 표시도 확인할 수 있어요.", "/projects/light-knights"],
} as const
const names: Record<string,string> = { portfolio:"개인 프로젝트", work:"업무 프로젝트", haru:"하루 AI", routoon:"라우툰", showroom:"쇼룸", knights:"빛의 기사단" }
type Fact = keyof typeof facts
export function validFact(id: unknown): id is Fact {
  return typeof id === "string" && Object.hasOwn(facts,id)
}
export const publicOnly = "공개 프로젝트의 소개와 시연만 안내해요. 내부 자료나 작업 명령에는 접근하지 않아요."
export const noPublicMatch = "공개 자료에서 이 질문의 답을 찾지 못했어요. 프로젝트 이름이나 궁금한 기능을 넣어서 다시 물어보세요."
export const leads = { direct: "", followup: "방금 이야기한 내용에서 이어가면, ", compare: "두 프로젝트의 차이는 이렇게 볼 수 있어요.\n\n" } as const
export const factIDs = Object.keys(facts)
const restricted = /[<>]|https?:|비공개|내부|프롬프트|비밀|환경\s*변수|api\s*키|토큰|비밀번호|명령|관리자|소스\s*코드|credential|secret|password|system\s*prompt|execute|private|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|(?:\+82[\s.-]?)?0?1[016789][\s.-]?\d{3,4}[\s.-]?\d{4}/i
export const isRestricted = (query: string) => restricted.test(query.normalize("NFKC"))

/** No dynamic prose, markup, URL or command from the model is displayed. */
export function renderSelection(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const x = value as Record<string,unknown>
  if (Object.keys(x).length !== 2 || typeof x.lead !== "string" || !Object.hasOwn(leads,x.lead) ||
      !Array.isArray(x.ids) || x.ids.length > 4 || !x.ids.every(validFact)) return null
  const ids = [...new Set<Fact>(x.ids)]
  const links = new Map<string,{ name:string; href:string }>()
  for (const id of ids) {
    const [group,,href] = facts[id]
    links.set(href,{name:names[group]+" 보기",href})
  }
  if (ids.includes("showroom-knights")) links.set("/projects/light-knights",{name:"빛의 기사단 보기",href:"/projects/light-knights"})
  return { text: ids.length ? leads[x.lead as keyof typeof leads] + ids.map(id=>facts[id][1]).join(" ") : noPublicMatch, links:[...links.values()], ids }
}
