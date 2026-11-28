interface TripleWheatLogoProps {
  className?: string;
  interactiveHover?: boolean;
}

export function TripleWheatLogo({
  className = 'h-7 w-7 shrink-0',
  interactiveHover = true,
}: TripleWheatLogoProps) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      aria-hidden="true"
      className={`text-[#FBBF24] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [filter:drop-shadow(0_0_8px_rgba(251,191,36,0.35))] ${
        interactiveHover
          ? 'group-hover:-rotate-6 group-hover:scale-105 group-hover:[filter:drop-shadow(0_0_12px_rgba(253,230,138,0.55))]'
          : ''
      } ${className}`}
    >
      {/* Left angled wheat ear */}
      <g transform="rotate(-19 20 38)">
        <path
          d="M20 39 L20 14"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M20 27 C16.8 25.6 15.8 22.8 16.8 20.5 C18.8 21.8 19.8 24.4 20 27 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 27 C23.2 25.6 24.2 22.8 23.2 20.5 C21.2 21.8 20.2 24.4 20 27 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 21.5 C17 20.2 16.2 17.6 17.1 15.4 C19 16.6 19.8 19 20 21.5 Z" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 21.5 C23 20.2 23.8 17.6 22.9 15.4 C21 16.6 20.2 19 20 21.5 Z" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 16 C18.2 14.2 18.4 11.4 20 9.6 C21.6 11.4 21.8 14.2 20 16 Z" fill="#FDE68A" fillOpacity="0.35" stroke="#FDE68A" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 9.6 L20 6" stroke="#FDE68A" strokeWidth="1.15" strokeLinecap="round" />
      </g>

      {/* Right angled wheat ear */}
      <g transform="rotate(19 20 38)">
        <path
          d="M20 39 L20 14"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M20 27 C16.8 25.6 15.8 22.8 16.8 20.5 C18.8 21.8 19.8 24.4 20 27 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 27 C23.2 25.6 24.2 22.8 23.2 20.5 C21.2 21.8 20.2 24.4 20 27 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 21.5 C17 20.2 16.2 17.6 17.1 15.4 C19 16.6 19.8 19 20 21.5 Z" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 21.5 C23 20.2 23.8 17.6 22.9 15.4 C21 16.6 20.2 19 20 21.5 Z" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 16 C18.2 14.2 18.4 11.4 20 9.6 C21.6 11.4 21.8 14.2 20 16 Z" fill="#FDE68A" fillOpacity="0.35" stroke="#FDE68A" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20 9.6 L20 6" stroke="#FDE68A" strokeWidth="1.15" strokeLinecap="round" />
      </g>

      {/* Central vertical wheat ear (focal stalk with warm golden highlights) */}
      <g>
        <path
          d="M20 41 L20 10.5"
          stroke="#FDE68A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M20 25.5 C16.6 24.1 15.6 21.2 16.7 18.8 C18.7 20.2 19.8 22.8 20 25.5 Z" fill="#FBBF24" fillOpacity="0.32" stroke="#FDE68A" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M20 25.5 C23.4 24.1 24.4 21.2 23.3 18.8 C21.3 20.2 20.2 22.8 20 25.5 Z" fill="#FBBF24" fillOpacity="0.32" stroke="#FDE68A" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M20 19.5 C16.7 18.1 15.8 15.4 16.9 13 C18.8 14.3 19.8 16.8 20 19.5 Z" fill="#FDE68A" fillOpacity="0.36" stroke="#FDE68A" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M20 19.5 C23.3 18.1 24.2 15.4 23.1 13 C21.2 14.3 20.2 16.8 20 19.5 Z" fill="#FDE68A" fillOpacity="0.36" stroke="#FDE68A" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M20 13.5 C16.9 12.2 16.2 9.7 17.2 7.6 C19 8.8 19.8 11.1 20 13.5 Z" fill="#FDE68A" fillOpacity="0.42" stroke="#FDE68A" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M20 13.5 C23.1 12.2 23.8 9.7 22.8 7.6 C21 8.8 20.2 11.1 20 13.5 Z" fill="#FDE68A" fillOpacity="0.42" stroke="#FDE68A" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M20 8 C18.1 6.2 18.4 3.4 20 1.8 C21.6 3.4 21.9 6.2 20 8 Z" fill="#FEF3C7" fillOpacity="0.45" stroke="#FEF3C7" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M16 38.5 C18.4 39.6 21.6 39.6 24 38.5" stroke="#FDE68A" strokeWidth="1.25" strokeLinecap="round" />
      </g>
    </svg>
  );
}
