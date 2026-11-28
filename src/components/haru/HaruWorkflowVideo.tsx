import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"

export function HaruWorkflowVideo() {
  return (
    <LightKnightsPreviewLoop
      src="/projects/haru/haru-clean.mp4"
      poster="/projects/haru/haru-clean.webp"
      alt="하루에서 업무가 접수되고, 이전 기록과 인수인계 문서의 원문을 확인하는 실제 화면"
      className="relative mx-auto mb-10 aspect-[1080/500] w-full max-w-[960px] overflow-hidden rounded-xl border border-borderStrong bg-[#10151f] shadow-card"
    />
  )
}
