// 백엔드 PlayerResponse 와 동일한 구조
export interface Player {
  id: string
  createdAt: string
  userId: string
  name: string
  team: string
  position: string
  rating: number
  report: string
  imageUrl: string | null
}

// 등록/수정 폼에서 사용자가 입력하는 값
export type PlayerInput = Omit<Player, 'id' | 'createdAt' | 'userId'>

// 등록 요청은 작성자 ID가 추가로 필요하다
export interface CreatePlayerRequest extends PlayerInput {
  userId: string
}