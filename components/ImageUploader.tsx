import React, { useState, useCallback } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  setErrorMessage: (message: string) => void;
  setWarningMessage: (message: string) => void;
}

const MIN_RESOLUTION = 512;

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, setErrorMessage, setWarningMessage }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (files: FileList | null) => {
    setErrorMessage('');
    setWarningMessage('');

    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                if (img.width < MIN_RESOLUTION || img.height < MIN_RESOLUTION) {
                    setWarningMessage(`Image resolution is ${img.width}x${img.height}. For best results, use an image with at least ${MIN_RESOLUTION}x${MIN_RESOLUTION} pixels.`);
                }
                onImageSelect(file);
            };
            if (e.target?.result) {
                img.src = e.target.result as string;
            } else {
                setErrorMessage('Could not read image file.');
            }
        };
        reader.onerror = () => {
            setErrorMessage('Failed to read file.');
        };
        reader.readAsDataURL(file);

      } else {
        setErrorMessage('Invalid file type. Please upload an image (JPEG, PNG, etc.).');
      }
    }
  };

  const onDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  }, [handleFileChange]);


  return (
    <div 
        className={`w-full max-w-2xl mx-auto p-8 border-2 border-dashed rounded-xl transition-all duration-300 ${isDragging ? 'border-brand-primary bg-brand-primary-light' : 'border-gray-300 bg-white'}`}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
    >
        <div className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="bg-brand-primary-light p-4 rounded-full">
                <UploadIcon className="w-12 h-12 text-brand-primary" />
            </div>
            <p className="text-brand-dark font-semibold text-lg">Drag & Drop Your Image Here</p>
            <p className="text-gray-500">or</p>
            <label htmlFor="file-upload" className="cursor-pointer bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors shadow-sm hover:shadow-md">
                Upload a Photo
            </label>
            <input 
                id="file-upload" 
                type="file" 
                className="hidden"
                accept="image/*"
                onChange={(e) => handleFileChange(e.target.files)}
            />
            <p className="text-xs text-gray-500 mt-4">Supports: JPG, PNG, WEBP. Max 10MB.</p>
        </div>
    </div>
  );
};

export default ImageUploader;