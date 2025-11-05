export type Prediction = 'Benign' | 'Malignant' | 'Indeterminate';

export interface PredictionResult {
  prediction: Prediction;
  confidence: number;
  classification: string;
  disclaimer: string;
  recommendation: string;
}

export interface PatientInfo {
  name: string;
  age: string;
  location: string;
  familyHistory: string;
}
