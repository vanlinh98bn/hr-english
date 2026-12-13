import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CvUpload } from '@/features/cv/CvUpload'
import { ProfileForm } from '@/features/cv/ProfileForm'
import { useLearner } from '@/lib/store'

export default function CvPage() {
  const { profile } = useLearner()
  const [editing, setEditing] = useState(false)
  return (
    <>
      <PageHeader title="My CV" subtitle="Hồ sơ này là gốc để luyện phỏng vấn. Chỉ giữ những gì đúng sự thật." />
      <div className="space-y-5">
        <CvUpload />
        {editing ? (
          <ProfileForm profile={profile} onClose={() => setEditing(false)} />
        ) : (
          <>
            <Panel
              title={profile.headline}
              hint={`Mục tiêu: ${profile.targetRole}`}
              action={
                <Button variant="outline" onClick={() => setEditing(true)}>
                  <Pencil aria-hidden /> Sửa hồ sơ
                </Button>
              }
            >
              <p lang="en" className="max-w-prose">{profile.summary}</p>
            </Panel>
            <Panel title="Kinh nghiệm">
              <ol className="space-y-7">
                {profile.experiences.map((job) => (
                  <li key={job.id}>
                    <h3 className="font-semibold">{job.role}</h3>
                    <p className="text-sm text-muted-foreground">
                      {job.company}, {job.size} · {job.period}
                    </p>
                    <BulletList items={job.duties} />
                  </li>
                ))}
              </ol>
            </Panel>
            <div className="grid items-start gap-5 lg:grid-cols-2">
              <Panel title="Kỹ năng và phần mềm">
                <Tags items={profile.skills} />
                <div className="mt-4 border-t pt-4">
                  <Tags items={profile.software} />
                </div>
              </Panel>
              <Panel title="Thành tích, học vấn, ngoại ngữ">
                <BulletList items={profile.achievements} />
                <p lang="en" className="mt-4 border-t pt-4">{profile.education}</p>
                <p lang="en" className="mt-2">{profile.languages.join(', ')}</p>
              </Panel>
            </div>
          </>
        )}
      </div>
    </>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul lang="en" className="mt-2 list-disc space-y-1 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="secondary" className="h-7 px-3 text-sm">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  )
}
