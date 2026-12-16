import {
  Code2,
  Container,
  Layers,
  MessageSquare,
  Plug,
  Puzzle,
  Search,
  Server,
  Shuffle,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "typescript-javascript": Code2,
  "api-integration-development": Plug,
  "angular-development": Layers,
  "nest-development": Server,
  "dx-improvement": Wrench,
  "docker-compose": Container,
  "curiosity-learning": Search,
  "problem-solving": Puzzle,
  "adaptability-flexibility": Shuffle,
  "communication-listening": MessageSquare,
};

const sizes = {
  sm: { tile: "h-8 w-8 rounded-lg", icon: "h-4 w-4" },
  md: { tile: "h-10 w-10 rounded-xl", icon: "h-5 w-5" },
  lg: { tile: "h-14 w-14 rounded-2xl", icon: "h-7 w-7" },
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
  const Icon = icons[skillId] ?? Sparkles;
  const { tile, icon } = sizes[size];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center border shadow-sm",
        category === "technique"
          ? "border-teal/45 bg-linear-to-br from-teal/25 via-teal/10 to-transparent text-teal-soft"
          : "border-teal-soft/40 bg-linear-to-br from-teal-soft/20 via-teal/5 to-transparent text-teal-soft",
        tile,
        className,
      )}
    >
      <Icon aria-hidden="true" className={cn(icon, "stroke-[1.75]")} />
    </span>
  );
}
