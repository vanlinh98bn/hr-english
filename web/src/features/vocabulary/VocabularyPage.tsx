import { BookA, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyState } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Flashcards } from '@/features/vocabulary/Flashcards'
import { ReviewHistory } from '@/features/vocabulary/ReviewHistory'
import { VocabularyQuiz } from '@/features/vocabulary/VocabularyQuiz'
import { WordDialog } from '@/features/vocabulary/WordDialog'
import { WordList } from '@/features/vocabulary/WordList'
import { useLearner } from '@/lib/store'
import type { SavedWord } from '@/types/learning'

export default function VocabularyPage() {
  const { vocabulary } = useLearner()
  const [editing, setEditing] = useState<SavedWord | 'new' | null>(null)
  return (
    <>
      <PageHeader
        title="Vocabulary Notebook"
        subtitle={vocabulary.length ? `${vocabulary.length} từ của bạn. Từ nào quên sẽ được hỏi lại sớm hơn.` : 'Nơi giữ những từ bạn muốn nhớ.'}
        action={
          <Button onClick={() => setEditing('new')}>
            <Plus aria-hidden /> Thêm từ
          </Button>
        }
      />
      {vocabulary.length ? (
        <Tabs defaultValue="cards" className="gap-5">
          <TabsList className="max-w-full justify-start overflow-x-auto">
            <TabsTrigger value="cards">Thẻ ôn</TabsTrigger>
            <TabsTrigger value="quiz">Kiểm tra</TabsTrigger>
            <TabsTrigger value="list">Danh sách</TabsTrigger>
            <TabsTrigger value="history">Lịch sử</TabsTrigger>
          </TabsList>
          <TabsContent value="cards" className="text-base">
            <Flashcards words={vocabulary} />
          </TabsContent>
          <TabsContent value="quiz" className="text-base">
            <VocabularyQuiz words={vocabulary} />
          </TabsContent>
          <TabsContent value="list" className="text-base">
            <WordList words={vocabulary} onEdit={setEditing} />
          </TabsContent>
          <TabsContent value="history" className="text-base">
            <ReviewHistory words={vocabulary} />
          </TabsContent>
        </Tabs>
      ) : (
        <EmptyState icon={BookA} title="Sổ từ đang trống">
          <p>Khi học bài, bấm biểu tượng đánh dấu cạnh từ để lưu vào đây. Bạn cũng có thể tự thêm từ gặp ở nơi làm việc.</p>
          <Button asChild>
            <Link to="/lessons">Học bài hôm nay</Link>
          </Button>
        </EmptyState>
      )}
      {editing && <WordDialog word={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </>
  )
}
