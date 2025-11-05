import React from 'react';

const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4 p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-brand-primary"></div>
    <p className="text-brand-dark font-semibold text-lg">Analyzing Image...</p>
    <p className="text-gray-600 text-sm max-w-sm text-center">Our AI is processing the image to identify potential signs of skin cancer. This may take a moment.</p>
  </div>
);

export default Loader;