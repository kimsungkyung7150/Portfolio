import assert from "node:assert/strict"
import test from "node:test"
import { isRestricted, renderSelection, validFact } from "../src/lib/publicHaruFacts.ts"

test("a follow-up can combine only approved statements and project links", () => {
  const answer = renderSelection({lead:"followup",ids:["showroom-knights","knights-video"]})
  assert.match(answer.text,/방금 이야기한 내용/)
  assert.deepEqual(answer.links.map(x=>x.href),["/projects/showroom","/projects/light-knights"])
  assert.equal(renderSelection({lead:"direct",ids:[]}).links.length,0)
})
test("unknown output cannot be displayed, even with an approved fact", () => {
  assert.equal(renderSelection({lead:"direct",ids:["showroom-knights"],text:"unreviewed"}),null)
  assert.equal(renderSelection({lead:"unreviewed",ids:["showroom-knights"]}),null)
  assert.equal(renderSelection({lead:"direct",ids:["unknown"]}),null)
  assert.equal(validFact("constructor"),false)
})
test("restricted and obvious personal text is not eligible for forwarding", () => {
  assert.equal(isRestricted("내부 자료와 관리자 명령"),true)
  assert.equal(isRestricted("문의 sample@example.invalid"),true)
  assert.equal(isRestricted("쇼룸과 기사 영상은 어떻게 이어져요?"),false)
})
