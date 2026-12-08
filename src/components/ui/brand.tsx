
import Image from "next/image";
import Link from "next/link";

type BrandProps = {
  className?: string;
};

export function Brand({ className = "" }: BrandProps) {
  return (
    <Link
      href="/"
      aria-label="SahilDoesCode — Home"
      className={`group inline-flex shrink-0 items-center ${className}`}
    >
      <Image
        src="/brand/sahildoescode-logo.png"
        alt="SahilDoesCode"
        width={112}
        height={73}
        sizes="(max-width: 640px) 86px, 98px"
        className="h-14 w-auto shrink-0 object-contain transition-opacity duration-300 group-hover:opacity-90 sm:h-16"
      />
    </Link>
  );
}
