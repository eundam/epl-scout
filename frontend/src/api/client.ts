import axios from 'axios'

// 공통 Axios 인스턴스: baseURL 을 한 곳에서 관리한다.
export const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL ?? 'http://localhost:8080'}/api/v1`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// 백엔드 GlobalExceptionHandler 가 보낸 ErrorResponse.message 를 꺼내 Error 로 변환한다.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error.response?.data?.message ?? '서버와 통신할 수 없습니다.'
    return Promise.reject(new Error(message))
  },
)