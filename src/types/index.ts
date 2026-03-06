export interface Testimonial {
  name: string
  location: string
  quote: string
  isPlaceholder: boolean
}

export interface FAQItem {
  question: string
  answer: string
}

export interface Step {
  number: number
  title: string
  description: string
  icon: string
}

export interface Situation {
  title: string
  description: string
  icon: string
}

export interface FormData {
  name: string
  phone: string
  email: string
  address: string
  situation: string
  message: string
}
