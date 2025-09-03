import { NextRequest, NextResponse } from 'next/server'
import { analyzeWasteImage } from '@/lib/gemini'
import { WasteAnalysisInput } from '@/types/waste'
import { validateImageFile } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get('image') as File
    const state = formData.get('state') as string
    const lga = formData.get('lga') as string

    // Validation
    if (!image || !state || !lga) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: image, state, or lga' },
        { status: 400 }
      )
    }

    const imageValidation = validateImageFile(image)
    if (!imageValidation.valid) {
      return NextResponse.json(
        { success: false, error: imageValidation.error },
        { status: 400 }
      )
    }

    // Analyze the waste image
    const analysisResult = await analyzeWasteImage(image, { state, lga })

    return NextResponse.json({
      success: true,
      data: analysisResult,
      message: 'Waste analysis completed successfully'
    })

  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to analyze waste image. Please try again.' },
      { status: 500 }
    )
  }
}
