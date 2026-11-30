import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"

export function HaruWorkflowVideo() {
  return (
    <LightKnightsPreviewLoop
      src="/projects/haru/haru-case-loop.mp4"
      poster="/projects/haru/haru-case-poster.webp"
      alt="실제 업무 기록을 바탕으로 편집한 하루 사례: 질문, 작업 보고서 원문 확인, 인수인계"
      className="relative mx-auto mb-10 aspect-[1200/560] w-full max-w-[960px] overflow-hidden rounded-xl border border-borderStrong bg-[#10151f] shadow-card"
    />
  )
}
