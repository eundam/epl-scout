import { useState, type FormEvent } from 'react'
import { POSITIONS } from '../config'
import type { Player, PlayerInput } from '../types/player'

interface Props {
  initial?: Player // 있으면 수정 모드, 없으면 등록 모드
  submitting: boolean // 저장 요청 중인지
  errorMessage?: string // 서버가 돌려준 에러 메시지
  onSubmit: (input: PlayerInput) => void
}

const inputClass =
  'w-full rounded bg-slate-700 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500'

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
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl space-y-4">
      <input className={inputClass} placeholder="선수 이름" value={name}
        onChange={(e) => setName(e.target.value)} required />
      <input className={inputClass} placeholder="소속 팀" value={team}
        onChange={(e) => setTeam(e.target.value)} required />
      <div className="flex gap-4">
        <select className={inputClass} value={position} onChange={(e) => setPosition(e.target.value)}>
          {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select className={inputClass} value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}점</option>)}
        </select>
      </div>
      <input className={inputClass} placeholder="이미지 경로 (예: /players/haaland.png)"
        value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
      <textarea className={inputClass} rows={5} placeholder="스카우팅 리포트" value={report}
        onChange={(e) => setReport(e.target.value)} required />
      {errorMessage && <p className="text-sm text-red-400">{errorMessage}</p>}
      <button disabled={submitting}
        className="w-full rounded bg-emerald-600 py-2 font-bold text-white hover:bg-emerald-500 disabled:opacity-50">
        {submitting ? '저장 중…' : initial ? '수정하기' : '등록하기'}
      </button>
    </form>
  )
}