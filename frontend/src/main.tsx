import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { usePlayers } from './hooks/usePlayers'
import './index.css'

const queryClient = new QueryClient()

// 임시 확인용 컴포넌트
function Test() {
  const { data, isPending, isError, error } = usePlayers()
  if (isPending) return <p className="p-6 text-slate-300">불러오는 중…</p>
  if (isError) return <p className="p-6 text-red-400">에러: {error.message}</p>
  return (
    <ul className="p-6 text-white">
      {data.map((p) => <li key={p.id}>{p.name} / {p.team} / {p.position}</li>)}
    </ul>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-900"><Test /></div>
    </QueryClientProvider>
  </StrictMode>,
)