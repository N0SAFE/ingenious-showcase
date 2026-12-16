import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { skills, projects, type Project } from "@/data/portfolio";
import { SkillIcon } from "@/components/SkillIcon";
import {
  PrevNext,
  TableOfContents,
  readingMinutes,
  ReadingProgress,
  BackToTop,
} from "@/components/ArticleTools";

export const Route = createFileRoute("/skills/$skillId")({
  loader: ({ params }) => {
    const skill = skills.find((s) => s.id === params.skillId);
    if (!skill) throw notFound();
    return { skill };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.skill.name ?? "Compétence";
    const description = loaderData
      ? `${loaderData.skill.name} — ${loaderData.skill.shortDescription}`
      : "";
    return {
      meta: [
        { title: `${name} — Mathis Sebille` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} — Mathis Sebille` },
        { property: "og:description", content: description },
      ],
    };
  },
  component: SkillDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Compétence introuvable</h1>
      <Link to="/skills" className="mt-6 inline-block text-teal-soft hover:underline">
        Retour aux compétences
      </Link>
    </div>
  ),
});

function SkillDetail() {
  const { skill } = Route.useLoaderData();
  const rank =
    [...skills].sort((a, b) => b.level - a.level).findIndex((s) => s.id === skill.id) + 1;
  const related = skill.relatedProjectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => p !== undefined);
  const mainProjects = related.slice(0, 3);
  const otherProjects = related.slice(3);
  const index = skills.findIndex((s) => s.id === skill.id);
  const prev = skills[index - 1];
  const next = skills[index + 1];
  const minutes = readingMinutes(
    skill.definition,
    ...skill.anecdotes.flatMap((a) => [a.body, a.result, a.valueAdded]),
    ...Object.values(skill.selfCritique),
    skill.evolution.targetLevel,
  );

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <ReadingProgress />
      <Link
        to="/skills"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Toutes les compétences
      </Link>

      <div className="flex items-start gap-4">
        <SkillIcon skillId={skill.id} category={skill.category} size="lg" className="mt-0.5" />
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.2em] text-teal-soft mb-2">
            {skill.category === "technique" ? "Compétence technique" : "Compétence humaine"}
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Niveau {skill.level} / 100 · Rang {String(rank).padStart(2, "0")}/10 · {minutes} min de
            lecture
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
            {skill.name}
          </h1>
        </div>
      </div>
      <p className="mt-5 text-lg text-muted-foreground">{skill.shortDescription}</p>

      <div className="mt-6 rounded-xl border border-dashed border-teal/40 bg-teal/5 px-5 py-4">
        <p className="font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-teal-soft">
          Priorité de progression
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{skill.improvement}</p>
      </div>

      {/* Sous-menu vers toutes les compétences */}
      <nav
        className="mt-8 -mx-1 overflow-x-auto scrollbar-none"
        aria-label="Toutes les compétences"
      >
        <div className="flex gap-2 px-1">
          {skills.map((s) => {
            const current = s.id === skill.id;
            return (
              <Link
                key={s.id}
                to="/skills/$skillId"
                params={{ skillId: s.id }}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "shrink-0 text-xs rounded-full border border-teal/60 bg-teal/20 px-3 py-1.5 text-foreground"
                    : "shrink-0 text-xs rounded-full border border-border/50 bg-card/40 px-3 py-1.5 hover:bg-card/70 transition text-muted-foreground hover:text-foreground"
                }
              >
                {s.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <TableOfContents
        items={[
          { id: "definition", label: "Définition" },
          { id: "preuves", label: "Éléments de preuve" },
          { id: "autocritique", label: "Autocritique" },
          { id: "evolution", label: "Évolution" },
          ...(mainProjects.length + otherProjects.length > 0
            ? [{ id: "realisations", label: "Réalisations liées" }]
            : []),
        ]}
      />

      <Section id="definition" title="Ma définition">
        <RichText text={skill.definition} />
      </Section>

      <Section id="preuves" title="Mes éléments de preuve">
        <div className="space-y-8">
          {skill.anecdotes.map((a, i) => {
            const linked = a.projectId ? projects.find((p) => p.id === a.projectId) : null;
            return (
              <div key={i} className="border-l-2 border-teal/40 pl-5">
                <h3 className="font-display font-semibold text-lg text-foreground">{a.title}</h3>
                <RichText text={a.body} className="mt-2" />
                <RichText text={a.result} label="Résultat" className="mt-3" />
                <RichText text={a.valueAdded} label="Ma valeur ajoutée" className="mt-2" />
                {linked && (
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: linked.id }}
                    className="mt-3 inline-flex items-center gap-1 text-sm text-teal-soft hover:underline"
                  >
                    Voir la réalisation : {linked.name} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="autocritique" title="Mon autocritique">
        <dl className="space-y-5">
          <CritiqueItem label="Maîtrise" text={skill.selfCritique.mastery} />
          <CritiqueItem label="Marge de progression" text={skill.selfCritique.margin} />
          <CritiqueItem label="Contextualisation" text={skill.selfCritique.contextualization} />
          <CritiqueItem label="Priorité dans mon profil" text={skill.selfCritique.priority} />
          {skill.selfCritique.acquisitionSpeed && (
            <CritiqueItem
              label="Vitesse d'acquisition"
              text={skill.selfCritique.acquisitionSpeed}
            />
          )}
          <CritiqueItem label="Mon recul / conseil" text={skill.selfCritique.advice} />
        </dl>
      </Section>

      <Section id="evolution" title="Mon évolution dans cette compétence">
        <RichText text={skill.evolution.targetLevel} label="Cap visé" />
        <p className="mt-4 font-display font-semibold text-foreground">
          Formations en cours ou à venir
        </p>
        <div className="mt-3 space-y-3">
          {skill.evolution.trainings.map((t, i) => (
            <RichText key={i} text={t} />
          ))}
        </div>
      </Section>

      {related.length > 0 && (
        <Section id="realisations" title="Réalisations rattachées">
          {mainProjects.length > 0 && (
            <>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Principales réalisations
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {mainProjects.map((p) => (
                  <Link
                    key={p.id}
                    to="/projects/$projectId"
                    params={{ projectId: p.id }}
                    className="group rounded-lg border border-border/50 bg-card/40 p-4 hover:bg-card/70 transition"
                  >
                    <p className="font-display font-medium group-hover:text-teal-soft transition">
                      {p.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {p.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </>
          )}

          {otherProjects.length > 0 && (
            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Autres réalisations liées
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {otherProjects.map((p) => (
                  <li key={p.id}>
                    <Link
                      to="/projects/$projectId"
                      params={{ projectId: p.id }}
                      className="inline-flex items-center gap-1 text-teal-soft hover:underline"
                    >
                      {p.name} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      <BackToTop />
      <PrevNext kind="skills" prev={prev} next={next} />
    </article>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-24">
      <h2 className="font-display text-2xl font-semibold mb-4">{title}</h2>
      <div className="text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

function CritiqueItem({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <dt className="font-display font-semibold text-foreground">{label}</dt>
      <dd className="mt-1">
        <RichText text={text} />
      </dd>
    </div>
  );
}

function RichText({
  text,
  label,
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {text.split(/\n{2,}/).map((paragraph, i) => (
        <p key={i} className="mt-3 first:mt-0">
          {i === 0 && label ? (
            <>
              <strong className="font-semibold text-foreground">{label}&nbsp;:</strong>{" "}
            </>
          ) : null}
          <InlineBold text={paragraph} />
        </p>
      ))}
    </div>
  );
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
