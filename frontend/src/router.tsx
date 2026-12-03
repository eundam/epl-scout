import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import PlayerDetailPage from './pages/PlayerDetailPage'
import PlayerFormPage from './pages/PlayerFormPage'
import PlayerListPage from './pages/PlayerListPage'
import SignupPage from './pages/SignupPage'

// URL 별로 보여줄 페이지를 정의한다.
// 로그인/회원가입은 누구나 접근할 수 있고, 나머지 페이지는 로그인해야 접근할 수 있다.
export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },     // /login
  { path: '/signup', element: <SignupPage /> },   // /signup
  {
    element: <ProtectedRoute />,                  // 로그인 안 했으면 /login 으로 이동
    children: [
      {
        path: '/',
        element: <Layout />,                      // 상단 헤더 안에 표시
        children: [
          { index: true, element: <PlayerListPage /> },                  // /
          { path: 'players/new', element: <PlayerFormPage /> },           // /players/new
          { path: 'players/:id', element: <PlayerDetailPage /> },         // /players/{id}
          { path: 'players/:id/edit', element: <PlayerFormPage /> },      // /players/{id}/edit
        ],
      },
    ],
  },
])