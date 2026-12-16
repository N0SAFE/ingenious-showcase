import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { SkillsChart } from "@/components/SkillsChart";
import { SkillIcon } from "@/components/SkillIcon";
import { skills, type SkillCategory } from "@/data/portfolio";

const lowestIds = new Set(
  [...skills]
    .sort((a, b) => a.level - b.level)
    .slice(0, 3)
    .map((s) => s.id),
);

const priorities = (["technique", "humaine"] as SkillCategory[]).flatMap((category) =>
  skills
    .filter((s) => s.category === category)
    .sort((a, b) => a.level - b.level)
    .slice(0, 2),
);

const domains: { category: SkillCategory; title: string }[] = [
  { category: "technique", title: "Compétences techniques" },
  { category: "humaine", title: "Compétences humaines" },
];

export const Route = createFileRoute("/skills/")({
  head: () => ({
    meta: [
      { title: "Compétences — Mathis Sebille" },
      {
        name: "description",
        content:
          "Cartographie comparée de mes compétences techniques et humaines en ingénierie du logiciel.",
      },
      { property: "og:title", content: "Compétences — Mathis Sebille" },
      {
        property: "og:description",
        content: "Cartographie comparée de mes compétences techniques et humaines.",
      },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  const techniqueCount = skills.filter((s) => s.category === "technique").length;
  const humaineCount = skills.length - techniqueCount;
  const [query, setQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState<"all" | SkillCategory>("all");
  const search = query.trim().toLowerCase();
  const filtered = skills.filter(
    (s) =>
      (activeDomain === "all" || s.category === activeDomain) &&
      (!search ||
        `${s.name} ${s.shortDescription} ${s.improvement}`.toLowerCase().includes(search)),
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-teal-soft mb-4">Compétences</p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
        Une carte pour situer chaque compétence par rapport aux autres.
      </h1>
      <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
        Mes {skills.length} compétences se répartissent en deux domaines — dont {techniqueCount}{" "}
        techniques et {humaineCount} humaines — et chaque barre indique mon niveau relatif dans son
        domaine. Cliquez sur une compétence pour lire son article détaillé : définition, preuves,
        autocritique et évolution.
      </p>

      <div className="mt-14">
        <SkillsChart />
      </div>

      {/* Points à corriger — ce que l'évaluation doit pouvoir lire */}
      <section className="mt-16">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">
          Compétences à corriger (priorités)
        </h2>
        <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
          Les niveaux les plus bas, avec la marge de progression. Deux compétences par domaine sont
          assumées ici, et détaillées dans chaque article.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {priorities.map((s) => (
            <Link
              key={s.id}
              to="/skills/$skillId"
              params={{ skillId: s.id }}
              className="group rounded-lg border border-dashed border-border/60 bg-card/30 p-5 hover:bg-card/60 transition"
            >
              <div className="flex items-start gap-4">
                <SkillIcon skillId={s.id} category={s.category} />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wide text-teal-soft">
                    {s.category === "technique" ? "Technique" : "Humaine"}
                  </p>
                  <p className="mt-1 font-display font-medium group-hover:text-teal-soft transition">
                    {s.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Niveau {s.level} / 100</p>
                  <div className="mt-3 text-sm text-muted-foreground">
                    <RichText text={s.improvement} />
                  </div>
                  <p className="mt-3 border-l-2 border-teal/40 pl-3 text-sm text-muted-foreground">
                    <InlineBold text={firstSentence(s.selfCritique.margin)} />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Liste détaillée */}
      <div className="mt-20">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-8">
          Toutes les compétences
        </h2>

        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Rechercher une compétence</span>
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une compétence…"
              className="w-full rounded-full border border-border/60 bg-card/40 py-2.5 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-teal/60 focus:outline-none focus:ring-2 focus:ring-teal/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Effacer la recherche"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>

          <div className="flex gap-2" role="group" aria-label="Filtrer par domaine">
            {[
              { value: "all", label: "Toutes" },
              { value: "technique", label: "Techniques" },
              { value: "humaine", label: "Humaines" },
            ].map((filter) => {
              const active = activeDomain === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveDomain(filter.value as "all" | SkillCategory)}
                  className={
                    active
                      ? "rounded-full border border-teal/50 bg-teal/15 px-3 py-1.5 text-xs font-medium text-teal-soft"
                      : "rounded-full border border-border/60 bg-card/30 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="mb-6 text-xs text-muted-foreground">
          {filtered.length} compétence{filtered.length > 1 ? "s" : ""} affichée
          {filtered.length > 1 ? "s" : ""}
          {activeDomain !== "all" || search ? " avec ces critères" : ""}.
        </p>

        <div className="space-y-10">
          {domains.map((domain) => {
            const items = filtered.filter((s) => s.category === domain.category);
            if (items.length === 0) return null;
            return (
              <section key={domain.category}>
                <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      domain.category === "technique" ? "bg-teal" : "bg-teal-soft"
                    }`}
                  />
                  {domain.title}
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {items.map((s) => {
                    const lowest = lowestIds.has(s.id);
                    return (
                      <Link
                        key={s.id}
                        to="/skills/$skillId"
                        params={{ skillId: s.id }}
                        className="group flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-card/40 backdrop-blur p-4 hover:bg-card/70 transition"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <SkillIcon skillId={s.id} category={s.category} size="sm" />
                          <div className="min-w-0">
                            <p className="font-display font-medium group-hover:text-teal-soft transition">
                              {s.name}
                              {lowest && (
                                <span className="ml-2 inline-block rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-destructive align-middle">
                                  À consolider
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Niveau {s.level} / 100
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-teal-soft transition" />
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-border/60 bg-card/30 p-8 text-center text-sm text-muted-foreground">
              Aucune compétence ne correspond à cette recherche.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function firstSentence(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  const match = clean.match(/^.*?[.!?](?:\s|$)/);
  return (match?.[0] ?? clean).trim();
}

function InlineBold({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function RichText({ text }: { text: string }) {
  return (
    <div>
      {text.split(/\n{2,}/).map((paragraph, i) => (
        <p key={i} className="mt-2 first:mt-0">
          <InlineBold text={paragraph} />
        </p>
      ))}
    </div>
  );
}
