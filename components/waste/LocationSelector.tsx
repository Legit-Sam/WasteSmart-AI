'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LocationData } from '@/types/waste'
import { NIGERIAN_STATES } from '@/data/nigeria-states'
import { MapPin } from 'lucide-react'

interface LocationSelectorProps {
  location: LocationData
  onLocationChange: (location: LocationData) => void
}

const LocationSelector = ({ location, onLocationChange }: LocationSelectorProps) => {
  const handleStateChange = (state: string) => {
    onLocationChange({ state, lga: '' })
  }

  const handleLGAChange = (lga: string) => {
    onLocationChange({ ...location, lga })
  }

  const selectedState = NIGERIAN_STATES.find(state => state.name === location.state)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="state" className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <MapPin className="w-4 h-4 text-wastesmart-primary" />
          <span>State</span>
        </Label>
        <Select value={location.state} onValueChange={handleStateChange}>
          <SelectTrigger className="w-full h-12 border-gray-200 focus:border-wastesmart-primary focus:ring-wastesmart-primary">
            <SelectValue placeholder="Select your state" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px]">
            {NIGERIAN_STATES.map((state) => (
              <SelectItem key={state.code} value={state.name} className="cursor-pointer">
                {state.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lga" className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <MapPin className="w-4 h-4 text-wastesmart-primary" />
          <span>Local Government Area (LGA)</span>
        </Label>
        {selectedState ? (
          <Select value={location.lga} onValueChange={handleLGAChange}>
            <SelectTrigger className="w-full h-12 border-gray-200 focus:border-wastesmart-primary focus:ring-wastesmart-primary">
              <SelectValue placeholder="Select your LGA" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {selectedState.lgas.map((lga) => (
                <SelectItem key={lga} value={lga} className="cursor-pointer">
                  {lga}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            placeholder="First select your state"
            disabled
            className="w-full h-12 border-gray-200 bg-gray-50"
          />
        )}
      </div>
    </div>
  )
}

export default LocationSelector
