import { facts, isRestricted, renderSelection, validFact } from "./publicHaruFacts"

const dossiers = {
  showroom: {
    name:"쇼룸", url:"/projects/showroom", context:"showroom-overview",
    aliases:/쇼룸|show\s*room/i,
    role:"WPF 작업 화면과 수정 전후 비교 기능을 만들고, 검수한 이미지를 Unity에서 쓸 수 있도록 정리했어요.",
    stack:"C#·WPF로 만든 Windows 제작 도구예요. WPF에서 원화와 스프라이트를 검토하고, 고른 2D 동작을 Unity에 넘겨요.",
    design:"원화와 후보 프레임을 한 화면에서 비교하고 바로 재생하는 작업이 중심이라 Windows 작업실에 WPF를 썼어요. 기준 원화와 결과를 나란히 보면서, 움직여도 얼굴·의상·장비가 같은 캐릭터로 보이는지 확인할 수 있어요.",
    demo:"WPF 시연에서 남자 기사 발도술의 보정 전후를 볼 수 있어요. 이렇게 보정한 기사 동작은 빛의 기사단에 적용했어요. 8방향 이미지는 별도 캐릭터 예시예요.",
    status:"개발 중인 Windows 도구예요. 공개 시연은 WPF에서 기사 동작의 보정 전후를 비교하는 사례예요."
  },
  knights: {
    name:"빛의 기사단", url:"/projects/light-knights", context:"knights-overview",
    aliases:/빛의\s*기사단|기사단|light[\s-]*knights|(^|[^a-z])rpg([^a-z]|$)/i,
    role:"모바일 RPG 기획, 세로 전투 UI 방향, Unity 전투 화면과 스킬 연출의 구현 및 검수를 맡았어요.",
    stack:"Unity·C#으로 개발하는 세로형 모바일 RPG예요. 기사·마법사·궁수가 한 파티로 전투하고, 영웅 성장과 편성은 별도 화면에서 관리해요.",
    design:"실제 피해 판정과 화면 표현을 분리했어요. 실제 명중에 맞춰 체력과 피해 숫자, 이펙트가 보이도록 연결해서 연출을 다듬어도 전투 규칙은 그대로 유지할 수 있어요.",
    demo:"최신 세로 전투 영상에서 기사의 삼연참, 마법사의 메테오, 궁수의 트리플샷을 볼 수 있어요. 오크가 다가와 멈춰 공격할 때, 맞은 영웅의 피격 연출도 확인할 수 있어요.",
    status:"아직 정식 출시하지 않은 개발 중인 모바일 RPG예요."
  },
  routoon: {
    name:"라우툰", url:"/projects/routoon", context:"routoon-overview",
    aliases:/라우툰|routoon|웹소설/i,
    role:"제품 구조와 독자·작가용 웹 화면, 백엔드, AI 집필과 원고 검수 흐름을 설계하고 구현했어요.",
    stack:"독자·작가 화면은 React·TypeScript, 서버는 C#·ASP.NET Core로 구성한 웹소설 플랫폼이에요.",
    design:"세계관과 인물 설정, 앞 회차의 흐름을 다음 회차 집필의 기준으로 삼아요. AI가 만든 원고는 검토할 초안으로 남기고, 독자에게는 작가가 검토해 발행한 버전만 보여줘요.",
    demo:"공개 영상에서는 작품 슬라이드, 작품 선택, 회차 열람, 설정집을 둘러보는 독자 경험을 볼 수 있어요.",
    status:"개발 중인 웹소설 플랫폼이에요. 포트폴리오에는 실제 독자 화면을 녹화한 시연이 있어요."
  },
  haru: {
    name:"하루 AI", url:"/projects/haru", context:"haru-recall",
    aliases:/하루|haru|memory\s*os/i,
    role:"보고서 제출·보존·검색·인수인계 흐름을 설계하고, AI와 협업해 구현한 뒤 개인 환경에서 검수했어요.",
    stack:"C#·ASP.NET Core와 SQL Server를 사용한 업무 기록 검색 도구예요. 보고서와 첨부를 보존하고, 관련 내용을 찾아 출처와 함께 답해요.",
    design:"보고서 원본과 요약을 따로 보관해요. 그래야 요약이 바뀌어도 답변의 근거를 원문에서 다시 확인할 수 있어요. 이 포트폴리오 채팅은 공개 자료만 읽는 별도 버전이에요.",
    demo:facts["haru-demo"][1],
    status:"보고서 접수와 후속 질문, 인수인계 문서 저장·재조회를 개인 환경에서 확인했어요. 포트폴리오에는 별도의 공개 안내판을 운영하고 있어요."
  }
} as const

