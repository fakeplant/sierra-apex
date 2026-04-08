import { ApexIcon } from "../ui/ApexIcon";
import { Wordmark } from "../ui/Wordmark";

type BrandMarkProps = {
  compact?: boolean;
  className?: string;
  iconColor?: string;
  titleColor?: string;
  subtitleColor?: string;
};

export function BrandMark({
  compact = false,
  className = "",
  iconColor = "text-brand-300",
  titleColor = "text-brand-950",
  subtitleColor = "text-brand-500",
}: BrandMarkProps) {
  return (
    <div
      className={`flex items-center ${className}`}
      aria-label="Sierra Apex Wealth Advisors"
    >
      {compact ? (
        <ApexIcon size={48} className={iconColor} />
      ) : (
        <Wordmark
          className="h-auto w-[28rem] max-w-full md:w-[36rem]"
          titleColor={titleColor}
          subtitleColor={subtitleColor}
          iconColor={subtitleColor}
        />
      )}
    </div>
  );
}
