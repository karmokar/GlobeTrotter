export interface User {
  id: number
  name: string
  email: string
  phone: string
  city: string
  country: string
}

export interface AuthResponse {
  success: boolean
  data: {
    token: string
    user: User
  }
}