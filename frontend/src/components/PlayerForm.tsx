import { useState, type FormEvent } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { POSITIONS } from '../config'
import type { Player, PlayerInput } from '../types/player'

interface Props {
  initial?: Player // 있으면 수정 모드, 없으면 등록 모드
  submitting: boolean // 저장 요청 중인지
  errorMessage?: string // 서버가 돌려준 에러 메시지
  onSubmit: (input: PlayerInput) => void
}

export default function PlayerForm({ initial, submitting, errorMessage, onSubmit }: Props) {
  // 입력값 상태: 수정 모드면 기존 값으로 시작한다.
  const [name, setName] = useState(initial?.name ?? '')
  const [team, setTeam] = useState(initial?.team ?? '')
  const [position, setPosition] = useState(initial?.position ?? 'FW')
  const [rating, setRating] = useState(initial?.rating ?? 3)
  const [report, setReport] = useState(initial?.report ?? '')
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? '')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // 이미지 경로가 비어 있으면 null 로 보낸다.
    onSubmit({ name, team, position, rating, report, imageUrl: imageUrl.trim() || null })
  }

  return (
    <Card className="mx-auto max-w-xl">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">선수 이름</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="team">소속 팀</Label>
            <Input id="team" value={team} onChange={(e) => setTeam(e.target.value)} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>포지션</Label>
              <Select value={position} onValueChange={setPosition}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {POSITIONS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>평점</Label>
              <Select value={String(rating)} onValueChange={(v) => setRating(Number(v))}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((n) => <SelectItem key={n} value={String(n)}>{n}점</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="imageUrl">이미지 경로 (선택)</Label>
            <Input id="imageUrl" placeholder="예: /players/haaland.jpg" value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="report">스카우팅 리포트</Label>
            <Textarea id="report" rows={5} value={report} onChange={(e) => setReport(e.target.value)} required />
          </div>
          {errorMessage && (
            <Alert variant="destructive"><AlertDescription>{errorMessage}</AlertDescription></Alert>
          )}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? '저장 중…' : initial ? '수정하기' : '등록하기'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}