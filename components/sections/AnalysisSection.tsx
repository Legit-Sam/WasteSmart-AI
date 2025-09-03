'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import WasteUploader from '@/components/waste/WasteUploader'
import LocationSelector from '@/components/waste/LocationSelector'
import AnalysisResults from '@/components/waste/AnalysisResults'
import { WasteAnalysisResult, LocationData } from '@/types/waste'
import { Button } from '@/components/ui/button'
import { Loader2, Camera } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

const AnalysisSection = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [location, setLocation] = useState<LocationData>({ state: '', lga: '' })
  const [analysisResult, setAnalysisResult] = useState<WasteAnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const { toast } = useToast()

  const isReadyToAnalyze = selectedFile && location.state && location.lga

  const handleAnalyze = async () => {
    if (!selectedFile || !location.state || !location.lga) {
      // toast({
      //   title: "Missing Information",
      //   description: "Please select an image and provide your location.",
      //   variant: "destructive",
      // })
      return
    }

    setIsAnalyzing(true)
    
    try {
      const formData = new FormData()
      formData.append('image', selectedFile)
      formData.append('state', location.state)
      formData.append('lga', location.lga)

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setAnalysisResult(data.data)
        toast.success("Your waste has been successfully analyzed!")
      } else {
        throw new Error(data.error || 'Analysis failed')
      }
    } catch (error) {
      console.error('Analysis error:', error)
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetAnalysis = () => {
    setSelectedFile(null)
    setAnalysisResult(null)
    setLocation({ state: '', lga: '' })
  }

  return (
    <section id="analyze" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-wastesmart-primary/10 rounded-full px-4 py-2 text-sm font-medium text-wastesmart-primary mb-4">
            <Camera className="w-4 h-4" />
            <span>AI Analysis</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Analyze Your Waste
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get instant AI-powered recommendations for your waste management needs across Nigeria
          </p>
        </div>

        {!analysisResult ? (
          <div className="space-y-8">
            {/* Location Selection */}
            <Card className="border-2 border-gray-100 hover:border-wastesmart-primary/20 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-wastesmart-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <span>Select Your Location</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LocationSelector location={location} onLocationChange={setLocation} />
              </CardContent>
            </Card>

            {/* Image Upload */}
            <Card className="border-2 border-gray-100 hover:border-wastesmart-primary/20 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-wastesmart-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <span>Upload Waste Image</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <WasteUploader selectedFile={selectedFile} onFileSelect={setSelectedFile} />
              </CardContent>
            </Card>

            {/* Analyze Button */}
            <Card className="border-2 hover:border-wastesmart-primary/20 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-wastesmart-primary rounded-full flex items-center justify-center">
                    <span className=" font-bold text-sm">3</span>
                  </div>
                  <span className='text-gray-900'>Analyze Your Waste</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={!isReadyToAnalyze || isAnalyzing}
                  size="lg"
                  className="w-full md:w-auto  hover:bg-wastesmart-secondary disabled:opacity-50 disabled:cursor-not-allowed px-12 py-6 text-lg font-semibold transition-all transform hover:scale-105"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 w-6 h-6 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Camera className="mr-2 w-6 h-6" />
                      {isReadyToAnalyze ? 'Analyze Waste' : 'Select Image and Location'}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <AnalysisResults result={analysisResult} onReset={resetAnalysis} />
        )}
      </div>
    </section>
  )
}


export default AnalysisSection