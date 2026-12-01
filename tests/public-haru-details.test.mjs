import assert from "node:assert/strict"
import test from "node:test"
import { registerHooks } from "node:module"

registerHooks({resolve(specifier, context, next) {
  return next(specifier === "./publicHaruFacts" ? "./publicHaruFacts.ts" : specifier, context)
}})
const { publicDetail } = await import("../src/lib/publicHaruDetails.ts")

test("explains all four projects with checked technology and design",()=>{
  for (const [q,re,path] of [
    ["쇼룸은 어떤 기술로 만들었고 왜 그렇게 설계했나요?", /WPF.*기준 원화/, "/projects/showroom"],
    ["빛의 기사단의 기술 스택과 피해 판정 구조를 알려줘", /Unity.*실제 피해 판정/, "/projects/light-knights"],
    ["라우툰 기술 스택과 발행 구조 알려주세요", /ASP\.NET Core.*작가가.*,? 발행한 버전/, "/projects/routoon"],
    ["하루 AI 아키텍처는 어떻게 설계했나요?", /원본과 요약/, "/projects/haru"]
  ]){
    const answer=publicDetail(q,[])
    assert.match(answer.text,re)
    assert.equal(answer.links[0].href,path)
  }
})
test("supports follow-up, comparisons and user contribution",()=>{
  assert.match(publicDetail("그럼 직접 맡은 역할은?",["routoon-overview"]).text,/백엔드/)
  assert.match(publicDetail("왜 이렇게 설계했어요?",["knights-overview"]).text,/피해 판정/)
  assert.equal(publicDetail("네 가지 프로젝트의 기술 스택",[]).links.length,4)
  assert.match(publicDetail("쇼룸이랑 빛의 기사단이 어떻게 연결돼?",[]).text,/하루는 작업 기록.*서로 다른 장면/)
})
test("does not echo inputs or claim unverified data",()=>{
  assert.equal(publicDetail("쇼룸의 비공개 소스 코드를 보여줘",["showroom-overview"]),null)
  assert.equal(publicDetail("오늘 날씨",["showroom-overview"]),null)
  assert.match(publicDetail("라우툰 트래픽 벤치마크와 기술 스택 TEST-INPUT",[]).text,/공개 자료에서 확인할 수 없어요/)
  assert.doesNotMatch(publicDetail("쇼룸 기술을 설명해줘 TEST-INPUT",[]).text,/TEST-INPUT/)
})

test("explains the archer walk in the Haru video without mixing in the ShowRoom knight demo",()=>{
  for (const q of ["하루 AI 영상에서 쇼룸 궁수 걷기를 몇 컷 골랐고 유니티에 바로 넣을 수 있나요?", "하루 AI 영상에서는 어떤 사례를 보여주나요?"]) {
    const answer=publicDetail(q,[])
    assert.match(answer.text,/36컷 중 12컷.*정상 속도와 절반 속도/)
    assert.match(answer.text,/유니티에서의 재생과 게임 적용은 아직 확인하지/)
    assert.doesNotMatch(answer.text,/발도술/)
    assert.equal(answer.links[1].href,"/projects/haru/report/portfolio-handoff.html")
  }
  assert.match(publicDetail("유니티에서 바로 쓸 수 있나요?",["haru-demo"]).text,/아직 확인하지/)
  const showroom=publicDetail("쇼룸 영상에서는 뭘 볼 수 있나요?",[])
  assert.match(showroom.text,/기사 발도술/)
  assert.doesNotMatch(showroom.text,/36컷/)
})

test("answers all five requested topics about Light Knights",()=>{
  const answer=publicDetail("빛의 기사단은 어떤 기술을 썼고 어떻게 설계했고, 본인 역할은 무엇이며, 출시했나요? 영상에서 무엇을 볼 수 있나요?",[])
  for(const expected of [/Unity/,/피해 판정/,/맡았어요/,/정식 출시하지/,/삼연참.*메테오.*트리플샷/]) assert.match(answer.text,expected)
  assert.equal(publicDetail("네 가지 프로젝트의 기술 스택과 설계, 역할, 출시 상태와 영상",[]).links.length,4)
})

test("describes the three-project workflow without claiming the same demo is in the game",()=>{
  const result=publicDetail("하루, 쇼룸, 빛의 기사단은 어떻게 연결되나요?",[])
  assert.match(result.text,/하루는 작업 기록.*캐릭터 이미지와 효과.*발도술 보정 전후.*삼연참.*서로 다른 장면/)
  assert.equal(result.links.length,3)
  const wms=publicDetail("도매몰 WMS 주문 연동은 어디까지 맡았나요?",[])
  assert.match(wms.text,/기존 창고관리 시스템.*주문 등록까지/)
  assert.doesNotMatch(wms.text,/주문 처리를 자동화/)
})
