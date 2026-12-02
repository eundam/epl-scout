import { api } from './client'
import type { CreatePlayerRequest, Player, PlayerInput } from '../types/player'

// GET /players : 선수 목록 조회
export const getPlayers = () => api.get<Player[]>('/players').then((r) => r.data)

// GET /players/{id} : 선수 단건 조회
export const getPlayer = (id: string) => api.get<Player>(`/players/${id}`).then((r) => r.data)

// POST /players : 선수 등록
export const createPlayer = (body: CreatePlayerRequest) =>
  api.post<Player>('/players', body).then((r) => r.data)

// PUT /players/{id} : 선수 수정
export const updatePlayer = (id: string, body: PlayerInput) =>
  api.put<Player>(`/players/${id}`, body).then((r) => r.data)

// DELETE /players/{id} : 선수 삭제
export const deletePlayer = (id: string) => api.delete(`/players/${id}`)