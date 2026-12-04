import { create } from 'zustand'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

type Status = 'loading' | 'authenticated' | 'unauthenticated'

interface AuthState {
  session: Session | null
  user: User | null
  status: Status
  setSession: (s: Session | null) => void
  signUp: (email: string, password: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  githubSignIn: () => Promise<void>
  signOut: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  status: 'loading',
  setSession: (s) => set({ session: s, user: s?.user ?? null, status: s ? 'authenticated' : 'unauthenticated' }),
  signUp: async (email, password) => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) throw new Error(error.message)
  },
  signIn: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
  },
  // GitHub 로그인: GitHub 인증 화면으로 이동했다가 redirectTo 주소로 돌아온다.
  // 돌아오면 아래 onAuthStateChange 가 세션을 감지해 로그인 상태로 바꾼다.
  githubSignIn: async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: window.location.origin },
    })
    if (error) throw new Error(error.message)
  },
  signOut: async () => { await supabase.auth.signOut() },
}))

// 앱 시작 시 기존 세션을 복원하고, 로그인/로그아웃이 일어날 때마다 상태를 갱신한다.
supabase.auth.getSession().then(({ data }) => useAuthStore.getState().setSession(data.session))
supabase.auth.onAuthStateChange((_event, session) => useAuthStore.getState().setSession(session))