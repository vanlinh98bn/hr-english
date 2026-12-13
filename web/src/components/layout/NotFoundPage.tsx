import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/shared/States'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <EmptyState icon={Compass} title="Không tìm thấy trang này">
      <Button asChild>
        <Link to="/">Về Dashboard</Link>
      </Button>
    </EmptyState>
  )
}
