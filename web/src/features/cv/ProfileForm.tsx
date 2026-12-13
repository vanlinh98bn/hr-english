import { Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Panel } from '@/components/shared/Panel'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { actions } from '@/lib/store'
import type { CareerProfile, WorkExperience } from '@/types/learning'

const toLines = (items: string[]) => items.join('\n')
const fromLines = (text: string) => [...new Set(text.split('\n').map((line) => line.trim()).filter(Boolean))]

type ListKey = 'skills' | 'software' | 'achievements' | 'languages'
type JobDraft = WorkExperience & { dutiesText: string }

const LISTS: { key: ListKey; label: string }[] = [
  { key: 'skills', label: 'Kỹ năng' },
  { key: 'software', label: 'Phần mềm' },
  { key: 'achievements', label: 'Thành tích' },
  { key: 'languages', label: 'Ngoại ngữ' },
]

export function ProfileForm({ profile, onClose }: { profile: CareerProfile; onClose: () => void }) {
  const [basics, setBasics] = useState({ headline: profile.headline, targetRole: profile.targetRole, summary: profile.summary, education: profile.education })
  const [jobs, setJobs] = useState<JobDraft[]>(() => profile.experiences.map((job) => ({ ...job, dutiesText: toLines(job.duties) })))
  const [lists, setLists] = useState<Record<ListKey, string>>(() => ({
    skills: toLines(profile.skills),
    software: toLines(profile.software),
    achievements: toLines(profile.achievements),
    languages: toLines(profile.languages),
  }))
  const setJob = (id: string, patch: Partial<JobDraft>) => setJobs(jobs.map((job) => (job.id === id ? { ...job, ...patch } : job)))
  const addJob = () => setJobs([...jobs, { id: `job-${Date.now()}`, role: '', company: '', size: '', period: '', duties: [], dutiesText: '' }])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    actions.updateProfile({
      ...basics,
      experiences: jobs.map(({ dutiesText, ...job }) => ({ ...job, duties: fromLines(dutiesText) })),
      skills: fromLines(lists.skills),
      software: fromLines(lists.software),
      achievements: fromLines(lists.achievements),
      languages: fromLines(lists.languages),
    })
    toast.success('Đã lưu hồ sơ.')
    onClose()
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <Panel title="Thông tin chung" hint="Viết bằng tiếng Anh để dùng luôn khi phỏng vấn.">
        <div className="space-y-4">
          <Field id="headline" label="Chức danh" value={basics.headline} onChange={(headline) => setBasics({ ...basics, headline })} />
          <Field id="target" label="Vị trí mục tiêu" value={basics.targetRole} onChange={(targetRole) => setBasics({ ...basics, targetRole })} />
          <Field id="summary" label="Tóm tắt" rows={4} value={basics.summary} onChange={(summary) => setBasics({ ...basics, summary })} />
          <Field id="education" label="Học vấn" value={basics.education} onChange={(education) => setBasics({ ...basics, education })} />
        </div>
      </Panel>
      {jobs.map((job, index) => (
        <Panel
          key={job.id}
          title={`Công việc ${index + 1}`}
          action={
            <Button type="button" variant="ghost" size="sm" onClick={() => setJobs(jobs.filter((item) => item.id !== job.id))}>
              <Trash2 aria-hidden /> Bỏ
            </Button>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={`${job.id}-role`} label="Vị trí" value={job.role} onChange={(role) => setJob(job.id, { role })} />
            <Field id={`${job.id}-company`} label="Công ty" value={job.company} onChange={(company) => setJob(job.id, { company })} />
            <Field id={`${job.id}-size`} label="Quy mô" value={job.size} onChange={(size) => setJob(job.id, { size })} />
            <Field id={`${job.id}-period`} label="Thời gian" value={job.period} onChange={(period) => setJob(job.id, { period })} />
            <div className="sm:col-span-2">
              <Field id={`${job.id}-duties`} label="Công việc đã làm (mỗi dòng một ý)" rows={7} value={job.dutiesText} onChange={(dutiesText) => setJob(job.id, { dutiesText })} />
            </div>
          </div>
        </Panel>
      ))}
      <Button type="button" variant="outline" onClick={addJob}>
        <Plus aria-hidden /> Thêm công việc
      </Button>
      <Panel title="Kỹ năng và thành tích" hint="Mỗi dòng một ý.">
        <div className="grid gap-4 sm:grid-cols-2">
          {LISTS.map(({ key, label }) => (
            <Field key={key} id={key} label={label} rows={6} value={lists[key]} onChange={(text) => setLists({ ...lists, [key]: text })} />
          ))}
        </div>
      </Panel>
      <div className="flex gap-3">
        <Button type="submit" size="lg">
          Lưu hồ sơ
        </Button>
        <Button type="button" size="lg" variant="outline" onClick={onClose}>
          Hủy
        </Button>
      </div>
    </form>
  )
}

interface FieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  rows?: number
}

function Field({ id, label, value, onChange, rows }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {rows ? <Textarea id={id} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} /> : <Input id={id} value={value} onChange={(event) => onChange(event.target.value)} />}
    </div>
  )
}
