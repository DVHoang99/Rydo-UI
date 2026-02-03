import api from '@/lib/axios'

export const loginApi = (email: string, password: string) => {
  return api.post('/api/auth/login', { email, password })
}

export const refreshTokenApi = () => {
  return api.post('/api/auth/refresh')
}