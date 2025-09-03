import { GoogleGenerativeAI } from '@google/generative-ai';
import { WasteAnalysisResult, LocationData } from '@/types/waste';

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function analyzeWasteImage(
  imageFile: File,
  location: LocationData
): Promise<WasteAnalysisResult> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Convert file to base64
    const imageBytes = await fileToGenerativePart(imageFile);

    const prompt = `You are WasteSmart AI, an intelligent waste management assistant built with Next.js and Gemini.
Your job is to analyze uploaded images of waste and provide clear, structured feedback.

Input:
- An uploaded waste image (jpg/png/webp).
- User's location: State: ${location.state}, LGA: ${location.lga} (Nigeria context).

Output (JSON structured):
{
  "waste_type": "Plastic Bottle",
  "classification": "Recyclable",
  "confidence": "92%",
  "recommendation": "Take this to the XYZ Recycling Center in Lokoja for processing.",
  "business_opportunity": "Plastic bottles can be sold to recycling vendors around Kogi state for N100-N150 per kg."
}

Rules:
1. Be specific about waste type - NEVER return "Unknown". Instead, describe what you see (e.g., "Mixed Household Waste" or "General Trash" if unclear).
2. Always assign one of these classifications: "Recyclable", "Non-Recyclable", or "Hazardous".
3. Set confidence between 70-100% based on image clarity.
4. For recommendations:
   - Be specific to the State & LGA
   - Include at least one actual local facility or authority name
   - For unclear items, suggest sorting at a local waste management facility
5. For business opportunities:
   - If recyclable: Always provide specific pricing (even estimated) and local buyer information
   - If non-recyclable: Suggest waste management business opportunities (e.g., "Consider starting a local waste collection service - estimated N50,000 monthly revenue potential")
   - If hazardous: Suggest safety equipment sales or disposal service opportunities
6. Keep responses concise but informative - NO placeholder text like "N/A" or "Unknown"

Respond ONLY with valid JSON, no additional text or explanation.`;

    const result = await model.generateContent([prompt, imageBytes]);
    const response = await result.response;
    const text = response.text();

    // Parse the JSON response
    const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();
    const analysisResult = JSON.parse(cleanedText);

    // Validate the response structure
    if (!analysisResult.waste_type || !analysisResult.classification || !analysisResult.confidence) {
      throw new Error('Invalid response structure from Gemini API');
    }

    return analysisResult;
  } catch (error) {
    console.error('Error analyzing waste image:', error);
    throw new Error('Failed to analyze waste image. Please try again.');
  }
}

async function fileToGenerativePart(file: File) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const base64Data = buffer.toString('base64');

  return {
    inlineData: { data: base64Data, mimeType: file.type },
  };
}
