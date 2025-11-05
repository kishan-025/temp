import React, { useState } from 'react';
import { PredictionResult, Prediction, PatientInfo } from '../types';
import { 
    AlertIcon, CheckCircleIcon, InfoIcon, ShareIcon, ClockIcon, ShadeIcon, ClothingIcon, 
    SunscreenIcon, HatIcon, SunglassesIcon, WaterIcon, DownloadIcon
} from './icons';

interface ResultCardProps {
  result: PredictionResult;
  onReset: () => void;
  imagePreviewUrl: string;
  patientInfo: PatientInfo;
}

const precautions = [
  { icon: ClockIcon, title: 'Avoid Peak Sun Hours', text: 'Stay out of direct sunlight between 10 a.m. and 4 p.m., when UV rays are strongest.', color: 'text-yellow-500' },
  { icon: ShadeIcon, title: 'Seek Shade', text: 'Stay under shade whenever possible to reduce UV exposure.', color: 'text-green-500' },
  { icon: ClothingIcon, title: 'Wear Protective Clothing', text: 'Use long-sleeved shirts, long pants, and a wide-brimmed hat to protect skin.', color: 'text-blue-500' },
  { icon: SunscreenIcon, title: 'Use Sunscreen', text: 'Apply broad-spectrum SPF 30+ sunscreen daily. Reapply every 2 hours, and after sweating or swimming.', color: 'text-orange-500' },
  { icon: HatIcon, title: 'Wear a Hat', text: 'Use a wide-brimmed hat to protect your face, neck, and ears.', color: 'text-purple-500' },
  { icon: SunglassesIcon, title: 'Use Sunglasses', text: 'Protect your eyes with UV-blocking sunglasses.', color: 'text-pink-500' },
  { icon: WaterIcon, title: 'Stay Hydrated', text: 'Drink plenty of water to stay hydrated, especially when outdoors.', color: 'text-cyan-500' },
];

