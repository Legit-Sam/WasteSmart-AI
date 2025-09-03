import { toast } from 'sonner' // or implement your own toast system

export { toast }
export const useToast = () => {
  return { toast }
}