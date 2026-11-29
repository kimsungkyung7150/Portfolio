import Link from "next/link"

export function Footer() {
  return (
    <footer className="portfolio-shell border-t border-white/[0.06] bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-semibold text-textPrimary">Portfolio</p>
          <p className="mt-1 text-sm text-textMuted">
            업무 시스템 개발과 개인 프로젝트
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-textSecondary">
          <Link href="/work-projects" className="transition-colors hover:text-textPrimary">업무 프로젝트</Link>
          <Link href="/projects" className="transition-colors hover:text-textPrimary">개인 프로젝트</Link>
          <span className="text-textMuted">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}
