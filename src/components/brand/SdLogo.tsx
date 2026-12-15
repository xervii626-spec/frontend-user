import Image from "next/image";

type SdLogoProps = {
  size?: number;
  className?: string;
  showWordmark?: boolean;
  wordmarkSize?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
};

export function SdLogo({
  size = 44,
  className = "",
  showWordmark = false,
  wordmarkSize = "sm",
  tone = "light",
}: SdLogoProps) {
  const titleClass =
    wordmarkSize === "lg"
      ? "text-xl tracking-[0.14em] md:text-2xl"
      : wordmarkSize === "md"
        ? "text-[0.95rem] tracking-[0.14em] md:text-[1.05rem]"
        : "text-[0.78rem] tracking-[0.16em] md:text-[0.85rem]";

  const subClass =
    wordmarkSize === "lg"
      ? "text-[0.62rem] tracking-[0.3em]"
      : wordmarkSize === "md"
        ? "text-[0.58rem] tracking-[0.28em]"
        : "text-[0.55rem] tracking-[0.28em]";

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <Image
        src="/brand/sd-logo-gold.png"
        alt="Shwe Dunn"
        width={size}
        height={size}
        className="object-contain drop-shadow-[0_4px_14px_rgba(196,154,42,0.35)]"
        priority
      />
      {showWordmark ? (
        <div className="leading-[1.15]">
          <p
            className={`font-[family-name:var(--font-cinzel)] font-semibold ${
              tone === "dark" ? "text-[#e8c547]" : "text-[#2b1d08]"
            } ${titleClass}`}
          >
            SHWE DUNN
          </p>
          <p
            className={`font-[family-name:var(--font-cinzel)] text-[#a67c1a] ${subClass}`}
          >
            ONLINE CASINO
          </p>
        </div>
      ) : null}
    </div>
  );
}
