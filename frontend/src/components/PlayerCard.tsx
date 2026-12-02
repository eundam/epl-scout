import { Link } from 'react-router'
import type { Player } from '../types/player'
import PlayerImage from './PlayerImage'
import Rating from './Rating'

// 목록 화면에서 선수 한 명을 카드로 보여준다. 클릭하면 상세 화면으로 이동한다.
export default function PlayerCard({ player }: { player: Player }) {
  return (
    <Link
      to={`/players/${player.id}`}
      className="overflow-hidden rounded-xl bg-slate-800 shadow transition hover:-translate-y-1 hover:shadow-lg"
    >
      <PlayerImage src={player.imageUrl} alt={player.name} className="h-48 w-full" />
      <div className="space-y-1 p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-white">{player.name}</h2>
          <span className="rounded bg-emerald-600 px-2 py-0.5 text-xs text-white">
            {player.position}
          </span>
        </div>
        <p className="text-sm text-slate-400">{player.team}</p>
        <Rating value={player.rating} />
      </div>
    </Link>
  )
}