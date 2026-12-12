import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/' }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 text-on-surface shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
    >
      <svg
        className="w-9 h-9 shrink-0"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M11.5 28.5C6.2 27.6 3.5 23.2 4.2 18.2C4.8 13.7 8.8 10.6 13.4 11.4C15.2 6.8 19.3 4 24 4C28.7 4 32.8 6.8 34.6 11.4C39.2 10.6 43.2 13.7 43.8 18.2C44.5 23.2 41.8 27.6 36.5 28.5H11.5Z"
          fill="#2C4A3E"
          stroke="#1E2421"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M11.8 26.2C8 25.4 6 22.1 6.6 18.5C7.1 15.3 10.1 13.1 13.5 13.9C14.5 14.1 15.2 13.5 15.4 12.6C16.4 8.6 19.9 6.3 24 6.3C28.1 6.3 31.6 8.6 32.6 12.6C32.8 13.5 33.5 14.1 34.5 13.9C37.9 13.1 40.9 15.3 41.4 18.5C42 22.1 40 25.4 36.2 26.2"
          stroke="#F4F1EB"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M11.5 34.5V37.2C11.5 40.4 17.2 42.5 24 42.5C30.8 42.5 36.5 40.4 36.5 37.2V34.5H11.5Z"
          fill="#2C4A3E"
          stroke="#1E2421"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M13.6 37.2C14.4 39.2 18.6 40.4 24 40.4C29.4 40.4 33.6 39.2 34.4 37.2"
          stroke="#F4F1EB"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <rect x="13.2" y="16" width="4.2" height="2.4" rx="1" fill="#1E2421" />
        <path
          d="M10.5 21.5C10.5 19.6 12 18.2 13.8 18.2H18.2L20 15.3C20.5 14.5 21.3 14.1 22.2 14.1H25.8C26.7 14.1 27.5 14.5 28 15.3L29.8 18.2H34.2C36 18.2 37.5 19.6 37.5 21.5V33.2C37.5 35 36 36.5 34.2 36.5H13.8C12 36.5 10.5 35 10.5 33.2V21.5Z"
          fill="#2C4A3E"
          stroke="#1E2421"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M11.8 23.2V21.4C11.8 20.3 12.7 19.4 13.8 19.4H18.9L20.8 16.2C21.1 15.6 21.7 15.3 22.3 15.3H25.7C26.3 15.3 26.9 15.6 27.2 16.2L29.1 19.4H34.2C35.3 19.4 36.2 20.3 36.2 21.4V23.2H11.8Z"
          fill="#F4F1EB"
        />
        <rect x="31.4" y="20.4" width="3.4" height="1.9" rx="0.8" fill="#2C4A3E" />
        <circle cx="24" cy="28" r="8.2" fill="#1E2421" />
        <circle cx="24" cy="28" r="6.7" fill="#F4F1EB" />
        <circle cx="24" cy="28" r="5.1" fill="#1E2421" />
        <circle cx="24" cy="28" r="4.1" fill="#2C4A3E" stroke="#F4F1EB" strokeWidth="0.9" />
        <circle cx="24" cy="28" r="2.7" fill="#1E2421" />
        <circle cx="22.4" cy="26.4" r="1.2" fill="#FFFFFF" />
        <circle cx="25.8" cy="29.7" r="0.65" fill="#FFFFFF" />
      </svg>
      <span className="inline-flex items-baseline text-[21px] leading-none tracking-[-0.015em]">
        <span className="font-title font-bold text-primary">Snap</span>
        <span className="font-display italic font-semibold text-on-surface">Chef</span>
      </span>
    </Link>
  );
}
