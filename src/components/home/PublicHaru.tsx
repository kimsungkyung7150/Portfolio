"use client"

import { useRef, useState, type FormEvent } from "react"
import { answerQuestion, answerTopic, publicTopics, questionLimit } from "@/lib/publicHaru"
import styles from "./public-haru.module.css"

type Exchange = { question: string; answer: ReturnType<typeof answerQuestion> }

export function PublicHaru() {
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const [draft, setDraft] = useState("")
  const [exchange, setExchange] = useState<Exchange>()
  const [open, setOpen] = useState(false)

  function show() {
    const el = dialog.current
    if (!el || el.open) return
    el.showModal()
    setOpen(true)
    close.current?.focus({ preventScroll: true })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const question = draft.trim()
    if (!question) return
    setExchange({ question, answer: answerQuestion(question) })
    setDraft("")
  }

  return <>
    <button ref={trigger} type="button" className={styles.hotspot} onClick={show}
      aria-label="키보드: 하루 AI 안내 열기" aria-haspopup="dialog" aria-controls="public-haru" aria-expanded={open}>
      <span className={styles.tag}>하루 AI</span>
    </button>
    <dialog ref={dialog} id="public-haru" className={styles.panel} aria-labelledby="public-haru-title"
      onClose={() => { setOpen(false); setDraft(""); setExchange(undefined); trigger.current?.focus({ preventScroll: true }) }}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>포트폴리오 전용 안내</p><h2 id="public-haru-title">하루 AI</h2></div>
        <button ref={close} type="button" className={styles.close} aria-label="하루 닫기" onClick={() => dialog.current?.close()}>×</button>
      </header>
      <div className={styles.content}>
        <p className={styles.intro}>안녕하세요, 하루예요. 궁금한 프로젝트를 골라 보거나 짧게 질문해 주세요.</p>
        <div className={styles.topics} aria-label="공개 프로젝트">
          {publicTopics.map(({ id, name }) => <button key={id} type="button" onClick={() => setExchange({ question: name + " 소개", answer: answerTopic(id) })}>{name}</button>)}
        </div>
        <div className={styles.response} aria-live="polite" aria-atomic="true">
          {exchange && <>
            <p className={styles.question}>{exchange.question}</p>
            <p className={styles.answer}>{exchange.answer.text}</p>
            {!!exchange.answer.links.length && <div className={styles.links}>
              {exchange.answer.links.map(link => <a key={link.href} href={link.href}>{link.name}</a>)}
            </div>}
          </>}
        </div>
      </div>
      <footer className={styles.footer}>
        <form onSubmit={submit}>
          <label className="sr-only" htmlFor="public-haru-question">공개 프로젝트 질문</label>
          <input id="public-haru-question" type="text" value={draft} onChange={e => setDraft(e.target.value)}
            maxLength={questionLimit} autoComplete="off" placeholder="예: 쇼룸은 어떤 프로젝트인가요?" />
          <button type="submit" disabled={!draft.trim()}>보내기</button>
        </form>
        <p>공개 답변만 보여주며 질문을 전송하거나 저장하지 않아요.</p>
      </footer>
    </dialog>
  </>
}
