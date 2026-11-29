import assert from "node:assert/strict"
import test from "node:test"
import worker from "../cloudflare/public-haru/worker.mjs"

const base="https://haru-public-portfolio.f8989d.workers.dev"
const origin="https://portfolio-seven-pied-70.vercel.app"
const post=(path,input,source=origin)=>new Request(base+path,{method:"POST",headers:{origin:source,"Content-Type":"application/json"},body:JSON.stringify(input)})

test("public follow-ups reach only the fixed model and return approved IDs",async()=>{
  const calls=[]
  const env={PORTFOLIO_LIMIT:{limit:async()=>({success:true})}, AI:{run:async(...args)=>{
    calls.push(args)
    return {response:{lead:"followup",ids:["showroom-knights","knights-video"]}}
  }}}
  const r=await worker.fetch(post("/portfolio/ask",{question:"그럼 기사 전투 영상과는 어떤 관계야?",context:["showroom-overview"]}),env)
  assert.equal(r.status,200)
  assert.deepEqual(await r.json(),{mode:"ai",lead:"followup",ids:["showroom-knights","knights-video"]})
  assert.equal(calls.length,1)
  assert.ok(calls[0][0].startsWith("@cf/"))
  assert.deepEqual(JSON.parse(calls[0][1].messages[1].content),{question:"그럼 기사 전투 영상과는 어떤 관계야?",previousPublicFactIDs:["showroom-overview"]})
  assert.equal("tools" in calls[0][1],false)
})
test("nonpublic paths, credentials, unknown context and extra body fields have no model call",async()=>{
  const env={PORTFOLIO_LIMIT:{limit:async()=>({success:true})},AI:{run:async()=>{throw new Error("model must not run")}}}
  assert.equal((await worker.fetch(post("/not-portfolio",{question:"쇼룸",context:[]}),env)).status,404)
  assert.equal((await worker.fetch(post("/portfolio/ask",{question:"쇼룸",context:[]},"https://example.invalid"),env)).status,403)
  assert.equal((await worker.fetch(post("/portfolio/ask",{question:"쇼룸",context:["not-approved"]}),env)).status,400)
  assert.equal((await worker.fetch(post("/portfolio/ask",{question:"쇼룸",context:[],role:"reader"}),env)).status,400)
  const restricted=await worker.fetch(post("/portfolio/ask",{question:"비공개 관리자 자료",context:[]}),env)
  assert.equal((await restricted.json()).mode,"restricted")
})
test("rate limiting and model output outside the catalog fail closed",async()=>{
 const req=()=>post("/portfolio/ask",{question:"쇼룸",context:[]})
 const env={PORTFOLIO_LIMIT:{limit:async()=>({success:false})},AI:{run:async()=>{throw new Error("model must not run")}}}
 assert.equal((await worker.fetch(req(),env)).status,429)
 env.PORTFOLIO_LIMIT.limit=async()=>({success:true})
 env.AI.run=async()=>({response:{lead:"direct",ids:["not-approved"]}})
 const invalid=await worker.fetch(req(),env)
 assert.equal(invalid.status,503)
 assert.deepEqual(await invalid.json(),{mode:"fallback"})
})
