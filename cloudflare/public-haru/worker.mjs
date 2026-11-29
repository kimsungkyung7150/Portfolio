import { factIDs, facts, isRestricted, renderSelection, validFact } from "../../src/lib/publicHaruFacts.ts"

const host = "haru-public-portfolio.f8989d.workers.dev"
const approvedOrigin = "https://portfolio-seven-pied-70.vercel.app"
const path = "/portfolio/ask"
const model = "@cf/meta/llama-3.3-70b-instruct-fp8-fast"
const schema = {type:"object",additionalProperties:false,required:["lead","ids"],
  properties:{lead:{type:"string",enum:["direct","followup","compare"]},ids:{type:"array",items:{type:"string",enum:factIDs}}}}
const system = [
  "Classify Korean portfolio questions. Return JSON only: lead and up to 4 ordered public fact IDs.",
  "Use previous IDs only to resolve a follow-up. Choose zero IDs for unknown, private, implementation or action requests.",
  "Relevant public facts:",
  ...Object.entries(facts).map(([id,[,text]])=>id+": "+text)
].join("\n")

function result(value, status=200) {
  return Response.json(value,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}})
}

async function body(req) {
  const reader = req.body?.getReader()
  if (!reader) return null
  const decoder=new TextDecoder("utf-8",{fatal:true})
  let size=0,text=""
  try {
    for (;;) {
      const part=await reader.read()
      if(part.done) break
      size+=part.value.byteLength
      if(size>2400){void reader.cancel();return null}
      text+=decoder.decode(part.value,{stream:true})
    }
    return JSON.parse(text+decoder.decode())
  } catch { return null } finally { reader.releaseLock() }
}

// This worker has only a model and a rate limiter. No DB, MCP, disk, network clients, or internal service binding.
const worker = {
  async fetch(req, env) {
    const url=new URL(req.url)
    if (url.hostname!==host || url.pathname!==path || url.search) return result({mode:"fallback"},404)
    if (req.method!=="POST") return result({mode:"fallback"},405)
    if (req.headers.has("authorization") || req.headers.has("cookie") || req.headers.get("origin")!==approvedOrigin) return result({mode:"fallback"},403)
    if (!/^application\/json(?:;|$)/i.test(req.headers.get("content-type")??"")) return result({mode:"fallback"},415)
    const input=await body(req)
    if (!input || typeof input!=="object" || Array.isArray(input) || Object.keys(input).length!==2 ||
      typeof input.question!=="string" || !(input.question.trim()) || input.question.length>160 ||
      !Array.isArray(input.context) || input.context.length>4 || !input.context.every(validFact)) return result({mode:"fallback"},400)
    if (isRestricted(input.question)) return result({mode:"restricted",...renderSelection({lead:"direct",ids:[]})})
    try {
      const admission=await env.PORTFOLIO_LIMIT.limit({key:"public-portfolio"})
      if (!admission.success) return result({mode:"limited"},429)
      const modelResult=await env.AI.run(model,{
        messages:[{role:"system",content:system},{role:"user",content:JSON.stringify({
          question:input.question.trim(),previousPublicFactIDs:input.context
        })}],
        max_tokens:100,temperature:0,stream:false,response_format:{type:"json_schema",json_schema:schema}
      })
      let value=modelResult?.response
      if(typeof value==="string") {
        if (value.length>800) return result({mode:"fallback"},503)
        value=JSON.parse(value)
      }
      const answer=renderSelection(value)
      if (!answer) return result({mode:"fallback"},503)
      return result({mode:"ai",lead:value.lead,ids:answer.ids})
    } catch { return result({mode:"fallback"},503) }
  }
}

export default worker
