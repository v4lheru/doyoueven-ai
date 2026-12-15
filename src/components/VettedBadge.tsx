const AHEAD_PROFILE_URL = 'https://www.jumpahead.ai/vetted/uros-pesic-24?via=badge';
const BADGE_SRC = 'https://app.jumpahead.ai/api/advisors/public/uros-pesic-24/badge-photo-dark.svg';

type VettedBadgeProps = {
  /** Classes for the link wrapper. */
  className?: string;
  /** Classes for the badge image (sizing). */
  imgClassName?: string;
};

/**
 * "Vetted AI Advisor on Ahead" verification badge.
 * Links to the public Ahead profile. Uses the dark variant, which has a
 * transparent background and reads well on the near-black theme.
 */
export default function VettedBadge({ className = '', imgClassName = '' }: VettedBadgeProps) {
  return (
    <a
      href={AHEAD_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Vetted AI Advisor on Ahead — view Uroš Pešić's Ahead profile"
      className={`inline-flex rounded-full transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`}
    >
      <img
        src={BADGE_SRC}
        width={386}
        height={124}
        alt="Vetted AI Advisor, Uros Pesic on Ahead"
        loading="lazy"
        decoding="async"
        className={`h-auto w-full max-w-[300px] ${imgClassName}`}
      />
    </a>
  );
}
