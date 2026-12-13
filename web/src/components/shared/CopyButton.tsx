import { Copy } from 'lucide-react'
import type { ComponentProps } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

interface Props extends Omit<ComponentProps<typeof Button>, 'onClick' | 'children'> {
  text: string
  label: string
  done: string
}

export function CopyButton({ text, label, done, ...props }: Props) {
  return (
    <Button
      type="button"
      variant="outline"
      {...props}
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => toast.success(done),
          () => toast.error('Không sao chép được. Hãy cho phép trình duyệt dùng bộ nhớ tạm.'),
        )
      }
    >
      <Copy aria-hidden /> {label}
    </Button>
  )
}
