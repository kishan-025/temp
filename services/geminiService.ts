import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResult, PatientInfo } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        resolve('');
      }
    };
    reader.readAsDataURL(file);
  });

  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const getSkinCancerPrediction = async (imageFile: File, patientInfo: PatientInfo): Promise<PredictionResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);

  const patientContext = `The analysis is for a patient with the following details:
- Name: ${patientInfo.name}
- Age: ${patientInfo.age}
- Location of lesion: ${patientInfo.location}
- Relevant Family History: ${patientInfo.familyHistory || 'None provided'}`;


  const prompt = `You are a specialized AI model trained to analyze medical images of skin lesions, taking into account patient context. 
${patientContext}

Analyze the following image and determine the likelihood of malignancy. Provide your analysis in a structured JSON format. The JSON object must contain the following fields: 
- 'prediction': a string, must be one of 'Benign', 'Malignant', 'Indeterminate'.
- 'confidence': a number between 0.0 and 1.0, representing the model's confidence in its prediction.
- 'classification': a string indicating the name of the most likely condition (e.g., 'Melanoma', 'Nevus', 'Basal Cell Carcinoma').
- 'disclaimer': a string containing the warning: 'This is an AI-generated analysis and not a substitute for a professional medical diagnosis. Consult a qualified dermatologist for any health concerns.'
- 'recommendation': a string advising the user: 'It is highly recommended to consult a healthcare professional for an accurate diagnosis and treatment plan.'`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prediction: { type: Type.STRING, enum: ['Benign', 'Malignant', 'Indeterminate'] },
            confidence: { type: Type.NUMBER },
            classification: { type: Type.STRING },
            disclaimer: { type: Type.STRING },
            recommendation: { type: Type.STRING },
          },
          required: ['prediction', 'confidence', 'classification', 'disclaimer', 'recommendation'],
        },
      },
    });

    const jsonString = response.text;
    const result = JSON.parse(jsonString);
    
    // Validate confidence is between 0 and 1
    if (result.confidence < 0) result.confidence = 0;
    if (result.confidence > 1) result.confidence = 1;
    
    return result as PredictionResult;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get prediction from AI model. Please try again.");
  }
};