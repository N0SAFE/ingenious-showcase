import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SkillsChart } from "@/components/SkillsChart";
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
            </Link>
          ))}
        </div>
      </section>

      {/* Liste détaillée */}
      <div className="mt-20">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-8">
          Toutes les compétences
        </h2>
        <div className="space-y-10">
          {domains.map((domain) => (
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
                {skills
                  .filter((s) => s.category === domain.category)
                  .map((s) => {
                    const lowest = lowestIds.has(s.id);
                    return (
                      <Link
                        key={s.id}
                        to="/skills/$skillId"
                        params={{ skillId: s.id }}
                        className="group flex items-center justify-between rounded-lg border border-border/50 bg-card/40 backdrop-blur p-4 hover:bg-card/70 transition"
                      >
                        <div>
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
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-teal-soft transition" />
                      </Link>
                    );
                  })}
              </div>
            </section>
          ))}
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
