import { LogOut, Plus } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '../store/useAuthStore'
import BrandLogo from './BrandLogo'

// 상단 헤더는 고정하고, 아래 영역(Outlet)에 라우트별 페이지를 표시한다.
export default function Layout() {
  // 로그인한 사용자 정보와 로그아웃 함수
  const user = useAuthStore((s) => s.user)
  const signOut = useAuthStore((s) => s.signOut)

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute -top-40 left-1/4 size-[36rem] rounded-full bg-violet-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 right-0 size-[34rem] rounded-full bg-emerald-500/10 blur-3xl" />

      <header className="sticky top-0 z-10 border-b border-white/5 bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <BrandLogo to="/" />
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">{user?.email}</span>
            <Button asChild size="sm" className="rounded-full">
              <Link to="/players/new"><Plus /> 선수 등록</Link>
            </Button>
            <Button variant="outline" size="sm" className="rounded-full" onClick={signOut}>
              <LogOut /> 로그아웃
            </Button>
          </div>
        </div>
      </header>
      <main className="relative z-10 mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}