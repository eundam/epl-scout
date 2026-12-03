import { Navigate, Outlet } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

// 로그인하지 않았으면 /login으로 보낸다.
export default function ProtectedRoute() {
  const status = useAuthStore((s) => s.status)
  if (status === 'loading') return <p className="p-6 text-slate-300">로그인 확인 중…</p>
  if (status === 'unauthenticated') return <Navigate to="/login" replace />
  return <Outlet />
}