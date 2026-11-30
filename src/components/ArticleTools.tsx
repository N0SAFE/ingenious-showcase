import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";

export function readingMinutes(...texts: string[]) {
  const words = texts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div aria-hidden className="fixed left-0 top-20 z-40 h-0.5 w-full bg-transparent print:hidden">
      <div
        className="h-full bg-teal transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function BackToTop() {
  return (
    <div className="mt-12 text-right print:hidden">
      <a
        href="#contenu"
        className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-teal-soft"
      >
        <ArrowUp className="h-3 w-3" /> Haut de page
      </a>
    </div>
  );
}

export function TableOfContents({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav
      aria-label="Sommaire de l'article"
      className="mt-8 rounded-xl border border-border/50 bg-card/30 px-5 py-4"
    >
      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        Sommaire
      </p>
      <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex items-baseline gap-1.5 text-muted-foreground hover:text-teal-soft"
            >
              <span className="text-[10px] tabular-nums text-muted-foreground/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

type Neighbour = { id: string; name: string };

const cardClass =
  "group rounded-xl border border-border/50 bg-card/40 p-4 hover:bg-card/70 transition";

export function PrevNext({
  kind,
  prev,
  next,
}: {
  kind: "skills" | "projects";
  prev?: Neighbour;
  next?: Neighbour;
}) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label={
        kind === "skills"
          ? "Compétence précédente et suivante"
          : "Réalisation précédente et suivante"
      }
      className="mt-16 grid gap-3 border-t border-border/50 pt-8 sm:grid-cols-2"
    >
      {prev ? (
        kind === "skills" ? (
          <Link to="/skills/$skillId" params={{ skillId: prev.id }} className={cardClass}>
            <NeighbourLabel direction="prev" name={prev.name} />
          </Link>
        ) : (
          <Link to="/projects/$projectId" params={{ projectId: prev.id }} className={cardClass}>
            <NeighbourLabel direction="prev" name={prev.name} />
          </Link>
        )
      ) : (
        <span />
      )}

      {next ? (
        kind === "skills" ? (
          <Link
            to="/skills/$skillId"
            params={{ skillId: next.id }}
            className={`${cardClass} text-right`}
          >
            <NeighbourLabel direction="next" name={next.name} />
          </Link>
        ) : (
          <Link
            to="/projects/$projectId"
            params={{ projectId: next.id }}
            className={`${cardClass} text-right`}
          >
            <NeighbourLabel direction="next" name={next.name} />
          </Link>
        )
      ) : (
        <span />
      )}
    </nav>
  );
}

function NeighbourLabel({ direction, name }: { direction: "prev" | "next"; name: string }) {
  return (
    <>
      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {direction === "prev" ? (
          <>
            <ArrowLeft className="h-3 w-3" /> Précédent
          </>
        ) : (
          <>
            Suivant <ArrowRight className="h-3 w-3" />
          </>
        )}
      </span>
      <span className="mt-1 block font-display font-medium group-hover:text-teal-soft">{name}</span>
    </>
  );
}
