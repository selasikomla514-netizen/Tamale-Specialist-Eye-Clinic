import React from 'react';

interface ClinicLogoProps {
  inverted?: boolean;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({inverted = false}) => {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="48"
        height="48"
        rx="10"
        fill={inverted ? '#FFFFFF' : '#092B4C'}
      />
      <path
        d="M8.5 24C13 16.8 18.2 13.5 24 13.5C29.8 13.5 35 16.8 39.5 24C35 31.2 29.8 34.5 24 34.5C18.2 34.5 13 31.2 8.5 24Z"
        stroke={inverted ? '#092B4C' : '#FFFFFF'}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="24"
        cy="24"
        r="6.25"
        stroke="#159A9C"
        strokeWidth="2.5"
      />
      <circle cx="24" cy="24" r="2.4" fill="#C9A45C" />
    </svg>
  );
};