type Dossier = (typeof dossiers)[keyof typeof dossiers]
const projects: readonly Dossier[] = Object.values(dossiers)
const tech = /기술|스택|프레임워크|언어|플랫폼|architecture|tech\s*stack|\.net|asp\.?net|\breact\b|\btypescript\b|\bwpf\b|\bunity\b|sql|c#|뭘\s*써|뭐\s*써|뭘\s*썼|뭐\s*썼|무엇을\s*(썼|사용)|기반/i
const design = /설계|구조|왜|어떻게|이유|구현\s*방식|분리|타이밍|피해\s*판정|후보|원본|근거|승인|초안|발행/i
const role = /기여|담당|역할|직접|본인|만든\s*부분|뭘\s*했|무엇을\s*했/i
const status = /출시|개발\s*(중|상태)|완성|진행\s*(상태|단계)|어디까지|상용/i
const outcome = /영상|시연|데모|화면에서|demo/i
const combined = /비교|차이|연결|관계|같이|함께|둘\s*다/i
const all = /네\s*가지|4\s*개|각각|전체|모든\s*프로젝트|프로젝트별/i
const unsupported = /(?:오픈소스|라이선스|공급자|제공사|모델\s*명|모델\s*버전|버전\s*번호|벤치마크|정확도|성능\s*수치|처리량|지연\s*시간|월간\s*사용자|매출|트래픽|팀\s*규모|팀원\s*수|채용\s*공고)/i
const workCases = [
  { match: /재고|조회\s*성능|병목|속도|느렸|느린|쿼리|프로시저\s*튜닝/i, id: "work-inventory", anchor: "work-inventory", title: "재고 조회 성능 개선" },
  { match: /물류|창고|wms|주문\s*(?:처리|연동)/i, id: "work-wms", anchor: "work-wms", title: "쇼핑몰 주문과 물류 연동" },
  { match: /채용|오퍼\s*레터|합격자|품의|발령/i, id: "work-hiring", anchor: "work-hiring", title: "채용 관리 시스템" },
] as const
const workScope = /업무|쇼핑몰|도매|재고|스타일\s*코리안|style\s*korean|b2b|wms|물류|주문|채용|오퍼|합격자|품의|발령/i

function workDetail(q: string, context: readonly string[]) {
  if (!workScope.test(q) && !context.some(id => id.startsWith("work-"))) return null
  const cases = workCases.filter(item => item.match.test(q))
  if (!cases.length) return null
  if (unsupported.test(q) || /몇\s*(?:초|밀리초|퍼센트|%|배|프로)|얼마나\s*(?:빨라|줄|향상|개선)/.test(q)) {
    return { text: "측정 수치는 공개 자료에 없어요. 공개된 개선 내용은 아래 사례에서 확인할 수 있어요.", ids: ["work-role"], links: [{name:"업무 프로젝트 보기",href:"/work-projects"}] }
  }
  const answer = renderSelection({lead:"direct",ids:cases.map(item=>item.id)})
  return answer && { ...answer, links: cases.map(item=>({name:item.title+" 보기",href:"/work-projects#"+item.anchor})) }
}

const relational = facts["showroom-knights"][1]

/** Uses only reviewed public paragraphs; question text never becomes answer text or a URL. */
export function publicDetail(question: string, context: readonly string[], modelIds: readonly string[] = []) {
  if (isRestricted(question)) return null
  const q = question.normalize("NFKC")
  const wantsTech=tech.test(q), wantsDesign=design.test(q), wantsRole=role.test(q), wantsStatus=status.test(q), wantsDemo=outcome.test(q)
  const wantsDetail=wantsTech||wantsDesign||wantsRole||wantsStatus
  const explicit = projects.filter(p=>p.aliases.test(q))
  const archerWalk = /궁수.{0,22}(?:걷|보행)|(?:걷|보행).{0,22}궁수/i.test(q)
  const asksWorkflow = /연결|체인|흐름|연계|엮|같은\s*동작|적용/.test(q) && explicit.includes(dossiers.showroom) && explicit.includes(dossiers.knights)
  const asksHaruExample = wantsDemo && explicit.length === 1 && explicit[0] === dossiers.haru && !wantsDetail
  const asksArcherExample = archerWalk && !combined.test(q) &&
    !explicit.some(p=>p!==dossiers.haru && p!==dossiers.showroom)
  const followsArcherExample = !explicit.length && context.length===1 && context[0]==="haru-demo" &&
    /유니티|unity|몇\s*컷|속도|발\s*미끄|적용/i.test(q)
  if (!unsupported.test(q) && (asksHaruExample || asksArcherExample || followsArcherExample)) {
    return { text: facts["haru-demo"][1], ids: ["haru-demo"], links: [
      {name: "하루 시연 보기", href: "/projects/haru#demo"},
      {name: "쇼룸 인수인계 사례 읽기", href: "/projects/haru/report/portfolio-handoff.html"},
    ] }
  }
  if (asksWorkflow && !unsupported.test(q) && !(wantsTech || wantsRole || wantsStatus)) {
    return { text: relational, ids: ["showroom-knights","haru-recall"], links: [dossiers.haru,dossiers.showroom,dossiers.knights].map(p=>({name:p.name+" 보기",href:p.url})) }
  }
  if (!explicit.length) {
    const work = workDetail(q, context)
    if (work) return work
  }
  const prior = (ids: readonly string[])=>projects.filter(p=>ids.some(id=>validFact(id)&&id.split("-")[0]===p.context.split("-")[0]))
  const match = explicit.length ? explicit : (all.test(q) && wantsDetail) ? projects : prior(modelIds).length ? prior(modelIds) : prior(context)
  if (!match.length || (!wantsDetail && !wantsDemo && !(combined.test(q) && explicit.length>1))) return null
  const pair = match.length===2 && match.includes(dossiers.showroom) && match.includes(dossiers.knights)
  const lines = unsupported.test(q)
    ? ["그 세부 내용은 공개 자료에서 확인할 수 없어요. 확인 가능한 범위는 프로젝트 상세 페이지에서 볼 수 있어요."]
    : pair && combined.test(q) && !(wantsTech||wantsRole||wantsStatus) ? [relational]
    : match.map(p=>{
        const parts = [wantsTech?p.stack:"",wantsDesign?p.design:"",wantsRole?p.role:"",wantsStatus?p.status:"",wantsDemo?p.demo:""].filter(Boolean)
        return (match.length>1?p.name+": ":"")+(parts.length ? (match.length === 1 ? parts : parts.slice(0,3)).join(" ") : p.stack)
      })
  return { text:lines.join("\n\n"), ids:match.map(x=>x.context), links:match.map(x=>({name:x.name+" 보기",href:x.url})) }
}
