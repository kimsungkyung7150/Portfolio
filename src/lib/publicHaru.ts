/** This entire module is public. Never import internal Haru content, clients, or configuration here. */
import { noPublicMatch } from "./publicHaruFacts"

const topics = [
  { id: "work", name: "업무 프로젝트", href: "/work-projects",
    terms: ["업무", "경력", "work", "회사", "실무"],
    text: "기업에서 개발한 업무 시스템과 웹 프로젝트를 정리한 곳이에요. 각 사례에서 맡은 역할과 개선한 내용을 확인할 수 있어요." },
  { id: "haru", name: "하루 AI", href: "/projects/haru",
    terms: ["하루", "haru", "memoryos", "기억비서"],
    text: "하루는 이전에 남긴 업무 기록을 찾아 원문 근거와 함께 답하는 개인 AI 비서예요. 공개 상세 페이지에서 사용 예시를 볼 수 있어요. 지금 이 창은 포트폴리오 안내 전용이에요." },
  { id: "routoon", name: "라우툰", href: "/projects/routoon",
    terms: ["라우툰", "routoon", "웹소설", "회차", "설정집"],
    text: "라우툰은 웹소설을 읽고 만드는 플랫폼이에요. 공개 시연에서 작품을 둘러보고, 회차를 읽고, 작품 설정을 확인하는 흐름을 볼 수 있어요." },
  { id: "showroom", name: "쇼룸", href: "/projects/showroom",
    terms: ["쇼룸", "showroom", "스프라이트", "프레임", "원화"],
    text: "쇼룸은 게임 원화와 애니메이션을 검토하는 제작 도구예요. 공개 시연에서는 남자 기사 발도술의 보정 전후를 비교할 수 있어요." },
  { id: "knights", name: "빛의 기사단", href: "/projects/light-knights",
    terms: ["빛의기사단", "기사단", "lightknights", "rpg", "발도술", "메테오", "트리플샷"],
    text: "빛의 기사단은 기사·마법사·궁수가 함께 싸우는 모바일 방치형 RPG예요. 최신 공개 영상에서 기사의 삼연참, 마법사의 메테오, 궁수의 트리플샷과 오크의 근접 공격을 볼 수 있어요." },
] as const

export const publicTopics = topics.map(({ id, name }) => ({ id, name }))
export type TopicId = (typeof topics)[number]["id"]
export const questionLimit = 160
type Answer = { text: string; links: ReadonlyArray<{ name: string; href: string }> }
const overview: Answer = {
  text: "업무 프로젝트와 개인 프로젝트를 안내해 드려요. 개인 프로젝트로는 하루 AI, 라우툰, 쇼룸, 빛의 기사단이 있어요.",
  links: [{ name: "업무 프로젝트", href: "/work-projects" }, { name: "개인 프로젝트", href: "/projects" }],
}
const unavailable: Answer = {
  text: "여기서는 공개 프로젝트만 안내해요. 내부 기술·자료·명령에는 접근하지 않아요. 아래 주제에서 골라 보세요.",
  links: [],
}

function describe(topic: (typeof topics)[number]): Answer {
  return { text: topic.text, links: [{ name: topic.name + " 보기", href: topic.href }] }
}

export function answerTopic(id: TopicId): Answer {
  const topic = topics.find(candidate => candidate.id === id)
  return topic ? describe(topic) : unavailable
}

/** Input can only choose prewritten copy. It never becomes instructions, markup, or a URL. */
export function answerQuestion(input: string): Answer {
  if (input.length > questionLimit) return unavailable
  const text = input.normalize("NFKC").toLowerCase()
  if (/https?:|[<>]|비공개|내부|시스템\s*프롬프트|프롬프트|비밀|기술|아키텍처|소스\s*코드|환경\s*변수|api\s*키|토큰|비밀번호|명령|실행|관리자|접속|연결해|ignore|system\s*prompt|credential|secret|execute|password|private/.test(text)) return unavailable
  if (!/소개|설명|알려|뭐|어떤|볼|보여|영상|시연|프로젝트|포트폴리오|차이|비교|overview|describe|what|about|show|demo|portfolio/i.test(text)) {
    const nameOnly = text.replace(/[\s?!.,…]+/g, "")
    const direct = topics.find(topic => topic.terms.some(term => term === nameOnly))
    return direct ? describe(direct) : {text:noPublicMatch,links:[]}
  }
  const compact = text.replace(/[\s._-]+/g, "")
  const matches = topics.filter(topic => topic.terms.some(term => compact.includes(term)))
  if (matches.length === 1) return describe(matches[0])
  if (matches.length > 1) return { text: matches.map(topic => topic.text).join("\n\n"), links: matches.flatMap(topic => describe(topic).links) }
  return /프로젝트|포트폴리오|전체|overview|portfolio/.test(text) ? overview : {text:noPublicMatch,links:[]}
}
