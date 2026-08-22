export interface User {
  id: number
  name: string
  email: string
  phone: string
  city: string
  country: string
}

export interface AuthResponse {
  token: string
  user: User
}