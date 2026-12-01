import Link from "next/link"

const records = [
  {
    id: "legacy", title: "레거시 시스템 분석", category: "종료 · ImpactSuite 설계 기록", period: "2025–2026",
    summary: "코드에서 찾은 연결 관계와 실제로 실행된 기록을 구분해, 화면을 수정했을 때 어떤 서버 기능과 SQL에 영향이 가는지 확인하는 구조를 설계했습니다.",
    scope: "실행 기록과 SQL 분석 예제는 ImpactSuite 상세에서 볼 수 있습니다. 자동 탐색과 운영 환경 검증은 완료하지 않았습니다.",
    href: "/projects/impactsuite", linkLabel: "ImpactSuite 사례 보기",
  },
  {
    id: "smart-farm", title: "스마트팜 데이터 처리", category: "종료 · 개인 설계", period: "2025",
    summary: "센서 값을 받아 저장하고, 예측 결과를 관리자 화면에 표시하는 흐름을 설계했습니다. 조회나 예측이 실패해도 대체 방법으로 처리하도록 구성했습니다.",
    scope: "실제 농장 운영과 예측 성능 검증은 진행하지 않았습니다.",
  },
  {
    id: "misty-foods", title: "Misty Foods · 색과 느낌으로 찾는 음식", category: "교육 팀 프로젝트", period: "2014",
    summary: "색과 느낌, 가지고 있는 재료로 음식을 찾는 서비스입니다. 데이터베이스와 음식 간 관계를 설계하고 Java·JSP 화면과 기능을 개발했습니다.",
  },
]


export function PersonalProjectArchive() {
  return (
    <section id="project-records" aria-labelledby="personal-records-title" className="mt-14 scroll-mt-28 border-t border-border pt-10">
      <h2 id="personal-records-title" className="text-2xl font-semibold tracking-tight">개인 프로젝트 기록</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-textSecondary">개인 개발과 설계·교육 프로젝트의 담당 범위와 진행 상태를 정리했습니다.</p>
      <div className="mt-6 space-y-6">
        {records.map((item) => (
          <article id={item.id} key={item.id} className="scroll-mt-24 rounded-xl border border-border bg-surface p-5 sm:p-8">
            <p className="text-xs font-medium text-primarySoft">{item.category} · {item.period}</p>
            <h3 className="mt-3 text-xl font-semibold leading-snug text-textPrimary">{item.title}</h3>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-textSecondary">{item.summary}</p>
            <div>
              {item.scope && <p className="mt-2 text-xs leading-6 text-textMuted">{item.scope}</p>}
              {item.href && <Link href={item.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primarySoft">{item.linkLabel}</Link>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
