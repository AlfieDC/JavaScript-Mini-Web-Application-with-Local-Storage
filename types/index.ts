export interface FormData {
  id: string
  name: string
  email: string
  age: number
  phone: string
  address: string
  timestamp: string
}

export interface FormErrors {
  name?: string
  email?: string
  age?: string
  phone?: string
  address?: string
}
