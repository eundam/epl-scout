import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

export default function SignupPage() {
  const { signUp } = useAuthStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (password !== confirm) return setError('비밀번호가 일치하지 않습니다.')
    setBusy(true); setError('')
    try {
      await signUp(email, password)
      // "Confirm email"을 껐다면 가입 즉시 로그인되어 / 로 이동하고,
      // 켰다면 로그인 화면으로 돌아가 메일 인증을 안내받는다.
      navigate('/login')
    } catch (err) {
      setError((err as Error).message)
    } finally { setBusy(false) }
  }

  const input = 'w-full rounded bg-slate-700 px-3 py-2 text-white outline-none'
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-xl bg-slate-800 p-8 shadow-lg">
        <h1 className="text-center text-2xl font-bold text-emerald-400">⚽ EPL 선수 평가</h1>
        <p className="text-center text-slate-400">회원가입</p>
        <input className={input} type="email" placeholder="이메일" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={input} type="password" placeholder="비밀번호 (6자 이상)" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
        <input className={input} type="password" placeholder="비밀번호 확인" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button disabled={busy} className="w-full rounded bg-emerald-600 py-2 font-semibold text-white disabled:opacity-50">
          {busy ? '등록 중…' : '회원가입'}
        </button>
        <p className="text-center text-sm text-slate-400">
          이미 계정이 있나요? <Link to="/login" className="text-emerald-400">로그인</Link>
        </p>
      </form>
    </div>
  )
}