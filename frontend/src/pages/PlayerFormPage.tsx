import { useNavigate, useParams } from 'react-router'
import PlayerForm from '../components/PlayerForm'
import { CURRENT_USER_ID } from '../config'
import { useCreatePlayer, usePlayer, useUpdatePlayer } from '../hooks/usePlayers'
import type { PlayerInput } from '../types/player'

export default function PlayerFormPage() {
  const { id } = useParams() // id 가 있으면 수정, 없으면 등록
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  // 수정 모드에서만 기존 데이터를 불러온다 (id 가 없으면 요청하지 않음).
  const { data: player, isPending } = usePlayer(id ?? '')
  const create = useCreatePlayer()
  const update = useUpdatePlayer()

  if (isEdit && isPending) return <p className="text-slate-300">불러오는 중…</p>

  const handleSubmit = (input: PlayerInput) => {
    if (id) {
      update.mutate({ id, body: input }, { onSuccess: () => navigate(`/players/${id}`) })
    } else {
      create.mutate(
        { ...input, userId: CURRENT_USER_ID },
        { onSuccess: (p) => navigate(`/players/${p.id}`) },
      )
    }
  }

  const mutation = isEdit ? update : create
  return (
    <>
      <h1 className="mb-6 text-center text-xl font-bold text-white">
        {isEdit ? '선수 수정' : '선수 등록'}
      </h1>
      <PlayerForm
        initial={player}
        submitting={mutation.isPending}
        errorMessage={mutation.error?.message}
        onSubmit={handleSubmit}
      />
    </>
  )
}