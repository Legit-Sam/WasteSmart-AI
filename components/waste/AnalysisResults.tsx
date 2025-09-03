'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { WasteAnalysisResult } from '@/types/waste'
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  RotateCcw, 
  MapPin, 
  DollarSign,
  Lightbulb,
  TrendingUp
} from 'lucide-react'
import { formatConfidence, getClassificationColor } from '@/lib/utils'

interface AnalysisResultsProps {
  result: WasteAnalysisResult
  onReset: () => void
}

const AnalysisResults = ({ result, onReset }: AnalysisResultsProps) => {
  const confidenceValue = formatConfidence(result.confidence)

  const getClassificationIcon = () => {
    switch (result.classification.toLowerCase()) {
      case 'recyclable':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'non-recyclable':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'hazardous':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-600" />
    }
  }

  const getConfidenceColor = () => {
    if (confidenceValue >= 80) return 'text-green-600'
    if (confidenceValue >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 bg-green-100 rounded-full px-4 py-2 text-sm font-medium text-green-800 mb-4">
          <CheckCircle className="w-4 h-4" />
          <span>Analysis Complete</span>
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Analysis Results</h3>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Waste Type */}
        <Card className="border-l-4 border-l-wastesmart-primary">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <div className="w-8 h-8 bg-wastesmart-primary/10 rounded-full flex items-center justify-center">
                <Lightbulb className="w-4 h-4 text-wastesmart-primary" />
              </div>
              <span>Waste Type</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-wastesmart-primary">{result.waste_type}</p>
          </CardContent>
        </Card>

        {/* Classification */}
        <Card className={`border-l-4 ${result.classification.toLowerCase() === 'recyclable' ? 'border-l-green-500' : result.classification.toLowerCase() === 'hazardous' ? 'border-l-orange-500' : 'border-l-red-500'}`}>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              {getClassificationIcon()}
              <span>Classification</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge 
              className={`text-lg font-bold px-4 py-2 ${getClassificationColor(result.classification)}`}
            >
              {result.classification}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Confidence Score */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-wastesmart-primary" />
            <span>Confidence Level</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <Progress 
                value={confidenceValue} 
                className="h-3 bg-gray-200"
              />
            </div>
            <span className={`text-2xl font-bold ${getConfidenceColor()}`}>
              {result.confidence}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {confidenceValue >= 80 
              ? 'High confidence - very reliable result' 
              : confidenceValue >= 60 
                ? 'Moderate confidence - mostly reliable' 
                : 'Lower confidence - consider manual verification'
            }
          </p>
        </CardContent>
      </Card>

      {/* Recommendation */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center space-x-2 text-blue-800">
            <MapPin className="w-5 h-5" />
            <span>Recommendation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{result.recommendation}</p>
        </CardContent>
      </Card>

      {/* Business Opportunity */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center space-x-2 text-green-800">
            <DollarSign className="w-5 h-5" />
            <span>Business Opportunity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{result.business_opportunity}</p>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="text-center pt-6">
        <Button
          onClick={onReset}
          size="lg"
          className="bg-wastesmart-primary hover:bg-wastesmart-secondary px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105"
        >
          <RotateCcw className="mr-2 w-5 h-5" />
          Analyze Another Item
        </Button>
      </div>
    </div>
  )
}

export default AnalysisResults