import { useMemo } from 'react'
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

  if (isPending) return <p className="text-slate-300">불러오는 중…</p>
  if (isError)
    return (
      <div className="text-red-400">
        {error.message}{' '}
        <button className="underline" onClick={() => refetch()}>다시 시도</button>
      </div>
    )

  return (
    <section>
      <div className="mb-6 flex flex-wrap gap-3">
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="이름 또는 팀 검색"
          className="rounded bg-slate-700 px-3 py-2 text-white outline-none"
        />
        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="rounded bg-slate-700 px-3 py-2 text-white"
        >
          <option value="ALL">전체 포지션</option>
          {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <button onClick={reset} className="rounded bg-slate-600 px-3 py-2 text-white">
          초기화
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-slate-400">조건에 맞는 선수가 없습니다.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => <PlayerCard key={p.id} player={p} />)}
        </div>
      )}
    </section>
  )
}