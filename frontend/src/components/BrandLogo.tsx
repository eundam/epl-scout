import { Trophy } from 'lucide-react'
import { Link } from 'react-router'

// 그라데이션 원형 로고 + 서비스 이름. to 는 클릭하면 이동할 주소.
export default function BrandLogo({ to }: { to: string }) {
  return (
    <Link to={to} className="flex items-center gap-3">
      <span className="flex size-11 items-center justify-center rounded-full bg-linear-to-br from-violet-500 via-emerald-400 to-lime-300 shadow-lg shadow-emerald-500/30">
        <Trophy className="size-5 text-black/80" />
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-bold">EPL 선수 평가</span>
        <span className="block text-[11px] tracking-[0.25em] text-muted-foreground">SCOUTING NOTEBOOK</span>
      </span>
    </Link>
  )
}