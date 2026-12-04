import { Search } from 'lucide-react'
import { useMemo } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import PlayerCard from '../components/PlayerCard'
import { POSITIONS } from '../config'
import { usePlayers } from '../hooks/usePlayers'
import { useFilterStore } from '../store/useFilterStore'

export default function PlayerListPage() {
  // 서버 데이터는 TanStack Query 로 가져온다.
  const { data, isPending, isError, error, refetch } = usePlayers()
  // 검색어와 포지션 필터는 Zustand 전역 상태에서 가져온다.
  const { keyword, position, setKeyword, setPosition, reset } = useFilterStore()

  // 서버 데이터에 필터(이름/팀 검색, 포지션)를 적용한다.
  const filtered = useMemo(
    () =>
      (data ?? []).filter(
        (p) =>
          (position === 'ALL' || p.position === position) &&
          (p.name.includes(keyword) || p.team.includes(keyword)),
      ),
    [data, keyword, position],
  )

  // 불러오는 동안 카드 모양의 스켈레톤을 보여준다.
  if (isPending)
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)}
      </div>
    )

  if (isError)
    return (
      <Alert variant="destructive">
        <AlertDescription className="flex items-center gap-3">
          {error.message}
          <Button variant="outline" size="sm" onClick={() => refetch()}>다시 시도</Button>
        </AlertDescription>
      </Alert>
    )

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="이름 또는 팀 검색"
            className="pl-9"
          />
        </div>
        <Select value={position} onValueChange={setPosition}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">전체 포지션</SelectItem>
            {POSITIONS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={reset}>초기화</Button>
        <span className="ml-auto text-sm text-muted-foreground">{filtered.length}명</span>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">조건에 맞는 선수가 없습니다.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => <PlayerCard key={p.id} player={p} />)}
        </div>
      )}
    </section>
  )
}