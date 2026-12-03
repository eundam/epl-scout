import { Link, Outlet } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

// 상단 헤더는 고정하고, 아래 영역(Outlet)에 라우트별 페이지를 표시한다.
export default function Layout() {
  // 로그인한 사용자 정보와 로그아웃 함수
  const user = useAuthStore((s) => s.user)
  const signOut = useAuthStore((s) => s.signOut)

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="flex items-center justify-between bg-slate-950 px-6 py-4">
        <Link to="/" className="text-xl font-bold text-emerald-400">⚽ EPL 선수 평가</Link>
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <span>{user?.email}</span>
          <Link to="/players/new" className="rounded bg-emerald-600 px-4 py-2 text-white">
            선수 등록
          </Link>
          <button onClick={signOut} className="rounded bg-slate-700 px-3 py-2">
            로그아웃
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}