import { Check } from 'lucide-react'
import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { ContentGate } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { SCENARIOS } from '@/data/simulations'
import { RolePlay } from '@/features/simulation/RolePlay'
import { actions, useLearner } from '@/lib/store'

export default function ScenarioPage() {
  const { scenarioId } = useParams()
  const { simulations } = useLearner()
  const [selected, setSelected] = useState(0)
  const scenario = SCENARIOS.find((item) => item.id === scenarioId)
  if (!scenario) return <Navigate to="/simulation" replace />
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader back={{ to: '/simulation', label: 'Tất cả tình huống' }} title={scenario.title} subtitle={scenario.roleVi} />
      <ContentGate>
        {(content) => {
          const dialogues = scenario.scripts.flatMap(([id, index]) => content.lessons.find((lesson) => lesson.id === id)?.dialogues[index] ?? [])
          return (
            <>
              <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Chọn kịch bản">
                {dialogues.map((_, index) => (
                  <Button key={index} size="sm" variant={index === selected ? 'default' : 'outline'} aria-pressed={index === selected} onClick={() => setSelected(index)}>
                    {simulations[`${scenario.id}-${index}`] && <Check aria-label="Đã diễn" />} Kịch bản {index + 1}
                  </Button>
                ))}
              </div>
              <RolePlay
                key={selected}
                dialogue={dialogues[selected]}
                onFinish={() => actions.completeSimulation(`${scenario.id}-${selected}`)}
                onNext={selected + 1 < dialogues.length ? () => setSelected(selected + 1) : undefined}
              />
            </>
          )
        }}
      </ContentGate>
    </div>
  )
}
