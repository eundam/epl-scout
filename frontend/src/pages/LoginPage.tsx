import { LogIn } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import AuthShell from '../components/AuthShell'
import { EmailField, OrDivider, PasswordField } from '../components/AuthFields'
import GithubIcon from '../components/GithubIcon'
import { useAuthStore } from '../store/useAuthStore'

export default function LoginPage() {
  const { signIn, githubSignIn, status } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  // 다른 화면에서 넘겨 준 안내 문구 (없으면 undefined)
  const notice = (location.state as { notice?: string } | null)?.notice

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
      const msg = (err as Error).message
      // 인증 메일을 아직 누르지 않았을 때의 영어 오류를 한국어로 안내한다.
      setError(
        msg === 'Email not confirmed'
          ? '이메일 인증이 필요합니다. 받은편지함(스팸함 포함)의 인증 링크를 눌러 주세요.'
          : msg,
      )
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

  return (
    <AuthShell
      title="다시 만나 반가워요"
      subtitle="스카우팅 노트로 돌아와 오늘의 선수를 기록해 보세요."
      cardTitle="계정으로 로그인"
      cardDescription="이메일과 비밀번호를 입력해 주세요."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {notice && <Alert><AlertDescription>{notice}</AlertDescription></Alert>}
        <EmailField value={email} onChange={setEmail} />
        <PasswordField value={password} onChange={setPassword} />
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        <Button type="submit" size="lg" className="w-full rounded-xl" disabled={busy}>
          <LogIn /> {busy ? '인증 중…' : '로그인'}
        </Button>
        <OrDivider />
        <Button type="button" variant="outline" size="lg" className="w-full rounded-xl" onClick={handleGithub}>
          <GithubIcon className="size-4" /> GitHub로 계속하기
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          계정이 없으신가요? <Link to="/signup" className="font-semibold text-foreground underline underline-offset-4">회원가입</Link>
        </p>
      </form>
    </AuthShell>
  )
}