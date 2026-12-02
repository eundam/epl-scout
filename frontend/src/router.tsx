import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import PlayerDetailPage from './pages/PlayerDetailPage'
import PlayerFormPage from './pages/PlayerFormPage'
import PlayerListPage from './pages/PlayerListPage'

// URL 별로 보여줄 페이지를 정의한다. 모든 페이지는 Layout(상단 헤더) 안에 표시된다.
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <PlayerListPage /> },                  // /
      { path: 'players/new', element: <PlayerFormPage /> },           // /players/new
      { path: 'players/:id', element: <PlayerDetailPage /> },         // /players/{id}
      { path: 'players/:id/edit', element: <PlayerFormPage /> },      // /players/{id}/edit
    ],
  },
])