interface JungleJourneysLogoProps {
  className?: string;
}

export default function JungleJourneysLogo({ className = "w-10 h-10" }: JungleJourneysLogoProps) {
  return (
    <div className={`flex items-center justify-center ${className}`} data-testid="jungle-journeys-logo">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Simplified bird silhouette based on provided logo */}
        <path 
          d="M30 20 Q40 10, 55 15 Q70 20, 75 35 Q80 50, 70 60 Q60 65, 50 60 Q40 55, 35 45 Q30 35, 30 20 Z" 
          fill="currentColor"
        />
        <circle cx="65" cy="30" r="3" fill="white"/>
        <path 
          d="M30 70 Q40 65, 50 70 Q35 75, 30 70 Z" 
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
