import { Suspense } from 'react'
import { SearchContent } from './SearchContent'

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-ink-soft">Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}
