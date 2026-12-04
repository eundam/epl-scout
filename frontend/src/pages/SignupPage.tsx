import { UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import AuthShell from '../components/AuthShell'
import { EmailField, OrDivider, PasswordField } from '../components/AuthFields'
import GithubIcon from '../components/GithubIcon'
import { useAuthStore } from '../store/useAuthStore'

export default function SignupPage() {
  const { signUp, githubSignIn, status } = useAuthStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (status === 'authenticated') return <Navigate to="/" replace />

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (password !== confirm) return setError('비밀번호가 일치하지 않습니다.')
    setBusy(true); setError('')
    try {
      await signUp(email, password)
      navigate('/login')
    } catch (err) {
      setError((err as Error).message)
    } finally { setBusy(false) }
  }

  const handleGithub = async () => {
    setError('')
    try {
      await githubSignIn()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <AuthShell
      title="나만의 스카우팅을 시작하세요"
      subtitle="이메일로 가입하고 선수 평가를 한 곳에 모아 보세요."
      cardTitle="새 계정 만들기"
      cardDescription="나만의 스카우팅 노트를 시작해 보세요."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <EmailField value={email} onChange={setEmail} />
        <PasswordField label="비밀번호" placeholder="8자 이상 입력해 주세요" minLength={8}
          autoComplete="new-password" value={password} onChange={setPassword} />
        <PasswordField id="confirm" label="비밀번호 확인" placeholder="비밀번호를 한 번 더 입력해 주세요"
          autoComplete="new-password" value={confirm} onChange={setConfirm} />
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        <Button type="submit" size="lg" className="w-full rounded-xl" disabled={busy}>
          <UserPlus /> {busy ? '등록 중…' : '회원가입'}
        </Button>
        <OrDivider />
        <Button type="button" variant="outline" size="lg" className="w-full rounded-xl" onClick={handleGithub}>
          <GithubIcon className="size-4" /> GitHub로 계속하기
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          이미 계정이 있으신가요? <Link to="/login" className="font-semibold text-foreground underline underline-offset-4">로그인</Link>
        </p>
      </form>
    </AuthShell>
  )
}