import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

interface FieldProps {
  value: string
  onChange: (v: string) => void
}

// 이메일 입력칸 (왼쪽 메일 아이콘)
export function EmailField({ value, onChange }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="email">이메일</Label>
      <div className="relative">
        <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input id="email" type="email" autoComplete="email" placeholder="you@example.com"
          className="h-11 rounded-xl pl-10" value={value} onChange={(e) => onChange(e.target.value)} required />
      </div>
    </div>
  )
}

// 비밀번호 입력칸 (왼쪽 자물쇠 아이콘, 오른쪽 보기/숨기기 버튼)
export function PasswordField({
  id = 'password', label = '비밀번호', placeholder, autoComplete = 'current-password', minLength, value, onChange,
}: FieldProps & { id?: string; label?: string; placeholder?: string; autoComplete?: string; minLength?: number }) {
  const [show, setShow] = useState(false)
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input id={id} type={show ? 'text' : 'password'} autoComplete={autoComplete} placeholder={placeholder}
          minLength={minLength} className="h-11 rounded-xl px-10" value={value}
          onChange={(e) => onChange(e.target.value)} required />
        <button type="button" onClick={() => setShow(!show)} aria-label="비밀번호 보기"
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </div>
  )
}

// "또는" 구분선
export function OrDivider() {
  return (
    <div className="flex items-center">
      <Separator className="flex-1" />
      <span className="px-3 text-xs text-muted-foreground">또는</span>
      <Separator className="flex-1" />
    </div>
  )
}