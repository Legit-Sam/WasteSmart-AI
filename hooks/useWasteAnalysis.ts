'use client'

import { useState } from 'react'
import { WasteAnalysisResult, LocationData } from '@/types/waste'
import { ApiResponse } from '@/types/api'
import { event } from '@/lib/analytics'

interface UseWasteAnalysisReturn {
  analyze: (file: File, location: LocationData) => Promise<WasteAnalysisResult>
  isLoading: boolean
  error: string | null
  reset: () => void
}

export const useWasteAnalysis = (): UseWasteAnalysisReturn => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const analyze = async (file: File, location: LocationData): Promise<WasteAnalysisResult> => {
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('image', file)
      formData.append('state', location.state)
      formData.append('lga', location.lga)

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      })

      const data: ApiResponse<WasteAnalysisResult> = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Analysis failed')
      }

      if (!data.data) {
        throw new Error('No analysis data returned')
      }

      // Track successful analysis
      event({
        action: 'waste_analyzed',
        category: 'engagement',
        label: `${location.state}_${location.lga}`,
      })

      return data.data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred'
      setError(errorMessage)
      
      // Track analysis error
      event({
        action: 'analysis_error',
        category: 'error',
        label: errorMessage,
      })
      
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    setError(null)
    setIsLoading(false)
  }

  return {
    analyze,
    isLoading,
    error,
    reset,
  }
}
