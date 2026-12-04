import { Pencil, Trash2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import PlayerImage from '../components/PlayerImage'
import Rating from '../components/Rating'
import { useDeletePlayer, usePlayer } from '../hooks/usePlayers'

export default function PlayerDetailPage() {
  // URL 의 /players/:id 에서 id 를 꺼낸다.
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: player, isPending, isError, error } = usePlayer(id)
  const remove = useDeletePlayer()

  if (isPending) return <Skeleton className="mx-auto h-[28rem] max-w-2xl rounded-xl" />
  if (isError)
    return (
      <Alert variant="destructive" className="mx-auto max-w-2xl">
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    )

  // 확인 창에서 "삭제"를 누르면 요청하고, 성공하면 목록으로 이동한다.
  const handleDelete = () => remove.mutate(id, { onSuccess: () => navigate('/') })

  return (
    <Card className="mx-auto max-w-2xl gap-0 overflow-hidden py-0">
      <PlayerImage src={player.imageUrl} alt={player.name} className="h-80 w-full" />
      <CardContent className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{player.name}</h1>
            <p className="text-muted-foreground">{player.team}</p>
          </div>
          <Badge className="text-sm">{player.position}</Badge>
        </div>
        <Rating value={player.rating} />
        <p className="whitespace-pre-wrap leading-relaxed">{player.report}</p>
        <p className="text-xs text-muted-foreground">
          등록일 {new Date(player.createdAt).toLocaleDateString('ko-KR')}
        </p>
        {remove.isError && (
          <Alert variant="destructive"><AlertDescription>{remove.error.message}</AlertDescription></Alert>
        )}
        <div className="flex gap-3 pt-2">
          <Button asChild>
            <Link to={`/players/${id}/edit`}><Pencil /> 수정</Link>
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" disabled={remove.isPending}><Trash2 /> 삭제</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>'{player.name}' 선수를 삭제할까요?</AlertDialogTitle>
                <AlertDialogDescription>삭제하면 되돌릴 수 없습니다.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>취소</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>삭제</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  )
}