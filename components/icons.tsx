import React from 'react';

export const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

export const AlertIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

export const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const InfoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.898 20.562 16.25 21.75l-.648-1.188a2.25 2.25 0 0 1-1.423-1.423L13.25 18.5l1.188-.648a2.25 2.25 0 0 1 1.423-1.423L16.25 15.5l.648 1.188a2.25 2.25 0 0 1 1.423 1.423L19.5 18.5l-1.188.648a2.25 2.25 0 0 1-1.423 1.423Z" />
    </svg>
);

export const DocumentTextIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z" />
    </svg>
);

export const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
  </svg>
);

export const HealthForwardLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <circle cx="20" cy="20" r="16" fillOpacity="0.8"/>
        <path d="M20 12 v16 M12 20 h16" stroke="#FFFFFF" strokeWidth="2.5" />
        <text x="45" y="26" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="bold">HealthForward</text>
    </svg>
);

export const TechMedLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <path d="M5 20 h5 l4 9 l6 -18 l6 18 l4 -9 h5" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="45" y="26" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="bold">TechMed</text>
    </svg>
);

export const DigitalDermLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 150 40" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <line x1="29" y1="29" x2="38" y2="38" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="20" cy="20" r="4" />
        <text x="50" y="26" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="bold">DigitalDerm</text>
    </svg>
);

export const WellAIJournalLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <path d="M10 5 v30 h25 v-30 h-25 M10 10 h25 M10 15 h25 M10 20 h25 M10 25 h25 M10 30 h25" stroke="currentColor" strokeWidth="2" fill="none"/>
        <text x="45" y="26" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="bold">WellAI Journal</text>
    </svg>
);

export const FutureHealthLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 150 40" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <path d="M20 35 C 10 25, 30 25, 20 15 L 20 5 L 15 15 M 20 5 L 25 15" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="45" y="26" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="bold">FutureHealth</text>
    </svg>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const ShadeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22.5V15m0-10.5V2.25m0 0a9 9 0 00-9 9h18a9 9 0 00-9-9z" />
  </svg>
);

export const ClothingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.5l3-3m0 0l3 3m-3-3v8.25m15-8.25l-3-3m0 0l-3 3m3-3v8.25m-9-8.25h6.75a2.25 2.25 0 012.25 2.25v6.75a2.25 2.25 0 01-2.25 2.25H9a2.25 2.25 0 01-2.25-2.25v-6.75A2.25 2.25 0 019 10.5h.75" />
  </svg>
);

export const SunscreenIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h7.5v12.75h-7.5V6.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75V2.25m0 1.5V6.75m-3.75 0A2.25 2.25 0 016 4.5h12a2.25 2.25 0 01-2.25 2.25" />
  </svg>
);

export const HatIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l2.45-5.513a2.25 2.25 0 012.102-1.488h10.396a2.25 2.25 0 012.102 1.488l2.45 5.513M4.5 15.75h15" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 12.75c0-1.24.985-2.25 2.206-2.25h3.088c1.22 0 2.206 1.01 2.206 2.25" />
    </svg>
);

export const SunglassesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h4a2 2 0 002-2V8a2 2 0 00-2-2H4a2 2 0 00-2 2v1a2 2 0 002 2zM16 11h4a2 2 0 002-2V8a2 2 0 00-2-2h-4a2 2 0 00-2 2v1a2 2 0 002 2z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 11L12 9l4 2" />
  </svg>
);

export const WaterIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l3.75 15h7.5l3.75-15H4.5zM8.25 9.75h7.5" />
  </svg>
);

export const CameraIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.776 48.776 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
    </svg>
);

export const MagnifyingGlassIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);

export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" />
    </svg>
);

export const MicroscopeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 17l-2.5-2.5M14.5 14.5L12 12m0 0l-2.5 2.5M12 12V3.75m0 8.25L9.5 17m2.5-5L14.5 9.5M3 21h18M6.75 21v-4.5a1.5 1.5 0 011.5-1.5h7.5a1.5 1.5 0 011.5 1.5v4.5" />
    </svg>
);

export const BookOpenIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);