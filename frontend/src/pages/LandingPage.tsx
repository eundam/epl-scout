import { ArrowRight, ClipboardList, Search, ShieldCheck, Sparkles, Star, Trophy } from 'lucide-react'
import { Link, Navigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '../store/useAuthStore'

// 오른쪽 그래픽: 경기장 센터서클 + 트로피 + 떠 있는 카드
function PitchArt() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.03]" />
      <div className="absolute inset-[12%] rounded-full border border-white/10" />
      <div className="absolute inset-[24%] rounded-full border border-white/10" />
      <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10" /> {/* 하프라인 */}
      <div className="absolute inset-[34%] flex items-center justify-center rounded-full bg-linear-to-br from-violet-500 via-emerald-400 to-lime-300 shadow-2xl shadow-emerald-500/30">
        <span className="flex size-1/2 items-center justify-center rounded-full bg-black/25">
          <Trophy className="size-8 text-white" />
        </span>
      </div>

      <span className="absolute right-0 top-4 flex items-center gap-2 rounded-full border bg-card/80 px-4 py-2 text-xs backdrop-blur">
        <ClipboardList className="size-3.5" /> 나의 스카우팅 노트
      </span>
      <span className="absolute right-6 top-[22%] rounded-full border bg-card/80 px-4 py-1.5 text-xs font-semibold tracking-widest backdrop-blur">
        POSITION · FW
      </span>

      <div className="absolute -left-2 bottom-2 w-60 rounded-3xl border bg-card/90 p-5 shadow-xl backdrop-blur">
        <p className="text-xs tracking-widest text-muted-foreground">오늘의 선수</p>
        <p className="mt-2 text-lg font-bold">엘링 홀란</p>
        <p className="text-sm text-muted-foreground">맨체스터 시티</p>
        <div className="mt-3 flex items-center gap-1 text-sm">
          {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="size-4 fill-amber-400 text-amber-400" />)}
          <span className="ml-1 text-muted-foreground">5.0</span>
        </div>
      </div>
    </div>
  )
}

const features = [
  { icon: ClipboardList, title: '한 곳에 모으는 스카우팅', desc: '기억하고 싶은 선수와 내 평가를 놓치지 않게 기록하세요.' },
  { icon: Star, title: '나만의 평점', desc: '경기를 본 느낌 그대로 1점부터 5점까지 남길 수 있어요.' },
  { icon: Search, title: '검색과 포지션 필터', desc: '이름, 팀, 포지션으로 원하는 선수를 바로 찾아보세요.' },
]

export default function LandingPage() {
  const status = useAuthStore((s) => s.status)
  // 이미 로그인했다면 랜딩 대신 목록으로 보낸다.
  if (status === 'authenticated') return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="size-4 text-primary" /> 나만의 선수 아카이브
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            좋아하는 선수를,<br />
            <span className="bg-linear-to-r from-violet-300 via-emerald-300 to-lime-300 bg-clip-text text-transparent">
              내 눈으로 평가하다.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            EPL 선수를 평점과 스카우팅 리포트로 기록하세요. 팀과 포지션별로 모아 보고,
            언제든 다시 꺼내 볼 수 있어요.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-2xl px-6">
              <Link to="/login">로그인하고 시작하기 <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-2xl px-6">
              <Link to="/signup">무료로 가입하기</Link>
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="size-4 text-primary" /> Supabase 계정으로 안전하게 동기화됩니다.
          </p>
        </div>
        <PitchArt />
      </div>

      <div className="mt-20 grid gap-5 md:grid-cols-3">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex gap-4 rounded-3xl border bg-card/60 p-6 backdrop-blur">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border bg-secondary">
              <Icon className="size-5 text-primary" />
            </span>
            <div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}