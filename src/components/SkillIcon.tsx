import { MessageSquare, Puzzle, Search, Shuffle, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const humanIcons: Record<string, LucideIcon> = {
  "curiosity-learning": Search,
  "problem-solving": Puzzle,
  "adaptability-flexibility": Shuffle,
  "communication-listening": MessageSquare,
};

const brandLogos: Record<string, readonly string[]> = {
  "typescript-javascript": ["typescript", "javascript"],
  "api-integration-development": ["postman"],
  "angular-development": ["angular"],
  "nest-development": ["nestjs"],
  "dx-improvement": ["turborepo", "eslint"],
  "docker-compose": ["docker"],
};

const sizes = {
  sm: {
    tile: "h-8 w-8 rounded-lg",
    icon: "h-4 w-4",
    logo: "h-[56%] w-[56%]",
    pairLogo: "h-[42%] w-[42%]",
    gap: "gap-0.5",
  },
  md: {
    tile: "h-10 w-10 rounded-xl",
    icon: "h-5 w-5",
    logo: "h-[56%] w-[56%]",
    pairLogo: "h-[42%] w-[42%]",
    gap: "gap-1",
  },
  lg: {
    tile: "h-14 w-14 rounded-2xl",
    icon: "h-7 w-7",
    logo: "h-[56%] w-[56%]",
    pairLogo: "h-[42%] w-[42%]",
    gap: "gap-1",
  },
} as const;

export function SkillIcon({
  skillId,
  category,
  size = "md",
  className,
}: {
  skillId: string;
  category: "technique" | "humaine";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { tile, icon, logo, pairLogo, gap } = sizes[size];
  const logos = category === "technique" ? brandLogos[skillId] : undefined;

  if (logos) {
    const isPair = logos.length > 1;

    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0 items-center justify-center border border-white/10 bg-white/[0.06] shadow-sm backdrop-blur-sm",
          isPair && gap,
          tile,
          className,
        )}
      >
        {logos.map((name) => (
          <img
            key={name}
            src={`/skill-icons/${name}.svg`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className={cn("shrink-0 object-contain", isPair ? pairLogo : logo)}
          />
        ))}
      </span>
    );
  }

  const Icon = humanIcons[skillId] ?? Sparkles;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center border shadow-sm",
        category === "technique"
          ? "border-white/10 bg-white/[0.06] text-white/80 backdrop-blur-sm"
          : "border-teal-soft/40 bg-linear-to-br from-teal-soft/20 via-teal/5 to-transparent text-teal-soft",
        tile,
        className,
      )}
    >
      <Icon aria-hidden="true" className={cn(icon, "stroke-[1.75]")} />
    </span>
  );
}
