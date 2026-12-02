import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createPlayer, deletePlayer, getPlayer, getPlayers, updatePlayer } from '../api/players'
import type { PlayerInput } from '../types/player'

// 쿼리 키: 상세 키가 목록 키로 시작하므로 목록을 무효화하면 상세도 함께 갱신된다.
export const playerKeys = {
  all: ['players'] as const,
  detail: (id: string) => ['players', id] as const,
}

// 목록 조회
export const usePlayers = () => useQuery({ queryKey: playerKeys.all, queryFn: getPlayers })

// 단건 조회 (id 가 없으면 요청하지 않는다)
export const usePlayer = (id: string) =>
  useQuery({ queryKey: playerKeys.detail(id), queryFn: () => getPlayer(id), enabled: !!id })

// 등록: 성공하면 목록 캐시를 무효화해 최신 데이터를 다시 가져온다.
export function useCreatePlayer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createPlayer,
    onSuccess: () => qc.invalidateQueries({ queryKey: playerKeys.all }),
  })
}

// 수정
export function useUpdatePlayer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: PlayerInput }) => updatePlayer(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: playerKeys.all }),
  })
}

// 삭제
export function useDeletePlayer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deletePlayer,
    onSuccess: () => qc.invalidateQueries({ queryKey: playerKeys.all }),
  })
}