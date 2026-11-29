import { Link } from "@tanstack/react-router";
import { skills, type Skill } from "@/data/portfolio";

const rankById = new Map(
  [...skills].sort((a, b) => b.level - a.level).map((s, i) => [s.id, i + 1] as const),
);
const lowestIds = new Set(
  [...skills]
    .sort((a, b) => a.level - b.level)
    .slice(0, 3)
    .map((s) => s.id),
);

/**
 * Schéma synthétique comparant toutes les compétences.
 * Barres normalisées dans chaque domaine pour rendre les écarts visibles,
 * niveau absolu et rang global conservés en texte.
 */
export function SkillsChart() {
  const tech = skills.filter((s) => s.category === "technique");
  const human = skills.filter((s) => s.category === "humaine");

  return (
    <div>
      <p className="mb-6 text-xs text-muted-foreground">
        Échelle&nbsp;:{" "}
        <span className="text-foreground">{"Solide 85+ · Confirmé 80–84 · À consolider < 80"}</span>
      </p>
      <div className="grid gap-10 md:grid-cols-2">
        <SkillColumn title="Compétences techniques" items={tech} accent="bg-teal" />
        <SkillColumn title="Compétences humaines" items={human} accent="bg-teal-soft" />
      </div>
    </div>
  );
}

function SkillColumn({ title, items, accent }: { title: string; items: Skill[]; accent: string }) {
  const sorted = [...items].sort((a, b) => b.level - a.level);
  const min = Math.min(...items.map((s) => s.level));
  const max = Math.max(...items.map((s) => s.level));

  return (
    <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur p-6 shadow-card">
      <h3 className="font-display text-lg font-semibold mb-1 flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${accent}`} />
        {title}
      </h3>
      <p className="text-xs text-muted-foreground mb-6">
        Barres normalisées dans ce domaine, du plus élevé au plus faible.
      </p>
      <ul className="space-y-4">
        {sorted.map((s) => {
          const ratio = max === min ? 1 : (s.level - min) / (max - min);
          const width = 22 + ratio * 78;
          const rank = rankById.get(s.id) ?? 0;
          const lowest = lowestIds.has(s.id);

          return (
            <li key={s.id}>
              <Link to="/skills/$skillId" params={{ skillId: s.id }} className="block group">
                <div className="flex items-baseline justify-between gap-2 text-sm mb-1.5">
                  <span className="font-medium group-hover:text-teal-soft transition-colors">
                    <span className="text-muted-foreground/60 tabular-nums mr-2">
                      {String(rank).padStart(2, "0")}/10
                    </span>
                    {s.name}
                    {lowest && (
                      <span className="ml-2 inline-block rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-destructive align-middle">
                        À consolider
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                    Niveau {s.level} / 100
                  </span>
                </div>
                <div
                  className="h-2 rounded-full bg-secondary/40 overflow-hidden"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={s.level}
                  aria-label={`${s.name} : ${s.level} sur 100`}
                >
                  <div
                    className={`h-full ${accent} transition-all duration-700 group-hover:brightness-125`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
