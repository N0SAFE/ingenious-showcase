import { useEffect, useState } from "react";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { Briefcase, GraduationCap, Award, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { experiences, projects, skills, type Experience } from "@/data/portfolio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Mon parcours — Mathis Sebille" },
      {
        name: "description",
        content: "Mon parcours professionnel et académique, présenté de manière antéchronologique.",
      },
      { property: "og:title", content: "Mon parcours — Mathis Sebille" },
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
  const location = useLocation();
  const sorted = [...(experiences as JourneyExperience[])].sort(
    (a, b) => b.startYear - a.startYear || (b.endYear ?? b.startYear) - (a.endYear ?? a.startYear),
  );
  const routeHash = location.hash;
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, "") || routeHash;
      setActiveId(experiences.some((e) => e.id === hash) ? hash : null);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [routeHash]);

  useEffect(() => {
    if (!activeId) return;
    const timeout = window.setTimeout(() => {
      const el = document.getElementById(activeId);
      if (!el) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }, 100);
    return () => window.clearTimeout(timeout);
  }, [activeId]);

  return (
    <div className="mx-auto max-w-5xl px-6 py-20 overflow-x-hidden">
      <p className="text-xs uppercase tracking-[0.2em] text-teal-soft mb-4">Parcours</p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
        Mon parcours
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Une frise antéchronologique — du présent vers les fondations.
      </p>

      <div className="mt-16 relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border/60" aria-hidden />

        <ol className="space-y-10">
          {sorted.map((exp, i) => {
            const Icon = iconFor[exp.kind];
            const side = i % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]";
            const align = i % 2 === 0 ? "md:text-right" : "md:text-left";
            const title = exp.position ?? exp.diploma ?? exp.title ?? "Expérience";
            const active = exp.id === activeId;

            return (
              <li key={exp.id} id={exp.id} className="relative scroll-mt-28">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-4 md:left-1/2 -translate-x-1/2 top-6 h-3 w-3 rounded-full bg-teal shadow-glow transition-all duration-300",
                    active &&
                      "scale-125 bg-teal-soft shadow-[0_0_18px_4px_oklch(0.78_0.09_200/0.65)]",
                  )}
                />
                <div className={`pl-12 md:pl-0 ${side}`}>
                  <article
                    className={cn(
                      "rounded-xl border border-border/50 bg-card/40 backdrop-blur p-4 sm:p-5 shadow-card max-w-md w-full transition-all duration-300",
                      align,
                      active &&
                        "border-teal/70 bg-teal/10 ring-2 ring-teal/40 shadow-[0_0_40px_-8px_oklch(0.6_0.11_205/0.55)]",
                    )}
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
  const role = e.position ?? e.diploma ?? e.title ?? "Expérience";
  const organization = e.company ?? e.school;
  const heading = organization ? `${role} — ${organization}` : role;
  const description = [e.period, e.location, e.level].filter(Boolean).join(" · ");

  return (
    <div className="mt-3 text-left">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Voir le détail — ${heading}`}
            className="group/detail inline-flex cursor-pointer items-center gap-1 rounded text-xs font-display font-semibold uppercase tracking-widest text-teal-soft hover:text-teal transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Voir le détail
            <ArrowRight
              aria-hidden
              className="h-3.5 w-3.5 transition-transform group-data-[state=open]/detail:rotate-90"
            />
          </button>
        </DialogTrigger>

        <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto border-border/50 bg-card p-6 text-left">
          <DialogHeader className="pr-10 text-left">
            <DialogTitle className="font-display text-lg font-semibold leading-snug break-words">
              {heading}
            </DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-sm">
            {e.responsibility && (
              <DetailBlock label="Responsabilité">{e.responsibility}</DetailBlock>
            )}
            {e.status && <DetailBlock label="Statut">{e.status}</DetailBlock>}
            {e.missions && <DetailBlock label="Missions">{e.missions}</DetailBlock>}
            {e.missionPoints && e.missionPoints.length > 0 && (
              <div className="space-y-2 text-muted-foreground">
                {e.missionPoints.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </div>
            )}
            {e.schoolPresentation && (
              <DetailBlock label="Présentation de l'établissement">
                {e.schoolPresentation}
              </DetailBlock>
            )}
            {e.pedagogy && <DetailBlock label="Pédagogie">{e.pedagogy}</DetailBlock>}
            {e.vision && <DetailBlock label="Ma vision">{e.vision}</DetailBlock>}
            {e.difficulties && (
              <DetailBlock label="Difficultés rencontrées">{e.difficulties}</DetailBlock>
            )}
            {e.learnings && <DetailBlock label="Ce que j'ai appris">{e.learnings}</DetailBlock>}
            {e.wouldDoDifferently && (
              <DetailBlock label="Ce que je ferais différemment">
                {e.wouldDoDifferently}
              </DetailBlock>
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

            {e.kind === "entreprise" && linkedProjects.length === 0 && (
              <p className="rounded-md border border-border/50 bg-secondary/30 px-3 py-2 text-xs text-muted-foreground">
                {"Aucune réalisation détaillée de ce portfolio n'est rattachée à cette expérience."}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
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
