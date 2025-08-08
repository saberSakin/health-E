import axios from 'axios';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDo7CTbB0ru69A5Rk101H2C06q-5XXJdfE';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export interface GeminiContent {
  parts: {
    text?: string;
    inlineData?: {
      mimeType: string;
      data: string;
    };
  }[];
}

export interface GeminiResponse {
  candidates: {
    content: {
      parts: {
        text: string;
      }[];
    };
  }[];
}

export const analyzeFood = async (text: string): Promise<{
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
}> => {
  try {
    const prompt = `
      Analyze the following food and provide nutritional information. 
      Return the response in JSON format with the following structure:
      {
        "calories": number,
        "protein": number (in grams),
        "carbs": number (in grams),
        "fat": number (in grams),
        "description": "brief description of the food with nutrition insights"
      }
      
      Food: ${text}
    `;

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{ text: prompt }]
        }]
      }
    );

    if (response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      const textResponse = response.data.candidates[0].content.parts[0].text;
      try {
        // Extract JSON from the response
        const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const jsonString = jsonMatch[0];
          const result = JSON.parse(jsonString);
          return result;
        }
      } catch (jsonError) {
        console.error('Error parsing JSON from Gemini response:', jsonError);
      }
    }

    throw new Error('Invalid response from Gemini API');
  } catch (error) {
    console.error('Error analyzing food with Gemini:', error);
    throw new Error('Failed to analyze food');
  }
};

export const analyzeImageFood = async (base64Image: string): Promise<{
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
}> => {
  try {
    const prompt = `
      Analyze this food image and provide nutritional information. 
      Return the response in JSON format with the following structure:
      {
        "calories": number,
        "protein": number (in grams),
        "carbs": number (in grams),
        "fat": number (in grams),
        "description": "brief description of the food with nutrition insights"
      }
    `;

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image.replace(/^data:image\/[a-z]+;base64,/, '')
              }
            }
          ]
        }]
      }
    );

    if (response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      const textResponse = response.data.candidates[0].content.parts[0].text;
      try {
        // Extract JSON from the response
        const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const jsonString = jsonMatch[0];
          const result = JSON.parse(jsonString);
          return result;
        }
      } catch (jsonError) {
        console.error('Error parsing JSON from Gemini response:', jsonError);
      }
    }

    throw new Error('Invalid response from Gemini API');
  } catch (error) {
    console.error('Error analyzing food image with Gemini:', error);
    throw new Error('Failed to analyze food image');
  }
};