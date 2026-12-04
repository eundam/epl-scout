import { ShieldCheck, Trophy } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Props {
  title: string // 위쪽 큰 제목
  subtitle: string // 큰 제목 아래 설명
  cardTitle: string
  cardDescription: string
  children: ReactNode
}

// 로그인/회원가입 화면의 공통 모양: 배지 + 큰 제목 + 카드
export default function AuthShell({ title, subtitle, cardTitle, cardDescription, children }: Props) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-14 text-center">
      <span className="flex items-center gap-2 rounded-full border bg-card/60 py-1.5 pl-1.5 pr-4 text-sm">
        <span className="flex size-6 items-center justify-center rounded-full bg-linear-to-br from-violet-500 via-emerald-400 to-lime-300">
          <Trophy className="size-3.5 text-black/80" />
        </span>
        EPL 선수 평가
      </span>
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-3 text-muted-foreground">{subtitle}</p>

      <Card className="mt-10 w-full rounded-3xl bg-card/70 text-left backdrop-blur">
        <CardHeader>
          <CardTitle className="text-lg">{cardTitle}</CardTitle>
          <CardDescription>{cardDescription}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>

      <p className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5" /> Supabase로 안전하게 보호되는 나만의 기록
      </p>
    </div>
  )
}