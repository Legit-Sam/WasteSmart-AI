export const APP_CONFIG = {
  name: 'WasteSmart AI',
  description: 'Intelligent waste management assistant for Nigeria',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  version: '1.0.0',
  author: 'WasteSmart AI Team',
} as const

export const WASTE_CATEGORIES = [
  'plastic',
  'glass', 
  'paper',
  'metal',
  'food',
  'electronic',
  'textile',
  'hazardous'
] as const

export const CLASSIFICATIONS = [
  'Recyclable',
  'Non-Recyclable', 
  'Hazardous'
] as const

export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
