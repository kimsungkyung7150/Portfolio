import { ProjectsContent } from "@/components/home/ProjectsContent"
import type { Metadata } from "next"
export const metadata: Metadata = {
  title: "개인 프로젝트",
  description: "아띠, ShowRoom, Routoon, 빛의 기사단, 하루의 실제 화면과 설계·구현 사례를 살펴보세요.",
}
export default function ProjectsPage() { return <ProjectsContent /> }
