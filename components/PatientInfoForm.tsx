import React, { useState, useEffect } from 'react';
import { PatientInfo } from '../types';

interface PatientInfoFormProps {
  onSubmit: (data: PatientInfo) => void;
  initialData: PatientInfo | null;
}

const PatientInfoForm: React.FC<PatientInfoFormProps> = ({ onSubmit, initialData }) => {
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    name: '',
    age: '',
    location: '',
    familyHistory: '',
  });
  
  const [errors, setErrors] = useState<{ name?: string; age?: string; location?: string }>({});

  useEffect(() => {
    if (initialData) {
      setPatientInfo(initialData);
    }
  }, [initialData]);

  const validate = (): boolean => {
    const newErrors: { name?: string; age?: string; location?: string } = {};

    if (!patientInfo.name.trim()) {
      newErrors.name = 'Name is required.';
    } else if (patientInfo.name.length > 50) {
      newErrors.name = 'Name cannot exceed 50 characters.';
    }

    if (!patientInfo.age.trim()) {
      newErrors.age = 'Age is required.';
    } else {
        const ageNum = Number(patientInfo.age);
        if (isNaN(ageNum) || ageNum <= 0) {
            newErrors.age = 'Please enter a valid, positive age.';
        }
    }


    if (!patientInfo.location.trim()) {
      newErrors.location = 'Location is required.';
    } else if (patientInfo.location.length > 100) {
      newErrors.location = 'Location cannot exceed 100 characters.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPatientInfo(prev => ({ ...prev, [name]: value }));
    // Clear error for the field being edited
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof typeof errors];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(patientInfo);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-brand-dark text-center mb-6">Patient Information</h2>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={patientInfo.name}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-brand-primary focus:border-brand-primary bg-brand-primary-light ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
            required
            maxLength={51}
          />
          {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">Age:</label>
          <input
            type="number"
            id="age"
            name="age"
            value={patientInfo.age}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-brand-primary focus:border-brand-primary bg-brand-primary-light ${errors.age ? 'border-red-500' : 'border-gray-300'}`}
            required
          />
          {errors.age && <p className="text-sm text-red-600 mt-1">{errors.age}</p>}
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location/Place:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={patientInfo.location}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-brand-primary focus:border-brand-primary bg-brand-primary-light ${errors.location ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g., Left shoulder"
            required
            maxLength={101}
          />
          {errors.location && <p className="text-sm text-red-600 mt-1">{errors.location}</p>}
        </div>
        <div>
          <label htmlFor="familyHistory" className="block text-sm font-medium text-gray-700 mb-1">Family History (of skin issues/cancer):</label>
          <textarea
            id="familyHistory"
            name="familyHistory"
            value={patientInfo.familyHistory}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-primary focus:border-brand-primary bg-brand-primary-light"
            placeholder="e.g., Mother had melanoma"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-brand-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-opacity-50 shadow-sm hover:shadow-md"
          >
            Proceed to Scan
          </button>
        </div>
      </form>
    </div>
  );
};

export default PatientInfoForm;