import apiClient from './client'

export interface User {
  id: number
  username: string
  email: string
}

export interface AuthResponse {
  token: string
  user: User
}

export const AuthService = {

  async login(identifier: string, password: string): Promise<AuthResponse> {
    const res = await apiClient.post<AuthResponse>('/login', {
      identifier,
      password,
    })

    return res.data
  },

  async register(data: {
    username: string
    email: string
    password: string
    password_confirmation: string
  }): Promise<AuthResponse> {
    const res = await apiClient.post<AuthResponse>('/register', data)

    return res.data
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout')
  },
}
