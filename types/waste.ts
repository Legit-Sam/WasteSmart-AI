export interface WasteAnalysisInput {
    image: File;
    state: string;
    lga: string;
  }
  
  export interface WasteAnalysisResult {
    waste_type: string;
    classification: 'Recyclable' | 'Non-Recyclable' | 'Hazardous';
    confidence: string;
    recommendation: string;
    business_opportunity: string;
  }
  
  export interface LocationData {
    state: string;
    lga: string;
  }
  
  export type WasteCategory = 
    | 'plastic' 
    | 'glass' 
    | 'paper' 
    | 'metal' 
    | 'food' 
    | 'electronic' 
    | 'textile' 
    | 'hazardous';
  
  export interface NigerianState {
    name: string;
    code: string;
    lgas: string[];
  }