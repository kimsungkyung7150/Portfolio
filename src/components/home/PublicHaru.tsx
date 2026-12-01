"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { answerQuestion, answerTopic, publicTopics, questionLimit, type TopicId } from "@/lib/publicHaru"
import { publicDetail } from "@/lib/publicHaruDetails"
import { isRestricted, publicOnly, validFact } from "@/lib/publicHaruFacts"
import styles from "./public-haru.module.css"

type Exchange = {
  question: string
  answer: ReturnType<typeof answerQuestion>
  mode: "ai" | "guide" | "fallback" | "restricted" | "topic"
}
const contextForTopic: Record<TopicId,string> = {work:"work-role",haru:"haru-recall",routoon:"routoon-overview",showroom:"showroom-overview",knights:"knights-overview"}

export function PublicHaru() {
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const active = useRef<AbortController|null>(null)
  const context = useRef<string[]>([])
  const [draft, setDraft] = useState("")
  const [exchanges, setExchanges] = useState<Exchange[]>([])
  const [waiting, setWaiting] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (scroll.current && (exchanges.length || waiting)) scroll.current.scrollTop = scroll.current.scrollHeight
  }, [exchanges, waiting])

  function show() {
    const el = dialog.current
    if (!el || el.open) return
    el.showModal()
    setOpen(true)
    close.current?.focus({ preventScroll: true })
  }

  function add(turn: Exchange) {
    setExchanges(history => [...history.slice(-5),turn])
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const question = draft.trim()
    if (!question || active.current) return
    setDraft("")
    if (isRestricted(question)) {
      add({question:"공개 범위를 벗어난 질문",answer:{text:publicOnly,links:[]},mode:"restricted"})
      return
    }
    const controller = new AbortController()
    active.current = controller
    setWaiting(true)
    try {
      const response = await fetch("/api/public-haru", {
        method:"POST", headers:{"Content-Type":"application/json"},
        signal:controller.signal, cache:"no-store",
        body:JSON.stringify({question,context:context.current})
      })
      if (!response.ok) throw new Error("unavailable")
      const result = await response.json()
      if (controller.signal.aborted) return
      if ((result.mode!=="ai" && result.mode!=="guide" && result.mode!=="restricted") || !Array.isArray(result.ids) || !result.ids.every(validFact)) throw new Error("invalid")
      if (result.ids.length) context.current=result.ids
      add({question,answer:{text:result.text,links:result.links},mode:result.mode})
    } catch {
      if (!controller.signal.aborted) {
        const detail = publicDetail(question, context.current)
        if (detail) context.current = detail.ids
        add({question,answer:detail ?? answerQuestion(question),mode:detail ? "guide" : "fallback"})
      }
    } finally {
      if (active.current===controller) { active.current=null; setWaiting(false) }
    }
  }

  function closeSession() {
    active.current?.abort()
    active.current=null
    context.current=[]
    setWaiting(false)
    setOpen(false)
    setDraft("")
    setExchanges([])
    trigger.current?.focus({preventScroll:true})
  }

  return <>
    <button ref={trigger} type="button" className={styles.hotspot} onClick={show}
      aria-label="프로젝트 검색 열기" aria-haspopup="dialog" aria-controls="public-haru" aria-expanded={open}>
      <span className={styles.tag}>프로젝트 검색</span>
    </button>
    <dialog ref={dialog} id="public-haru" className={styles.panel} aria-labelledby="public-haru-title" onClose={closeSession}>
      <header className={styles.header}>
        <h2 id="public-haru-title">포트폴리오 프로젝트 검색</h2>
        <button ref={close} type="button" className={styles.close} aria-label="프로젝트 검색 닫기" onClick={() => dialog.current?.close()}>×</button>
      </header>
      <div className={styles.content} ref={scroll}>
        <p className={styles.intro}>프로젝트에서 어떤 일을 했는지, 어떻게 만들었는지 궁금한 점을 물어보세요. 아래에서 프로젝트를 골라도 돼요.</p>
        <div className={styles.topics} aria-label="공개 프로젝트">
          {publicTopics.map(({ id, name }) => <button key={id} type="button" disabled={waiting} onClick={() => {
            context.current=[contextForTopic[id]]
            add({question:name+" 소개",answer:answerTopic(id),mode:"topic"})
          }}>{name}</button>)}
        </div>
        <div className={styles.response} role="log" aria-live="polite" aria-label="프로젝트 대화">
          {exchanges.map((exchange,index)=><div key={index} data-answer-mode={exchange.mode}>
            <p className={styles.question}>{exchange.question}</p>
            <div className={styles.answer}>
              {exchange.mode==="fallback" && <p className={styles.mode}>검색 연결이 잠시 끊겨 기본 안내를 보여드려요.</p>}
              <p style={{whiteSpace:"pre-line"}}>{exchange.answer.text}</p>
            </div>
            {!!exchange.answer.links.length && <div className={styles.links}>
              {exchange.answer.links.map(link => <a key={link.href} href={link.href}>{link.name}</a>)}
            </div>}
          </div>)}
          {waiting && <p className={styles.mode}>공개 소개에서 답을 찾고 있어요…</p>}
        </div>
      </div>
      <footer className={styles.footer}>
        <form onSubmit={submit}>
          <label className="sr-only" htmlFor="public-haru-question">공개 프로젝트 질문</label>
          <input id="public-haru-question" type="text" value={draft} onChange={e => setDraft(e.target.value)}
            maxLength={questionLimit} autoComplete="off" placeholder="예: 쇼룸은 왜 WPF로 만들었나요?" />
          <button type="submit" disabled={!draft.trim() || waiting}>보내기</button>
        </form>
      </footer>
    </dialog>
  </>
}
