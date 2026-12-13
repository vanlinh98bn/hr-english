import { Component, type ReactNode } from 'react'
import { ErrorState } from '@/components/shared/States'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <ErrorState message="Trang này gặp lỗi. Dữ liệu học của bạn vẫn được giữ trong trình duyệt." /> : this.props.children
  }
}
