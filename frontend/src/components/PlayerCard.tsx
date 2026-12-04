import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { Player } from '../types/player'
import PlayerImage from './PlayerImage'
import Rating from './Rating'

// 목록 화면에서 선수 한 명을 카드로 보여준다. 클릭하면 상세 화면으로 이동한다.
export default function PlayerCard({ player }: { player: Player }) {
  return (
    <Link to={`/players/${player.id}`} className="group block">
      <Card className="gap-0 overflow-hidden py-0 transition duration-200 group-hover:-translate-y-1 group-hover:border-primary/60 group-hover:shadow-lg group-hover:shadow-primary/10">
        <div className="overflow-hidden">
          <PlayerImage
            src={player.imageUrl}
            alt={player.name}
            className="h-52 w-full transition duration-300 group-hover:scale-105"
          />
        </div>
        <CardContent className="space-y-2 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="truncate font-bold">{player.name}</h2>
            <Badge>{player.position}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">{player.team}</p>
          <Rating value={player.rating} />
        </CardContent>
      </Card>
    </Link>
  )
}