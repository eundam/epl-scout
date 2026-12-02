import { Link, Outlet } from 'react-router'

// 상단 헤더는 고정하고, 아래 영역(Outlet)에 라우트별 페이지를 표시한다.
export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-900">
      <header className="flex items-center justify-between bg-slate-950 px-6 py-4">
        <Link to="/" className="text-xl font-bold text-emerald-400">⚽ EPL 선수 평가</Link>
        <Link to="/players/new" className="rounded bg-emerald-600 px-4 py-2 text-white">
          선수 등록
        </Link>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}