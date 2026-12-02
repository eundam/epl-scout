import { create } from 'zustand'

interface FilterState {
  keyword: string
  position: string // 'ALL' 또는 FW / MF / DF / GK
  setKeyword: (v: string) => void
  setPosition: (v: string) => void
  reset: () => void
}

// 검색어와 포지션 필터를 전역 상태로 관리한다.
export const useFilterStore = create<FilterState>((set) => ({
  keyword: '',
  position: 'ALL',
  setKeyword: (keyword) => set({ keyword }),
  setPosition: (position) => set({ position }),
  reset: () => set({ keyword: '', position: 'ALL' }),
}))