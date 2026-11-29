interface JungleJourneysLogoProps {
  className?: string;
}

export default function JungleJourneysLogo({ className = "w-10 h-10" }: JungleJourneysLogoProps) {
  return (
    <img
      src="/images/logo.png"
      alt="Jungle Journeys Mobile Safaris logo"
      className={`${className} object-contain`}
      data-testid="jungle-journeys-logo"
    />
  );
}
