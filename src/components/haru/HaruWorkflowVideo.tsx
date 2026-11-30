import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"

export function HaruWorkflowVideo() {
  return (
    <LightKnightsPreviewLoop
      src="/projects/haru/haru-live-20261201.mp4"
      poster="/projects/haru/haru-live-20261201.webp"
      alt="하루에 실제로 질문하고 답변이 인용한 작업 보고서 원문을 확인하는 영상"
      className="relative mx-auto mb-10 aspect-[1200/560] w-full max-w-[960px] overflow-hidden rounded-xl border border-borderStrong bg-[#10151f] shadow-card"
    />
  )
}
