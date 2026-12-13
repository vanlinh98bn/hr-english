import { CopyButton } from '@/components/shared/CopyButton'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { ContentGate } from '@/components/shared/States'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { actions, useLearner } from '@/lib/store'
import type { DocumentTemplate } from '@/types/content'

export default function TemplatesPage() {
  return (
    <>
      <PageHeader back={{ to: '/courses', label: 'Khóa học' }} title="Mẫu văn bản HR" subtitle="Điền vào ô trống rồi sao chép bản tiếng Anh. Đọc lại và kiểm tra luật hiện hành trước khi gửi thật." />
      <ContentGate>
        {(content) => (
          <div className="space-y-3">
            {content.templates.map((template) => (
              <Reveal key={template.id} title={`${template.titleVi} (${template.group})`}><TemplateForm template={template} /></Reveal>
            ))}
          </div>
        )}
      </ContentGate>
    </>
  )
}

function TemplateForm({ template }: { template: DocumentTemplate }) {
  const { drafts } = useLearner()
  const draftKey = (field: string) => `template:${template.id}:${field}`
  const filled = template.body.replace(/\{\{(\w+)\}\}/g, (_, key: string) => drafts[draftKey(key)] || `[${template.fields.find((f) => f.key === key)?.label ?? key}]`)
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        {template.fields.map((field) => (
          <div key={field.key} className="space-y-1.5">
            <Label htmlFor={draftKey(field.key)}>{field.label}</Label>
            <Input id={draftKey(field.key)} value={drafts[draftKey(field.key)] ?? ''} placeholder={field.placeholder} onChange={(event) => actions.setDraft(draftKey(field.key), event.target.value)} />
          </div>
        ))}
      </div>
      <div>
        <p lang="en" className="mb-3 rounded-xl bg-muted/60 p-4 whitespace-pre-line">{filled}</p>
        <CopyButton text={filled} label="Sao chép" done="Đã sao chép văn bản" />
      </div>
    </div>
  )
}
