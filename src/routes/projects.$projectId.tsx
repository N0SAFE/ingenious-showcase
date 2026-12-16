import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Briefcase } from "lucide-react";
import { experiences, projects, skills, type Project, type Skill } from "@/data/portfolio";
import { SkillIcon } from "@/components/SkillIcon";
import {
  PrevNext,
  TableOfContents,
  readingMinutes,
  ReadingProgress,
  BackToTop,
} from "@/components/ArticleTools";

const SITE_URL = "https://portfolio.sebille.net";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const ogImage = project?.cover ? new URL(project.cover, SITE_URL).toString() : undefined;
    return {
      meta: [
        { title: `${project?.name ?? "Réalisation"} — Mathis Sebille` },
        { name: "description", content: project?.shortDescription ?? "" },
        {
          property: "og:title",
          content: `${project?.name ?? "Réalisation"} — Mathis Sebille`,
        },
        { property: "og:description", content: project?.shortDescription ?? "" },
        ...(ogImage ? [{ property: "og:image", content: ogImage }] : []),
      ],
    };
  },
  component: ProjectDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Réalisation introuvable</h1>
      <Link to="/projects" className="mt-6 inline-block text-teal-soft hover:underline">
        Retour aux réalisations
      </Link>
    </div>
  ),
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const relatedExperiences = experiences.filter(
    (e) => e.kind === "entreprise" && e.relatedProjectIds?.includes(project.id),
  );
  const relatedSkills = project.relatedSkillIds
    .map((id) => skills.find((s) => s.id === id))
    .filter((s): s is Skill => Boolean(s));
  const mainSkills = relatedSkills.slice(0, 3);
  const otherSkills = relatedSkills.slice(3);
  const index = projects.findIndex((p) => p.id === project.id);
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const minutes = readingMinutes(
    project.presentation,
    project.objectives,
    project.risks,
    project.actors,
    project.results,
    project.aftermath,
    project.critique,
    ...project.steps,
  );

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <ReadingProgress />
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Toutes les réalisations
      </Link>

      <p className="text-xs uppercase tracking-[0.2em] text-teal-soft mb-3">Réalisation</p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
        {renderBold(project.name)}
      </h1>
      <div className="mt-5 text-lg text-muted-foreground space-y-3">
        <RichText text={project.shortDescription} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-border/50 bg-card/40 px-4 py-3 text-sm">
        <span className="text-teal-soft">{projectTypeLabel(project)}</span>
        <span aria-hidden="true" className="text-border">
          •
        </span>
        <span className="text-muted-foreground">
          {project.relatedSkillIds.length} compétence
          {project.relatedSkillIds.length > 1 ? "s" : ""} liée
          {project.relatedSkillIds.length > 1 ? "s" : ""} · {minutes} min de lecture
        </span>
        <Link
          to="/projects"
          className="ml-auto inline-flex items-center gap-1 text-teal-soft hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Retour aux réalisations
        </Link>
      </div>

      {relatedExperiences.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {relatedExperiences.map((exp) => (
            <Link
              key={exp.id}
              to="/journey"
              hash={exp.id}
              className="inline-flex items-center gap-2 rounded-xl border border-teal/40 bg-teal/10 px-3.5 py-2 text-sm text-teal-soft transition hover:border-teal/60 hover:bg-teal/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Briefcase aria-hidden className="h-4 w-4 shrink-0" />
              <span>
                Voir dans mon parcours : {exp.position} — {exp.company} ({exp.period})
              </span>
              <ArrowRight aria-hidden className="h-3.5 w-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      )}

      {project.cover && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border/50 bg-card/40 shadow-card">
          <img
            src={project.cover}
            alt={project.name}
            width={1200}
            height={700}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {/* Sous-menu vers toutes les réalisations */}
      <nav className="mt-8" aria-label="Réalisations">
        <div className="flex flex-wrap gap-2">
          {projects.map((p) => {
            const active = p.id === project.id;
            return (
              <Link
                key={p.id}
                to="/projects/$projectId"
                params={{ projectId: p.id }}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "text-xs rounded-full border border-teal-soft/60 bg-teal-soft/10 px-3 py-1.5 text-teal-soft"
                    : "text-xs rounded-full border border-border/50 bg-card/40 px-3 py-1.5 hover:bg-card/70 transition text-muted-foreground hover:text-foreground"
                }
              >
                {p.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <TableOfContents
        items={[
          { id: "presentation", label: "Présentation" },
          { id: "objectifs", label: "Objectifs et enjeux" },
          { id: "risques", label: "Risques" },
          { id: "etapes", label: "Étapes" },
          { id: "acteurs", label: "Acteurs" },
          { id: "resultats", label: "Résultats" },
          { id: "lendemains", label: "Lendemains" },
          { id: "critique", label: "Regard critique" },
          ...(relatedSkills.length > 0 ? [{ id: "competences", label: "Compétences liées" }] : []),
        ]}
      />

      {project.presentation && (
        <Section id="presentation" title="Présentation">
          <RichText text={project.presentation} />
        </Section>
      )}

      {project.objectives && (
        <Section id="objectifs" title="Objectifs, contexte et enjeux">
          <RichText text={project.objectives} />
        </Section>
      )}

      {project.risks && (
        <Section id="risques" title="Risques">
          <RichText text={project.risks} />
        </Section>
      )}

      {project.steps.length > 0 && (
        <Section id="etapes" title="Étapes clés — ce que j'ai fait">
          {project.steps.map((s, i) => (
            <p key={i}>{renderBold(s)}</p>
          ))}
        </Section>
      )}

      {project.actors && (
        <Section id="acteurs" title="Acteurs et interactions">
          <RichText text={project.actors} />
        </Section>
      )}

      {project.results && (
        <Section id="resultats" title="Résultats">
          <RichText text={project.results} />
        </Section>
      )}

      {project.aftermath && (
        <Section id="lendemains" title="Lendemains">
          <RichText text={project.aftermath} />
        </Section>
      )}

      {project.critique && (
        <Section id="critique" title="Regard critique">
          <RichText text={project.critique} />
        </Section>
      )}

      {relatedSkills.length > 0 && (
        <Section id="competences" title="Compétences rattachées">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Compétences principales
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {mainSkills.map((s) => (
              <Link
                key={s.id}
                to="/skills/$skillId"
                params={{ skillId: s.id }}
                className="group flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-card/40 p-4 hover:bg-card/70 transition"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <SkillIcon skillId={s.id} category={s.category} size="sm" />
                  <div className="min-w-0">
                    <p className="font-display font-medium group-hover:text-teal-soft transition">
                      {s.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {s.category === "technique" ? "Technique" : "Humaine"}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-teal-soft transition" />
              </Link>
            ))}
          </div>
          {otherSkills.length > 0 && (
            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Autres compétences liées
              </p>
              <div className="flex flex-wrap gap-2">
                {otherSkills.map((s) => (
                  <Link
                    key={s.id}
                    to="/skills/$skillId"
                    params={{ skillId: s.id }}
                    className="text-xs rounded-full border border-border/50 bg-card/40 px-3 py-1.5 hover:bg-card/70 transition text-muted-foreground hover:text-foreground"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Section>
      )}

      <BackToTop />
      <PrevNext kind="projects" prev={prev} next={next} />
    </article>
  );
}

function projectTypeLabel(project: Project) {
  const meta = project as Project & { type?: string; context?: string };
  const value = meta.type ?? meta.context;
  if (value) {
    return /entreprise|professionnel/i.test(value) ? "Projet en entreprise" : "Projet personnel";
  }
  const inCompany = experiences.some(
    (e) => e.kind === "entreprise" && e.relatedProjectIds?.includes(project.id),
  );
  return inCompany ? "Projet en entreprise" : "Projet personnel";
}

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n{2,}/).map((paragraph, i) => (
        <p key={i}>{renderBold(paragraph)}</p>
      ))}
    </>
  );
}

function renderBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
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
      <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}
