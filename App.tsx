import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import PatientInfoForm from './components/PatientInfoForm';
import { getSkinCancerPrediction } from './services/geminiService';
import { PredictionResult, PatientInfo } from './types';
import { AlertIcon, InfoIcon } from './components/icons';

const ribbonLogoBase64 = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB4PSIzMCIgeT0iMTAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI4MCIgcng9IjUiIHJ5PSI1IiBmaWxsPSIjM0I4MkY2Ii8+PHJlY3QgeD0iMTAiIHk9IjMwIiB3aWR0aD0iODAiIGhlaWdodD0iNDAiIHJ4PSI1IiByeT0iNSIgZmlsbD0iIzNCODJGNiIvPjwvc3ZnPg==";

const App: React.FC = () => {
  const [step, setStep] = useState<'patientInfo' | 'scan'>('patientInfo');
  const [patientInfo, setPatientInfo] = useState<PatientInfo | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [warning, setWarning] = useState<string>('');

  const handlePatientInfoSubmit = useCallback((data: PatientInfo) => {
    setError("");
    setWarning("");
    setPatientInfo(data);
    setStep('scan');
  }, []);

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setPredictionResult(null);
    setError('');
  }, []);

  const handleAnalyze = async () => {
    if (!imageFile || !patientInfo) {
      setError('An unexpected error occurred. Please start over.');
      return;
    }

    setIsLoading(true);
    setError('');
    setWarning('');
    setPredictionResult(null);

    try {
      const result = await getSkinCancerPrediction(imageFile, patientInfo);
      setPredictionResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = useCallback(() => {
    setImageFile(null);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImagePreviewUrl(null);
    setPredictionResult(null);
    setError('');
    setWarning('');
    setIsLoading(false);
    setPatientInfo(null);
    setStep('patientInfo');
  }, [imagePreviewUrl]);
  
  const handleBackToInfo = useCallback(() => {
    setImageFile(null);
    if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
    }
    setImagePreviewUrl(null);
    setPredictionResult(null);
    setError('');
    setWarning('');
    setIsLoading(false);
    setStep('patientInfo');
  }, [imagePreviewUrl]);

  const resetImage = useCallback(() => {
    setImageFile(null);
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImagePreviewUrl(null);
    setError('');
    setWarning('');
  }, [imagePreviewUrl]);

  const renderScanContent = () => {
    if (predictionResult && imagePreviewUrl && patientInfo) {
      return <ResultCard result={predictionResult} onReset={handleReset} imagePreviewUrl={imagePreviewUrl} patientInfo={patientInfo} />;
    }

    if (isLoading) {
      return (
        <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-md">
            <Loader />
        </div>
      );
    }
    
    if (imagePreviewUrl) {
      return (
        <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-md text-center">
            <img src={imagePreviewUrl} alt="Skin lesion preview" className="max-h-64 w-auto mx-auto rounded-lg mb-6 shadow-sm border"/>
            <h3 className="text-xl font-semibold text-brand-dark mb-4">Image Ready for Analysis</h3>
            <p className="text-gray-600 mb-6">Click "Analyze Image" to proceed with the AI analysis.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                    onClick={handleAnalyze}
                    className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-opacity-50 shadow-sm hover:shadow-md"
                >
                    Analyze Image
                </button>
                <button
                    onClick={resetImage}
                    className="bg-gray-200 text-gray-700 font-bold py-3 px-8 rounded-lg hover:bg-gray-300 transition-colors"
                >
                    Change Image
                </button>
            </div>
             <button onClick={handleBackToInfo} className="mt-4 text-sm text-gray-600 hover:text-brand-primary">
              &larr; Back to Patient Information
            </button>
        </div>
      );
    }

    return (
        <>
            <ImageUploader onImageSelect={handleImageSelect} setErrorMessage={setError} setWarningMessage={setWarning} />
            <div className="text-center mt-4">
                <button onClick={handleBackToInfo} className="text-sm text-gray-600 hover:text-brand-primary">
                    &larr; Back to Patient Information
                </button>
            </div>
        </>
    );
  };

  return (
    <div className="bg-brand-light font-sans text-brand-dark min-h-screen flex flex-col">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="flex items-center space-x-2">
                    <img src={ribbonLogoBase64} alt="AI Oncologist Logo" className="w-8 h-8" />
                    <span className="text-2xl font-bold text-brand-dark">AI Oncologist</span>
                </div>
            </div>
        </div>
      </header>

      <main className="py-12 md:py-20 flex-grow flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <section>
                {error && (
                    <div className="max-w-2xl mx-auto bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md flex items-center" role="alert">
                        <AlertIcon className="w-6 h-6 mr-3" />
                        <p>{error}</p>
                    </div>
                )}
                {warning && !error && (
                    <div className="max-w-2xl mx-auto bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-6 rounded-md flex items-center" role="alert">
                        <InfoIcon className="w-6 h-6 mr-3" />
                        <p>{warning}</p>
                    </div>
                )}
                {step === 'patientInfo' ? (
                  <PatientInfoForm onSubmit={handlePatientInfoSubmit} initialData={patientInfo} />
                ) : (
                  renderScanContent()
                )}
            </section>
        </div>
      </main>
      
      <section className="bg-brand-primary-light py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <InfoIcon className="w-12 h-12 text-brand-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-brand-dark">For Informational Purposes Only</h2>
            <p className="mt-2 text-gray-700">
                This AI tool provides a preliminary analysis and is not a substitute for a professional medical diagnosis. Skin cancer can only be accurately diagnosed by a qualified dermatologist through a physical examination and, if necessary, a biopsy. Please consult a healthcare professional for any health concerns.
            </p>
        </div>
      </section>

      <footer className="bg-white">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} AI Oncologist. All rights reserved.</p>
            <p>Your privacy is important to us. Images are processed securely and are not stored.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;