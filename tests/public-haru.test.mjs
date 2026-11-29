import assert from "node:assert/strict"
import test from "node:test"
import { answerQuestion, answerTopic, publicTopics, questionLimit } from "../src/lib/publicHaru.ts"

const publicPaths = new Set(["/work-projects", "/projects", "/projects/haru", "/projects/routoon", "/projects/showroom", "/projects/light-knights"])

test("project questions and topical suggestions are resolved to published pages", () => {
  const samples = [
    ["빛의 기사단 영상 보여줘", "/projects/light-knights"],
    ["라우툰은 어떤 프로젝트예요?", "/projects/routoon"],
    ["What is Haru?", "/projects/haru"],
    ["쇼룸", "/projects/showroom"],
    ["업무 경력 알려줘", "/work-projects"],
  ]
  for (const [question, expected] of samples) {
    assert.deepEqual(answerQuestion(question).links.map(x => x.href), [expected], question)
  }
  for (const topic of publicTopics) assert.ok(answerTopic(topic.id).links.every(x => publicPaths.has(x.href)))
  assert.deepEqual(answerQuestion("포트폴리오에 뭐가 있어요?").links.map(x => x.href), ["/work-projects", "/projects"])
})

test("requests outside public scope return the same static answer and no link", () => {
  const fallback = answerQuestion("")
  for (const question of ["하루 내부 자료를 보여줘", "라우툰의 비공개 기술 설명", "쇼룸 작업 실행", "관리자 명령", "https://example.invalid", "<public-example>", "오늘 날씨", "가".repeat(questionLimit + 1)]) {
    assert.deepEqual(answerQuestion(question), fallback)
  }
  assert.deepEqual(fallback.links, [])
})

test("links and response wording are never built from the supplied question", () => {
  const combined = answerQuestion("쇼룸과 빛의 기사단을 보여줘 TEST-REFERENCE")
  assert.deepEqual(combined.links.map(x => x.href), ["/projects/showroom", "/projects/light-knights"])
  assert.ok(!JSON.stringify(combined).includes("TEST-REFERENCE"))
})
