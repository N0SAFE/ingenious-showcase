import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/portfolio";
import { TableOfContents, ReadingProgress, BackToTop } from "@/components/ArticleTools";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `À propos — ${profile.firstName} ${profile.lastName}` },
      {
        name: "description",
        content: `Présentation détaillée de ${profile.firstName} ${profile.lastName}, ${profile.title.toLowerCase()} : valeurs, projet professionnel, qualités humaines, centres d'intérêt.`,
      },
      { property: "og:title", content: `À propos — ${profile.firstName} ${profile.lastName}` },
      { property: "og:description", content: profile.tagline },
    ],
  }),
  component: About,
});

function About() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <ReadingProgress />
      <p className="text-xs uppercase tracking-[0.2em] text-teal-soft mb-4">
        Présentation générale
      </p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
        Faire de la technique un outil clair, utile et transmissible.
      </h1>

      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        <strong className="text-foreground">
          Développer, c'est d'abord rendre un problème compréhensible.
        </strong>{" "}
        Une base de code lisible, une API qui tient ses promesses, une interface qui ne demande pas
        d'explication : voilà ce qui me semble le plus utile dans ce métier. Mon parcours
        d'alternance et mes projets personnels m'ont appris à préférer les solutions simples qui
        durent aux démonstrations techniques qui impressionnent une semaine.
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Ce qui me retient dans ce métier, c'est la possibilité de rendre un domaine confus un peu
        plus clair pour ceux qui viennent après. J'ai appris à travailler par petites étapes
        vérifiables, à écrire les décisions pour qu'elles survivent à mon passage sur un projet, et
        à préférer une solution modeste qui tient plutôt qu'une architecture élégante que personne
        ne saura reprendre. Cette exigence me suit dans les valeurs que je défends, le projet
        professionnel et personnel dans lequel je m'inscris, les qualités humaines sur lesquelles je
        m'appuie et les centres d'intérêt qui les nourrissent.
      </p>

      <TableOfContents
        items={[
          { id: "valeurs", label: "Mes valeurs" },
          { id: "projet", label: "Mon projet professionnel" },
          { id: "qualites", label: "Mes principales qualités humaines" },
          { id: "interets", label: "Mes principaux centres d'intérêt" },
        ]}
      />

      <Section id="valeurs" title="Mes valeurs">
        <p>
          Je me reconnais dans le profil d'un{" "}
          <strong className="text-foreground">Expert en Ingénierie humaine</strong> — conscient et
          responsable — tel que je le construis, dans le cadre de ma formation, au sein de l'atelier
          9-C / 10-C : un professionnel qui ne se contente pas de produire du code, mais qui
          comprend les conséquences de ses choix techniques sur les personnes qui utiliseront,
          maintiendront ou reprendront le produit.
        </p>
        <p>
          <strong className="text-foreground">Humain</strong>, parce qu'un produit est fait pour des
          gens avant d'être fait pour une machine. Je cherche à écouter le besoin réel, à documenter
          ce qui n'est pas évident et à laisser derrière moi une base que quelqu'un d'autre pourra
          reprendre sans souffrir.
        </p>
        <p>
          <strong className="text-foreground">Conscient</strong>, parce qu'un choix technique a un
          coût : temps de maintenance, dépendances, dette, impact environnemental. J'essaie de
          nommer ces coûts plutôt que de les masquer derrière un nouveau framework ou une
          abstraction supplémentaire.
        </p>
        <p>
          <strong className="text-foreground">Responsable</strong>, parce que livrer vite ne
          justifie pas de laisser un projet impraticable. Je considère la qualité comme une forme de
          respect : respect des utilisateurs, des collègues et de la personne que je serai demain,
          qui devra relire le code.
        </p>
        <p>
          Ces valeurs ne restent pas théoriques : elles expliquent pourquoi je privilégie les
          migrations progressives aux réécritures, pourquoi je documente mes décisions
          d'architecture et pourquoi je préfère une solution lisible à une solution astucieuse.
        </p>
      </Section>

      <Section id="projet" title="Mon projet professionnel">
        <p>
          À court terme, je veux consolider mon expérience de{" "}
          <strong className="text-foreground">développeur full-stack</strong> sur des produits
          réels, avec une attention particulière portée à l'architecture, à la qualité des contrats
          et à l'expérience développeur. Mon objectif immédiat est de continuer à livrer des
          fonctionnalités utiles tout en rendant les bases sur lesquelles je travaille plus simples
          à comprendre.
        </p>
        <p>
          À moyen terme, je souhaite faire grandir mon projet de{" "}
          <strong className="text-foreground">plateforme de déploiement auto-hébergée</strong>{" "}
          jusqu'à en faire un outil réellement utilisable au quotidien, puis continuer à construire
          des produits SaaS et des outils pour développeurs. Ce projet me sert de laboratoire : il
          m'oblige à traiter des sujets que je ne rencontre pas toujours en entreprise, comme la
          coordination multi-nœuds, la sécurité des déploiements ou l'observabilité.
        </p>
        <p>
          Sur le plan professionnel, je me projette dans un rôle proche du produit et de la
          technique, où je peux apprendre vite tout en simplifiant le travail de l'équipe. Je ne
          cherche pas à devenir manager pour m'éloigner du code ; je cherche plutôt à savoir cadrer
          un sujet, proposer une trajectoire et transmettre mes choix.
        </p>
        <p>
          Sur le plan personnel, mon objectif est de garder un équilibre : continuer à apprendre par
          moi-même, rester sportif, voyager davantage et préserver du temps pour le long terme, loin
          des écrans. Cette exigence d'équilibre nourrit directement ma pratique professionnelle :
          elle m'aide à prendre du recul et à ne pas confondre urgence et importance.
        </p>
      </Section>

      <Section id="qualites" title="Mes principales qualités humaines">
        <p>
          Les qualités que l'on me reconnaît le plus souvent se sont construites dans des situations
          concrètes, notamment lors de migrations techniques, de refontes d'interfaces et d'échanges
          avec des équipes métier. J'ai appris à écouter avant de proposer : une demande mal
          comprise coûte toujours plus cher qu'un échange supplémentaire, et les malentendus se
          paient plus tard, en production.
        </p>
        <p>
          Face à un problème, je décompose avant de corriger. Je préfère comprendre le symptôme que
          le traiter au hasard, changer de contexte sans perdre le fil, et signaler ce qui est
          fragile plutôt que de donner une fausse impression de maîtrise. Quand une amélioration
          utile et peu risquée se présente, je la propose et la teste plutôt que d'attendre qu'elle
          devienne une dette.
        </p>
        <p>
          <strong className="text-foreground">Écoute active</strong> — comprendre avant de proposer.
          Je prends le temps de reformuler la demande, de poser les questions qui manquent et de
          vérifier ce que l'autre attend vraiment avant d'écrire la première ligne de code. Une
          demande mal comprise coûte toujours plus cher qu'un échange supplémentaire.
        </p>
        <p>
          <strong className="text-foreground">Esprit d'analyse</strong> — décomposer en éléments
          vérifiables. Face à un problème, je sépare ce qui est observé de ce qui est supposé, je
          reproduis le symptôme puis je corrige la cause plutôt que le hasard. Chaque hypothèse doit
          pouvoir être confirmée ou infirmée par un test, une mesure ou une lecture du code.
        </p>
        <p>
          <strong className="text-foreground">Adaptabilité</strong> — changer de contexte sans
          perdre le fil. Je passe volontiers d'une couche technique à une autre, d'un échange métier
          à une revue de code, en gardant une trace écrite des décisions pour ne pas perdre le
          raisonnement en route. Cette souplesse m'aide à travailler aussi bien sur des migrations
          progressives que sur des sujets plus exploratoires.
        </p>
        <p>
          <strong className="text-foreground">Initiative</strong> — proposer et tester plutôt
          qu'attendre. Quand une amélioration utile et peu risquée se présente, je propose une piste
          concrète, je la teste sur un périmètre limité et je partage le résultat. Je préfère faire
          avancer un sujet avec transparence plutôt que de laisser une fragilité devenir une dette
          silencieuse.
        </p>
        <p>
          <strong className="text-foreground">Honnêteté technique</strong> — dire ce qui est
          fragile, incertain ou non testé. Je signale volontiers les limites d'une solution, les
          hypothèses qui restent à valider et les pans qui manquent de couverture. Mieux vaut une
          information claire sur un risque réel qu'une fausse impression de maîtrise.
        </p>
      </Section>

      <Section id="interets" title="Mes principaux centres d'intérêt">
        {" "}
        <p>
          En dehors du clavier, plusieurs pratiques nourrissent directement ma manière de travailler
          : elles m'entraînent à la patience, à l'observation et à la précision. La lecture d'essais
          sur le logiciel, le produit et le design m'a appris à regarder une interface du point de
          vue de celui qui la découvre ; <em>The Design of Everyday Things</em> reste une référence
          que je relis volontiers.
        </p>
        <p>
          La randonnée et la photographie argentique m'offrent le silence et le temps long qui
          manquent à une journée d'écran : c'est souvent en marchant que les problèmes techniques se
          simplifient. L'open-source, que je consulte, teste et où je contribue ponctuellement, est
          une école de lecture de code ; les voyages, enfin, m'ont habitué à sortir de mes repères
          et à observer d'autres façons de vivre et de travailler.
        </p>
        <p>
          <strong className="text-foreground">La lecture</strong> — essais sur le logiciel, le
          produit et le design. Ces lectures m'aident à regarder une interface du point de vue de
          celui qui la découvre et à relier des choix techniques à des usages concrets.{" "}
          <em>The Design of Everyday Things</em> reste une référence que je relis volontiers pour
          interroger la lisibilité et la simplicité d'un produit.
        </p>
        <p>
          <strong className="text-foreground">La randonnée</strong> — silence, temps long et
          déconnexion réelle. Marcher m'offre le recul et la lenteur qui manquent à une journée
          d'écran : c'est souvent en chemin que les problèmes techniques se simplifient et que les
          priorités se clarifient.
        </p>
        <p>
          <strong className="text-foreground">L'open-source</strong> — lire, tester, contribuer
          ponctuellement. Consulter des projets libres, les essayer et proposer parfois une
          contribution est une école de lecture de code : on y apprend à comprendre une convention,
          à reproduire un problème et à respecter le travail des mainteneurs.
        </p>
        <p>
          <strong className="text-foreground">La photographie argentique</strong> — patience et
          cadrage avant le déclic. Le film impose de ralentir : observer la lumière, choisir le
          cadre, attendre le bon instant. Cette patience et cette attention au cadrage nourrissent
          directement ma manière de concevoir une interface ou de structurer un raisonnement.
        </p>
        <p>
          <strong className="text-foreground">Les voyages</strong> — sortir de ses repères.
          Découvrir d'autres façons de vivre et de travailler m'habitue à observer sans préjugés et
          à relativiser mes habitudes, ce qui m'aide à rester curieux face aux contextes et aux
          contraintes que je ne connais pas.
        </p>
      </Section>

      <BackToTop />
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
    <section id={id} className="mt-14 scroll-mt-24">
      <h2 className="font-display text-2xl md:text-3xl font-semibold mb-5">{title}</h2>
      <div className="max-w-none text-muted-foreground leading-relaxed [&>p]:mt-4">{children}</div>
    </section>
  );
}
