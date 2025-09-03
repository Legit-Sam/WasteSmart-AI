'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, Image, X, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { validateImageFile } from '@/lib/utils'

interface WasteUploaderProps {
  selectedFile: File | null
  onFileSelect: (file: File | null) => void
}

const WasteUploader = ({ selectedFile, onFileSelect }: WasteUploaderProps) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const validation = validateImageFile(file)
      if (validation.valid) {
        onFileSelect(file)
      } else {
        // Handle validation error - you might want to show a toast here
        console.error('File validation failed:', validation.error)
      }
    }
  }, [onFileSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024 // 10MB
  })

  const removeFile = () => {
    onFileSelect(null)
  }

  if (selectedFile) {
    return (
      <Card className="relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-wastesmart-primary/10 rounded-lg flex items-center justify-center">
                <Image className="w-5 h-5 text-wastesmart-primary" />
              </div>
              <div>
                <p className="font-medium text-gray-800">{selectedFile.name}</p>
                <p className="text-sm text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={removeFile}
              className="text-gray-500 hover:text-red-500"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Selected waste"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-4 text-center">
            <Button
              variant="outline"
              onClick={() => onFileSelect(null)}
              className="text-wastesmart-primary border-wastesmart-primary hover:bg-wastesmart-primary/10"
            >
              Change Image
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      {...getRootProps()}
      className={cn(
        "border-2 border-dashed cursor-pointer transition-all duration-200 hover:border-wastesmart-primary/60",
        isDragActive 
          ? "border-wastesmart-primary bg-wastesmart-primary/5 scale-[1.02]" 
          : "border-gray-300"
      )}
    >
      <input {...getInputProps()} />
      <CardContent className="p-12 text-center">
        <div className="mb-4">
          <Upload className={cn(
            "w-16 h-16 mx-auto transition-colors",
            isDragActive ? "text-wastesmart-primary" : "text-gray-400"
          )} />
        </div>
        
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          {isDragActive ? "Drop your image here" : "Upload Waste Image"}
        </h3>
        
        <p className="text-gray-500 mb-4">
          {isDragActive 
            ? "Release to upload your image" 
            : "Drag and drop your image here or click to browse"
          }
        </p>
        
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
            JPG
          </span>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
            PNG
          </span>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
            WEBP
          </span>
        </div>
        
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
          <AlertCircle className="w-4 h-4" />
          <span>Maximum file size: 10MB</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default WasteUploader