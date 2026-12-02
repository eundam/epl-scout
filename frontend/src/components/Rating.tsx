// 평점(1~5)을 별 모양으로 표시한다.
export default function Rating({ value }: { value: number }) {
  return (
    <span className="text-amber-400" aria-label={`평점 ${value}점`}>
      {'★'.repeat(value)}
      {'☆'.repeat(5 - value)}
    </span>
  )
}