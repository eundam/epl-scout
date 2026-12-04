import { Star } from 'lucide-react'

// 평점(1~5)을 별 아이콘으로 표시한다.
export default function Rating({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`평점 ${value}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={n <= value ? 'size-4 fill-amber-400 text-amber-400' : 'size-4 text-muted-foreground/40'}
        />
      ))}
    </div>
  )
}