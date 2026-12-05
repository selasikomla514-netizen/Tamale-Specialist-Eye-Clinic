import React, {useState} from 'react';
import {Eye} from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FA] to-[#E2EAF2] text-[#092B4C] p-6 text-center ${className}`}
      >
        <Eye className="w-8 h-8 text-[#159A9C] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#092B4C]/80 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
