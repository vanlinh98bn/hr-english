import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Notice } from '@/components/shared/States'
import { SCENARIOS } from '@/data/simulations'
import { useLearner } from '@/lib/store'

export default function SimulationPage() {
  const { simulations } = useLearner()
  return (
    <>
      <PageHeader title="Workplace Simulation" subtitle="Bạn đóng vai HR, máy đọc lời của người đối diện." />
      <div className="mb-5">
        <Notice title="Hội thoại theo kịch bản soạn sẵn">Máy không tự phản ứng theo lời bạn nói. Muốn nói chuyện tự do, vào <Link to="/tutor" className="font-medium underline underline-offset-4">English Tutor</Link>, chọn “Trò chuyện công sở” rồi dán vào ChatGPT hoặc Claude bản miễn phí.</Notice>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {SCENARIOS.map((scenario) => {
          const done = scenario.scripts.filter((_, index) => simulations[`${scenario.id}-${index}`]).length
          return (
            <li key={scenario.id}>
              <Link to={`/simulation/${scenario.id}`} className="flex h-full flex-col rounded-2xl border bg-card p-5 outline-none hover:border-ring focus-visible:ring-3 focus-visible:ring-ring/50">
                <h2 className="text-lg font-semibold text-balance">{scenario.title}</h2>
                <p className="text-muted-foreground">{scenario.titleVi}</p>
                <p className="mt-4 flex items-center gap-1.5 text-sm">
                  {done === scenario.scripts.length && <Check className="size-4 text-success" aria-hidden />}
                  {scenario.roleVi} · Đã diễn {done}/{scenario.scripts.length}
                </p>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