const ResultCard: React.FC<ResultCardProps> = ({ result, onReset, imagePreviewUrl, patientInfo }) => {
  const { prediction, confidence, classification, disclaimer, recommendation } = result;
  const [shareButtonText, setShareButtonText] = useState('Share Result');
  const [isDownloading, setIsDownloading] = useState(false);

  const getPredictionStyling = (pred: Prediction) => {
    switch (pred) {
      case 'Malignant':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-brand-danger',
          textColor: 'text-red-800',
          icon: <AlertIcon className="w-12 h-12 text-brand-danger" />,
        };
      case 'Benign':
        return {
          bgColor: 'bg-green-50',
          borderColor: 'border-brand-secondary',
          textColor: 'text-green-800',
          icon: <CheckCircleIcon className="w-12 h-12 text-brand-secondary" />,
        };
      default:
        return {
          bgColor: 'bg-yellow-50',
          borderColor: 'border-brand-warning',
          textColor: 'text-yellow-800',
          icon: <InfoIcon className="w-12 h-12 text-brand-warning" />,
        };
    }
  };

  const handleShare = async () => {
    const shareText = `AI Oncologist Analysis Result:\n\n- Prediction: ${prediction} (${(confidence * 100).toFixed(0)}% confidence)\n- Possible Classification: ${classification}\n\n${disclaimer}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My AI Skin Lesion Analysis Result',
          text: shareText,
        });
      } catch (error) {
        console.error('Sharing failed:', error);
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareText);
        setShareButtonText('Copied!');
        setTimeout(() => setShareButtonText('Share Result'), 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy result to clipboard. You can copy it manually.');
      }
    } else {
      alert('Sharing is not supported on this browser. You can copy the result manually.');
    }
  };
  
  const blobUrlToBase64 = (url: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        fetch(url)
            .then(response => response.blob())
            .then(blob => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            }).catch(reject);
    });
  };

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
        const { jsPDF } = (window as any).jspdf;
        const doc = new jsPDF();
        
        const imageDataUrl = await blobUrlToBase64(imagePreviewUrl);

        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('AI Oncologist Analysis Report', 105, 20, { align: 'center' });

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Patient Information', 20, 40);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Name: ${patientInfo.name}`, 20, 50);
        doc.text(`Age: ${patientInfo.age}`, 20, 58);
        doc.text(`Lesion Location: ${patientInfo.location}`, 20, 66);
        doc.text(`Family History: ${patientInfo.familyHistory || 'N/A'}`, 20, 74);

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Uploaded Image', 20, 90);
        
        const img = new Image();
        img.src = imageDataUrl;
        await new Promise(resolve => { img.onload = resolve; });
        const imgWidth = img.width;
        const imgHeight = img.height;
        const ratio = imgWidth / imgHeight;
        let pdfImgWidth = 80;
        let pdfImgHeight = pdfImgWidth / ratio;
        if (pdfImgHeight > 80) {
            pdfImgHeight = 80;
            pdfImgWidth = pdfImgHeight * ratio;
        }
        doc.addImage(imageDataUrl, 'JPEG', 20, 95, pdfImgWidth, pdfImgHeight);
        
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Analysis Results', 110, 90);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Prediction: ${prediction}`, 110, 100);
        doc.text(`Confidence: ${(confidence * 100).toFixed(0)}%`, 110, 108);
        doc.text(`Possible Classification: ${classification}`, 110, 116);

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Recommendation', 20, 190);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(doc.splitTextToSize(recommendation, 170), 20, 198);

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Disclaimer', 20, 220);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        doc.text(doc.splitTextToSize(disclaimer, 170), 20, 228);

        const pageCount = doc.internal.getNumberOfPages();
        for(let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.text(`Page ${i} of ${pageCount}`, 105, 285, { align: 'center' });
            doc.text(`Report generated on: ${new Date().toLocaleDateString()}`, 20, 285);
        }

        doc.save(`AI_Oncologist_Report_${patientInfo.name.replace(/\s/g, '_')}.pdf`);

    } catch (error) {
        console.error("Failed to generate PDF:", error);
        alert("Sorry, there was an error creating the PDF report.");
    } finally {
        setIsDownloading(false);
    }
  };


  const styling = getPredictionStyling(prediction);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      <div className="flex flex-col items-center">
        <h3 className="text-lg font-semibold text-gray-600 mb-2">Uploaded Image</h3>
        <img src={imagePreviewUrl} alt="Uploaded skin lesion" className="rounded-lg shadow-md max-h-80 w-auto border" />
        
        {confidence < 0.5 && (
            <div className="mt-6 p-4 w-full bg-amber-50 border-l-4 border-amber-400 rounded-r-lg">
                <h3 className="text-xl font-bold text-amber-900 mb-4">Sun Safety Precautions</h3>
                <div className="grid grid-cols-1 gap-4">
                    {precautions.slice(0, 4).map((p, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 bg-white p-1.5 rounded-full shadow-sm">
                          <p.icon className={`w-6 h-6 ${p.color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-amber-800">{p.title}</p>
                          <p className="text-sm text-amber-700">{p.text}</p>
                        </div>
                      </div>
                    ))}
                </div>
            </div>
        )}
      </div>
      
      <div className="flex flex-col">
        <h2 className="text-2xl font-bold text-brand-dark mb-4">Analysis Result</h2>

        <div className={`p-4 rounded-lg border-2 ${styling.borderColor} ${styling.bgColor} flex items-center space-x-4 mb-4`}>
          {styling.icon}
          <div>
            <p className={`text-xl font-bold ${styling.textColor}`}>{prediction}</p>
            <p className={`text-sm ${styling.textColor}`}>AI Analysis Result</p>
          </div>
        </div>

        <div className="space-y-4">
            <div className="bg-gray-100 p-3 rounded-lg">
                <p className="text-sm font-medium text-gray-500">Confidence Score</p>
                <div className="flex items-center space-x-3">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-brand-primary h-2.5 rounded-full" style={{ width: `${confidence * 100}%` }}></div>
                    </div>
                    <span className="font-bold text-brand-primary text-lg">{`${(confidence * 100).toFixed(0)}%`}</span>
                </div>
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
                <p className="text-sm font-medium text-gray-500">Possible Classification</p>
                <p className="text-lg font-semibold text-brand-dark">{classification}</p>
            </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-800">
            <h4 className="font-bold">Recommendation</h4>
            <p className="text-sm">{recommendation}</p>
        </div>

        <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800">
            <h4 className="font-bold">Important Disclaimer</h4>
            <p className="text-sm">{disclaimer}</p>
        </div>
        
        <div className="mt-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                    onClick={handleShare}
                    className="w-full bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-opacity-50 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                    <ShareIcon className="w-5 h-5" />
                    <span>{shareButtonText}</span>
                </button>
                <button
                    onClick={handleDownloadPdf}
                    disabled={isDownloading}
                    className="w-full bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 shadow-sm hover:shadow-md flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    <DownloadIcon className="w-5 h-5" />
                    <span>{isDownloading ? 'Downloading...' : 'Download Report'}</span>
                </button>
            </div>
            <button
                onClick={onReset}
                className="w-full bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-opacity-50 shadow-sm hover:shadow-md"
            >
                Analyze Another Image
            </button>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;