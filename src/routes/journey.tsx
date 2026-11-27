import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, GraduationCap, Award, ArrowRight } from "lucide-react";
import { experiences, projects, skills, type Experience } from "@/data/portfolio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Parcours — Mathis Sebille" },
      {
        name: "description",
        content: "Mon parcours professionnel et académique, présenté de manière antéchronologique.",
      },
      { property: "og:title", content: "Parcours — Mathis Sebille" },
      { property: "og:description", content: "Expériences et formations." },
    ],
  }),
  component: JourneyPage,
});

const iconFor = {
  entreprise: Briefcase,
  formation: GraduationCap,
  certification: Award,
} as const;

// Champs de second niveau fournis par la couche de données.
type JourneyExperience = Experience & {
  endYear?: number;
  level?: string;
  schoolPresentation?: string;
  difficulties?: string;
  learnings?: string;
  wouldDoDifferently?: string;
};

function JourneyPage() {
  const sorted = [...(experiences as JourneyExperience[])].sort(
    (a, b) => (b.endYear ?? b.startYear) - (a.endYear ?? a.startYear),
  );

  return (
    <div className="mx-auto max-w-5xl px-6 py-20 overflow-x-hidden">
      <p className="text-xs uppercase tracking-[0.2em] text-teal-soft mb-4">Parcours</p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
        Une frise antéchronologique — du présent vers les fondations.
      </h1>

      <div className="mt-16 relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border/60" aria-hidden />

        <ol className="space-y-10">
          {sorted.map((exp, i) => {
            const Icon = iconFor[exp.kind];
            const side = i % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]";
            const align = i % 2 === 0 ? "md:text-right" : "md:text-left";
            const title = exp.position ?? exp.diploma ?? exp.title ?? "Expérience";

            return (
              <li key={exp.id} className="relative">
                <span
                  aria-hidden
                  className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 h-3 w-3 rounded-full bg-teal shadow-glow"
                />
                <div className={`pl-12 md:pl-0 ${side}`}>
                  <article
                    className={`rounded-xl border border-border/50 bg-card/40 backdrop-blur p-4 sm:p-5 shadow-card max-w-md w-full ${align}`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <Icon aria-hidden className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                      <TimelineLogo experience={exp} />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{exp.period}</p>
                        <h2 className="font-display font-semibold mt-0.5 break-words">
                          {title}
                          {!exp.position && exp.level ? ` · ${exp.level}` : ""}
                        </h2>
                        {(exp.company || exp.school) && (
                          <p className="text-sm text-muted-foreground mt-0.5 break-words">
                            {exp.company ?? exp.school}
                          </p>
                        )}
                        {exp.location && (
                          <p className="text-xs text-muted-foreground mt-0.5">{exp.location}</p>
                        )}
                      </div>
                    </div>

                    <ExperienceDetail experience={exp} />
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function ExperienceDetail({ experience: e }: { experience: JourneyExperience }) {
  const linkedSkills = skills.filter((s) => e.relatedSkillIds?.includes(s.id));
  const linkedProjects = projects.filter((p) => e.relatedProjectIds?.includes(p.id));
  const siteUrl = e.schoolUrl ?? e.companyUrl;
  const siteLabel = e.schoolUrl ? "Site de l'établissement" : "Site de l'entreprise";

  return (
    <details className="group/details mt-3 text-left">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded text-xs font-display font-semibold uppercase tracking-widest text-teal-soft hover:text-teal transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Voir le détail
        <ArrowRight
          aria-hidden
          className="h-3.5 w-3.5 transition-transform group-open/details:rotate-90"
        />
      </summary>

      <div className="mt-4 space-y-3 text-sm">
        {e.responsibility && <DetailBlock label="Responsabilité">{e.responsibility}</DetailBlock>}
        {e.status && <DetailBlock label="Statut">{e.status}</DetailBlock>}
        {e.missions && <DetailBlock label="Missions">{e.missions}</DetailBlock>}
        {e.missionPoints && e.missionPoints.length > 0 && (
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            {e.missionPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {e.schoolPresentation && (
          <DetailBlock label="Présentation de l'établissement">{e.schoolPresentation}</DetailBlock>
        )}
        {e.pedagogy && <DetailBlock label="Pédagogie">{e.pedagogy}</DetailBlock>}
        {e.vision && <DetailBlock label="Ma vision">{e.vision}</DetailBlock>}
        {e.difficulties && (
          <DetailBlock label="Difficultés rencontrées">{e.difficulties}</DetailBlock>
        )}
        {e.learnings && <DetailBlock label="Ce que j'ai appris">{e.learnings}</DetailBlock>}
        {e.wouldDoDifferently && (
          <DetailBlock label="Ce que je ferais différemment">{e.wouldDoDifferently}</DetailBlock>
        )}
        {e.kind === "certification" && e.date && (
          <p className="text-muted-foreground">Obtenue en {e.date}.</p>
        )}

        {siteUrl && (
          <a
            href={siteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-teal-soft hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {siteLabel} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
          </a>
        )}

        {linkedSkills.length > 0 && (
          <div>
            <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Compétences associées
            </h3>
            <div className="flex flex-wrap gap-2">
              {linkedSkills.map((s) => (
                <Link
                  key={s.id}
                  to="/skills/$skillId"
                  params={{ skillId: s.id }}
                  className="text-xs rounded-full border border-border/50 bg-secondary/40 px-3 py-1.5 hover:bg-secondary/70 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {linkedProjects.length > 0 && (
          <div>
            <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Réalisations associées
            </h3>
            <div className="flex flex-wrap gap-2">
              {linkedProjects.map((p) => (
                <Link
                  key={p.id}
                  to="/projects/$projectId"
                  params={{ projectId: p.id }}
                  className="text-xs rounded-full border border-border/50 bg-secondary/40 px-3 py-1.5 hover:bg-secondary/70 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </details>
  );
}

function DetailBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-display font-semibold uppercase tracking-widest text-muted-foreground mb-1">
        {label}
      </h3>
      <p className="text-muted-foreground">{children}</p>
    </div>
  );
}

function TimelineLogo({ experience }: { experience: JourneyExperience }) {
  const src = experience.companyLogo ?? experience.schoolLogo;
  const label =
    experience.company ??
    experience.school ??
    experience.title ??
    experience.position ??
    "Expérience";
  const siteUrl = experience.schoolUrl ?? experience.companyUrl;
  const siteLabel = experience.schoolUrl ? "Site de l'établissement" : "Site de l'entreprise";

  const logo = (
    <Avatar className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border border-border/50 bg-background shrink-0">
      <AvatarImage src={src} alt="" />
      <AvatarFallback aria-hidden className="bg-secondary/60 text-xs font-display font-semibold">
        {label.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );

  if (!siteUrl) return logo;

  return (
    <a
      href={siteUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={siteLabel}
      className="shrink-0 rounded-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {logo}
    </a>
  );
}
