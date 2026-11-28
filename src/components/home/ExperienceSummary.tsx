import Link from "next/link"

const cases = [
  {
    id: "work-hiring",
    title: "채용 합격자 통합 관리 시스템 구축",
    preview: "오퍼레터부터 발령까지, 합격자 한 명의 채용 업무를 한곳에서 처리하는 시스템을 구축했습니다.",
    period: "ASP.NET WebForms · JavaScript · jQuery · MS SQL Server",
    rows: [
      ["담당", "시스템 구조를 설계하고 주요 화면과 업무 기능을 개발했습니다."],
      ["핵심 구현", "오퍼레터·품의·계약·발령 화면을 합격자별로 연결해, 건별 진행 내역을 확인하고 다음 단계로 넘어갈 수 있게 했습니다."],
    ],
  },
  {
    id: "work-inventory",
    title: "재고 조회 성능 및 도매 사이트 개선",
    preview: "도매 사이트의 재고 조회 성능을 개선하고, 화면과 서버 업무 로직을 분리했습니다.",
    period: "ASP.NET MVC · MS SQL Server · JavaScript · jQuery · Vue",
    rows: [
      ["조회 성능 개선", "MS SQL Server에서 재고 조회 병목을 찾아 SQL 쿼리와 저장 프로시저를 튜닝했습니다."],
      ["화면 구조 개선", "Vue 화면과 서버의 업무 로직을 분리해 UI와 업무 규칙을 각각 수정할 수 있게 했습니다."],
    ],
  },
]

export function WorkCasePreview() {
  return (
    <section aria-labelledby="hero-work-title" className="min-w-0">
      <h2 id="hero-work-title" className="font-mono text-xs font-semibold tracking-widest text-textMuted">대표 업무 프로젝트</h2>
      <div className="mt-3 grid gap-3">
        {cases.map((item) => (
          <Link
            key={item.id}
            href={`#${item.id}`}
            className="block rounded-xl border border-borderStrong bg-surface p-4 hover:border-primarySoft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primarySoft sm:px-5"
          >
            <h3 className="text-base font-semibold text-textPrimary">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-textSecondary">{item.preview}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function ExperienceSummary() {
  return (
    <section id="work-cases" tabIndex={-1} aria-labelledby="work-cases-title" className="scroll-mt-28 bg-backgroundSoft py-14 sm:scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-primarySoft">Professional experience</p>
        <h2 id="work-cases-title" className="mt-3 text-3xl font-semibold tracking-tight">대표 업무 사례</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-textSecondary">채용 관리 시스템을 구축한 사례와 재고 조회 성능을 개선한 사례입니다.</p>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">{cases.map(item => <article key={item.id} id={item.id} className="scroll-mt-32 rounded-xl border border-border bg-surface p-5 sm:p-7"><p className="text-xs text-primarySoft">{item.period}</p><h3 className="mt-3 text-xl font-semibold leading-8">{item.title}</h3><p className="mt-3 text-sm leading-7 text-textSecondary">{item.preview}</p><dl className="mt-4 divide-y divide-border">{item.rows.map(([label,text])=><div key={label} className="py-4"><dt className="text-sm font-semibold text-textPrimary">{label}</dt><dd className="mt-2 text-sm leading-7 text-textSecondary">{text}</dd></div>)}</dl></article>)}</div>
      </div>
    </section>
  )
}
