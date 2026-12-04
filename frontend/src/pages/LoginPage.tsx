import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

export default function LoginPage() {
  const { signIn, githubSignIn, status } = useAuthStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (status === 'authenticated') return <Navigate to="/" replace />

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault() // 폼 제출 시 새로고침 방지
    setBusy(true); setError('')
    try {
      await signIn(email, password)
      navigate('/')
    } catch (err) {
      setError((err as Error).message)
    } finally { setBusy(false) }
  }

  const handleGithub = async () => {
    setError('')
    try {
      await githubSignIn() // GitHub 화면으로 이동한다
    } catch (err) {
      setError((err as Error).message)
    }
  }

  const input = 'w-full rounded bg-slate-700 px-3 py-2 text-white outline-none'
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-xl bg-slate-800 p-8 shadow-lg">
        <h1 className="text-center text-2xl font-bold text-emerald-400">⚽ EPL 선수 평가</h1>
        <p className="text-center text-slate-400">로그인</p>
        <input className={input} type="email" placeholder="이메일" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={input} type="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button disabled={busy} className="w-full rounded bg-emerald-600 py-2 font-semibold text-white disabled:opacity-50">
          {busy ? '인증 중…' : '로그인'}
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-700" />또는<span className="h-px flex-1 bg-slate-700" />
        </div>

        <button type="button" onClick={handleGithub} className="w-full rounded bg-slate-950 py-2 font-semibold text-white hover:bg-black">
          GitHub로 로그인
        </button>

        <p className="text-center text-sm text-slate-400">
          계정이 없나요? <Link to="/signup" className="text-emerald-400">회원가입</Link>
        </p>
      </form>
    </div>
  )
}