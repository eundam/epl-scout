import { Link, useNavigate, useParams } from 'react-router'
import PlayerImage from '../components/PlayerImage'
import Rating from '../components/Rating'
import { useDeletePlayer, usePlayer } from '../hooks/usePlayers'

export default function PlayerDetailPage() {
  // URL 의 /players/:id 에서 id 를 꺼낸다.
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: player, isPending, isError, error } = usePlayer(id)
  const remove = useDeletePlayer()

  if (isPending) return <p className="text-slate-300">불러오는 중…</p>
  if (isError) return <p className="text-red-400">{error.message}</p>

  // 삭제 확인 후 요청, 성공하면 목록으로 이동한다.
  const handleDelete = () => {
    if (!confirm(`'${player.name}' 선수를 삭제할까요?`)) return
    remove.mutate(id, { onSuccess: () => navigate('/') })
  }

  return (
    <article className="mx-auto max-w-2xl overflow-hidden rounded-xl bg-slate-800">
      <PlayerImage src={player.imageUrl} alt={player.name} className="h-72 w-full" />
      <div className="space-y-3 p-6 text-white">
        <h1 className="text-2xl font-bold">{player.name}</h1>
        <p className="text-slate-400">{player.team} · {player.position}</p>
        <Rating value={player.rating} />
        <p className="whitespace-pre-wrap">{player.report}</p>
        <p className="text-xs text-slate-500">
          등록일 {new Date(player.createdAt).toLocaleDateString('ko-KR')}
        </p>
        {remove.isError && <p className="text-red-400">{remove.error.message}</p>}
        <div className="flex gap-3 pt-2">
          <Link to={`/players/${id}/edit`} className="rounded bg-emerald-600 px-4 py-2">
            수정
          </Link>
          <button
            onClick={handleDelete}
            disabled={remove.isPending}
            className="rounded bg-red-600 px-4 py-2 disabled:opacity-50"
          >
            삭제
          </button>
        </div>
      </div>
    </article>
  )
}