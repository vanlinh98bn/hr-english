import { FileText, UploadCloud } from 'lucide-react'
import { useRef, useState, type DragEvent } from 'react'
import { Notice } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/lib/date'
import { actions, useLearner } from '@/lib/store'
import { cn } from '@/lib/utils'

const MAX_BYTES = 5 * 1024 * 1024

/** Checks extension, size and the file signature, so a renamed file is rejected early. */
async function findProblem(file: File): Promise<string | null> {
  const extension = file.name.split('.').pop()?.toLowerCase()
  if (extension !== 'pdf' && extension !== 'docx') return 'Chỉ nhận file PDF hoặc DOCX.'
  if (file.size > MAX_BYTES) return 'File lớn hơn 5 MB. Hãy xuất lại CV với dung lượng nhỏ hơn.'
  const signature = String.fromCharCode(...new Uint8Array(await file.slice(0, 4).arrayBuffer()))
  const valid = extension === 'pdf' ? signature === '%PDF' : signature.startsWith('PK')
  return valid ? null : 'File bị hỏng hoặc sai định dạng. Hãy mở thử rồi lưu lại.'
}

export function CvUpload() {
  const { cvFile } = useLearner()
  const input = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')

  const accept = async (file: File | undefined) => {
    if (!file) return
    setError('')
    setChecking(true)
    try {
      const problem = await findProblem(file)
      if (problem) setError(problem)
      else actions.setCvFile({ name: file.name, size: file.size, selectedAt: new Date().toISOString() })
    } catch {
      setError('Không đọc được file này. Hãy thử chọn lại.')
    } finally {
      setChecking(false)
    }
  }

  const drop = (event: DragEvent) => {
    event.preventDefault()
    setDragging(false)
    void accept(event.dataTransfer.files[0])
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={drop}
        className={cn('flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors', dragging ? 'border-ring bg-secondary' : 'bg-card')}
      >
        <UploadCloud className="size-10 text-ring" aria-hidden />
        <div>
          <p className="text-lg font-semibold">Kéo CV vào đây</p>
          <p className="text-sm text-muted-foreground">PDF hoặc DOCX, tối đa 5 MB</p>
        </div>
        <Button onClick={() => input.current?.click()} disabled={checking}>
          {checking ? 'Đang kiểm tra...' : 'Chọn file'}
        </Button>
        <input
          ref={input}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          aria-label="Chọn file CV"
          onChange={(event) => {
            void accept(event.target.files?.[0])
            event.target.value = ''
          }}
        />
      </div>
      {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
      {cvFile && (
        <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3">
          <FileText className="size-5 shrink-0 text-ring" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{cvFile.name}</p>
            <p className="text-sm text-muted-foreground">
              {Math.max(1, Math.round(cvFile.size / 1024))} KB · Chọn lúc {formatDateTime(cvFile.selectedAt)}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => actions.setCvFile(null)}>
            Bỏ
          </Button>
        </div>
      )}
      <Notice title="App không tự đọc nội dung CV">App chỉ kiểm tra định dạng và ghi nhớ tên file; nội dung CV không được gửi hay lưu ở đâu. Hồ sơ bên dưới được nhập tay từ CV của bạn. Khi CV thay đổi, bấm “Sửa hồ sơ” để cập nhật.</Notice>
    </div>
  )
}
