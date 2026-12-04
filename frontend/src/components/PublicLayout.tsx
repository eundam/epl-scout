import { Link, Outlet } from 'react-router'
import { Button } from '@/components/ui/button'
import BrandLogo from './BrandLogo'
import GithubIcon from './GithubIcon'

// 로그인 전 화면(랜딩/로그인/회원가입)의 공통 틀: 글로우 배경 + 상단 헤더
export default function PublicLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* 배경 글로우 */}
      <div className="pointer-events-none absolute -top-40 left-1/4 size-[36rem] rounded-full bg-violet-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 right-0 size-[34rem] rounded-full bg-emerald-500/15 blur-3xl" />

      <header className="relative z-10 border-b border-white/5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <BrandLogo to="/welcome" />
          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost"><Link to="/login">로그인</Link></Button>
            <Button asChild className="rounded-full px-5"><Link to="/signup">회원가입</Link></Button>
            <Button asChild variant="outline" size="icon" className="rounded-xl">
              <a href="https://github.com/eundam/epl-scout" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon className="size-4" />
              </a>
            </Button>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        <Outlet />
      </main>
    </div>
  )
}