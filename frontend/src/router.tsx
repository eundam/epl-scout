import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import PublicLayout from './components/PublicLayout'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import PlayerDetailPage from './pages/PlayerDetailPage'
import PlayerFormPage from './pages/PlayerFormPage'
import PlayerListPage from './pages/PlayerListPage'
import SignupPage from './pages/SignupPage'

// 로그인 전 화면(랜딩/로그인/회원가입)과 로그인 후 화면을 나눠서 정의한다.
export const router = createBrowserRouter([
  {
    element: <PublicLayout />, // 공통 헤더 + 글로우 배경
    children: [
      { path: '/welcome', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },
    ],
  },
  {
    element: <ProtectedRoute />, // 로그인 안 했으면 /welcome 으로 이동
    children: [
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
    ],
  },
])