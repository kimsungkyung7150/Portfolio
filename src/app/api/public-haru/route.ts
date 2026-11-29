import { createHash } from "node:crypto"
import { publicDetail } from "@/lib/publicHaruDetails"
import { isRestricted, publicOnly, renderSelection, validFact } from "@/lib/publicHaruFacts"

export const runtime = "nodejs"
export const maxDuration = 15

const origin = "https://portfolio-seven-pied-70.vercel.app"
const budget = { minute: 0, count: 0, clients: new Map<string,number>() }
function reply(data: object, status = 200) {
  return Response.json(data, {status, headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}})
}

async function readSmallBody(req: Request) {
  if (!req.body) return null
  const reader = req.body.getReader()
  const text = new TextDecoder("utf-8",{fatal:true})
  let size=0, body=""
  try {
    while(true){
      const {value,done}=await reader.read()
      if(done) break
      size+=value.byteLength
      if(size>2400){void reader.cancel();return null}
      body+=text.decode(value,{stream:true})
    }
    return JSON.parse(body+text.decode()) as unknown
  } catch { return null } finally { reader.releaseLock() }
}

function allowRate(req: Request) {
  // A light per-instance throttle; not a global or monetary budget.
  const minute = Math.floor(Date.now()/60000)
  if (minute!==budget.minute) { budget.minute=minute; budget.count=0; budget.clients.clear() }
  const client = createHash("sha256").update((req.headers.get("x-vercel-forwarded-for") ?? "unknown").slice(0,128)).digest("hex")
  const count = budget.clients.get(client) ?? 0
  if (count>=8 || budget.count>=32) return false
  budget.clients.set(client,count+1)
  budget.count++
  return true
}

export async function POST(req: Request) {
  const development = process.env.NODE_ENV === "development"
  const requestOrigin = req.headers.get("origin")
  if (requestOrigin!==origin && !(development && requestOrigin===new URL(req.url).origin)) return reply({mode:"fallback"},403)
  if (req.headers.get("sec-fetch-site")==="cross-site" || !/^application\/json(?:;|$)/i.test(req.headers.get("content-type")??"")) return reply({mode:"fallback"},415)
  const raw = await readSmallBody(req)
  if (!raw || typeof raw!=="object" || Array.isArray(raw)) return reply({mode:"fallback"},400)
  const data = raw as Record<string,unknown>
  if (Object.keys(data).some(key=>key!=="question" && key!=="context") || typeof data.question!=="string" ||
      !data.question.trim() || data.question.length>160 || !Array.isArray(data.context) || data.context.length>4 || !data.context.every(validFact)) return reply({mode:"fallback"},400)
  const question=data.question.trim()
  if (isRestricted(question)) return reply({mode:"restricted", text:publicOnly, links:[], ids:[]})
  const detail = publicDetail(question, data.context)
  if (detail) return reply({mode:"guide",...detail})
  if (!allowRate(req)) return reply({mode:"limited"},429)
  // A fixed public-only Worker isolated from the internal Haru hostname. No incoming headers or credentials are forwarded.
  try {
    const upstream=await fetch("https://haru-public-portfolio.f8989d.workers.dev/portfolio/ask",{
      method:"POST", redirect:"error", cache:"no-store", signal:AbortSignal.timeout(10000),
      headers:{Origin:origin,"Content-Type":"application/json"},
      body:JSON.stringify({question,context:data.context})
    })
    if (!upstream.ok) return reply({mode:"fallback"},503)
    const output=await upstream.json()
    // Even the public Worker can only select approved local fact IDs.
    if (output?.mode!=="ai" || Object.keys(output).length!==3) return reply({mode:"fallback"},503)
    const answer=renderSelection({lead:output.lead,ids:output.ids})
    if (!answer) return reply({mode:"fallback"},503)
    const grounded = publicDetail(question, data.context, answer.ids)
    return reply(grounded ? {mode:"guide",...grounded} : {mode:"ai",...answer})
  } catch { return reply({mode:"fallback"},503) }
}