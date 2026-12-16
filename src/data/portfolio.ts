export type SkillCategory = "technique" | "humaine";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number;
  shortDescription: string;
  definition: string;
  improvement: string;
  anecdotes: {
    title: string;
    body: string;
    result: string;
    valueAdded: string;
    projectId?: string;
  }[];
  selfCritique: {
    mastery: string;
    margin: string;
    contextualization: string;
    priority: string;
    acquisitionSpeed?: string;
    advice: string;
  };
  evolution: { targetLevel: string; trainings: string[] };
  relatedProjectIds: string[];
}

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  presentation: string;
  objectives: string;
  risks: string;
  actors: string;
  steps: string[];
  results: string;
  aftermath: string;
  critique: string;
  relatedSkillIds: string[];
  cover?: string;
}

export type ExperienceKind = "entreprise" | "formation" | "certification";

export interface Experience {
  id: string;
  kind: ExperienceKind;
  period: string;
  startYear: number;
  endYear?: number;
  location?: string;
  position?: string;
  company?: string;
  companyUrl?: string;
  companyLogo?: string;
  responsibility?: string;
  status?: string;
  missions?: string;
  missionPoints?: string[];
  vision?: string;
  difficulties?: string;
  learnings?: string;
  wouldDoDifferently?: string;
  diploma?: string;
  level?: string;
  school?: string;
  schoolUrl?: string;
  schoolLogo?: string;
  schoolPresentation?: string;
  pedagogy?: string;
  title?: string;
  date?: string;
  relatedSkillIds?: string[];
  relatedProjectIds?: string[];
}

export interface Profile {
  firstName: string;
  lastName: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  photoUrl?: string;
  initials: string;
}

export const profile: Profile = {
  firstName: "Mathis",
  lastName: "Sebille",
  title: "Développeur web",
  tagline:
    "Développeur web de 23 ans, je construis des API, des outils et des interfaces qui simplifient la vie des autres développeurs. J'aime remettre de l'ordre dans les bases de code, rendre les stacks plus lisibles et faire avancer les projets sans les alourdir.",
  email: "sebillemathisps@gmail.com",
  phone: "07 80 04 20 46",
  location: "Therdonne, France",
  linkedin: "https://www.linkedin.com/in/mathis-sebille-68b791396/",
  github: "https://github.com/N0SAFE",
  photoUrl: "/portrait-mathis.jpg",
  initials: "MS",
};

export const skills: Skill[] = [
  {
    id: "typescript-javascript",
    name: "TypeScript / JavaScript",
    category: "technique",
    level: 90,
    shortDescription: "Le socle de presque tous mes projets web.",
    definition:
      "TypeScript et JavaScript sont les langages que j'utilise tous les jours en entreprise, sur des interfaces métier, des API et des scripts d'outillage, comme sur mes projets personnels. En alternance chez Affluences depuis novembre 2024, je m'en sers pour la migration AngularJS → Angular 18 et les écrans d'analyse d'affluence ; sur Fondations, ils structurent les contrats partagés entre le front et l'API. En contexte professionnel, cette compétence sert surtout à sécuriser les frontières entre les couches : contrats d'API, types partagés, refactorings et migrations progressives. Le sujet reste très actuel : avec la généralisation des assistants de code et de la génération automatique, le typage redevient un point de contrôle essentiel — il ne remplace pas la relecture, mais il rend les erreurs visibles plus tôt.",
    improvement:
      "Progresser sur les types avancés (génériques, types conditionnels) et sur la conception de contrats partagés entre plusieurs applications.",
    anecdotes: [
      {
        title: "Un langage commun du front jusqu'aux scripts",
        body: "Sur mon socle de démarrage, j'ai défini les contrats dans un package partagé consommé par le front, l'API et les scripts d'outillage. Le même vocabulaire de types circule donc d'un bout à l'autre du monorepo.",
        result:
          "Les refactorings sont plus sûrs et les échanges entre packages sont prévisibles ; une évolution de contrat casse la compilation au lieu de casser la production.",
        valueAdded:
          "J'ai supprimé les traductions manuelles entre couches, qui étaient la principale source d'incohérences.",
        projectId: "template-monorepo",
      },
      {
        title: "Moderniser sans casser l'existant",
        body: "Lors de la migration d'un monolithe AngularJS vers Angular 18, j'ai typé progressivement les zones touchées par les nouvelles fonctionnalités, sans attendre une réécriture complète.",
        result:
          "Le code est resté cohérent pendant toute la transition et les migrations successives ont pu se poursuivre sans gel du produit.",
        valueAdded:
          "J'ai montré qu'on peut améliorer la sûreté d'une base legacy par petits pas, sans bloquer la livraison.",
        projectId: "angularjs-angular18-migration",
      },
    ],
    selfCritique: {
      mastery:
        "Très bonne maîtrise des usages applicatifs : modélisation de contrats, refactorings et outillage quotidien.",
      margin:
        "Ma marge de progression porte sur les types avancés et sur la simplification des signatures complexes. Ma compétence reste dépendante de la qualité du typage des dépendances externes : face à une librairie mal typée, je dois parfois isoler l'appel derrière une frontière explicite.",
      contextualization:
        "La compétence s'exprime différemment selon le contexte : stricte et outillée sur un projet neuf, plus pragmatique et localisée sur une base legacy où l'on ne peut pas tout casser.",
      priority:
        "Compétence centrale de mon profil d'ingénieur : elle conditionne la fiabilité de presque toutes les autres.",
      acquisitionSpeed:
        "Progression rapide grâce à une pratique quotidienne et à des projets personnels qui prolongent le travail en entreprise.",
      advice:
        "Un type doit clarifier un contrat ou empêcher une erreur réelle, pas démontrer une prouesse. Je commence désormais par les frontières — API, données, composants partagés — avant de typer l'intérieur, et j'accepte de laisser une zone legacy moins précise si elle doit disparaître.",
    },
    evolution: {
      targetLevel:
        "Concevoir des contrats de bout en bout, y compris sur des architectures multi-services, et savoir arbitrer quand un typage avancé devient inutilement complexe.",
      trainings: [
        "Terminé — Approfondissement des patterns TypeScript dans les monorepos",
        "En cours — Lecture et expérimentation autour des contrats typés partagés (oRPC, Zod)",
      ],
    },
    relatedProjectIds: [
      "template-monorepo",
      "angularjs-angular18-migration",
      "admin-analysis-page",
      "admin-continuous-refactor",
      "self-hosted-deployment-platform",
    ],
  },
  {
    id: "api-integration-development",
    name: "Intégration d'API",
    category: "technique",
    level: 88,
    shortDescription: "Faire dialoguer proprement plusieurs systèmes.",
    definition:
      "L'intégration d'API consiste à faire communiquer un front, un backend et des services externes sans transformer le produit en usine à gaz. En alternance chez Sitel Group (aujourd'hui Foundever) de 2022 à 2023, je l'ai pratiquée sur les API Facebook, Twitter et Twilio au sein d'une plateforme de gestion des canaux ; depuis novembre 2024 chez Affluences, je l'applique aux flux de données d'affluence. Le sujet est au cœur de l'actualité technique : les produits s'appuient de plus en plus sur des écosystèmes d'API et de services tiers, et la qualité d'une intégration se juge autant à ses contrats qu'à sa gestion des erreurs, des quotas et des cas limites.",
    improvement:
      "Renforcer la résilience des intégrations : timeouts, reprises, observabilité et documentation des erreurs.",
    anecdotes: [
      {
        title: "Alimenter un tableau de bord métier",
        body: "Sur la refonte d'une page d'analyse, les comparaisons de périodes déclenchaient des appels redondants et des écrans qui restaient vides quand une source répondait lentement. J'ai revu les appels, regroupé les requêtes par période et rendu les états de chargement explicites.",
        result:
          "Les données arrivent au bon endroit, les comparaisons restent utilisables même si une source traîne, et les temps de chargement sont maîtrisés.",
        valueAdded:
          "J'ai gardé des contrats compréhensibles côté front, ce qui a limité les régressions lors des évolutions.",
        projectId: "admin-analysis-page",
      },
      {
        title: "Unifier plusieurs sources de données",
        body: "Toujours sur cette page d'analyse, les indicateurs provenaient de plusieurs endpoints aux formats différents : historiques de fréquentation, agrégats par site et référentiels de lieux. J'ai normalisé les réponses côté front, isolé les cas d'erreur par source et documenté les champs attendus.",
        result:
          "L'écran affiche des indicateurs cohérents même quand une source secondaire manque, et l'ajout d'un nouveau type de donnée ne casse plus l'existant.",
        valueAdded:
          "J'ai appris à traiter une intégration comme un contrat explicite, avec ses formats, ses absences et ses erreurs.",
        projectId: "admin-analysis-page",
      },
    ],
    selfCritique: {
      mastery: "Bonne maîtrise lorsque l'API est correctement contractée et documentée.",
      margin:
        "Je dois encore progresser sur la gestion des pannes partielles et sur la traçabilité des échanges. Une intégration réussie en environnement nominal peut devenir fragile dès qu'un service ralentit ou renvoie un format inattendu.",
      contextualization:
        "Sur un produit interne, je privilégie la clarté et la rapidité de mise au point ; sur un service exposé à l'extérieur, je durcis la validation, les délais d'attente et les messages d'erreur.",
      priority:
        "Très visible dans mon profil : elle relie mes compétences front, back et infrastructure.",
      acquisitionSpeed:
        "Progression régulière, accélérée par la multiplication des contextes (métier, marketing, services tiers).",
      advice:
        "Une intégration solide se juge sur ses pannes, pas sur son chemin nominal. Je documente désormais les erreurs et les champs optionnels au moment de l'intégration, parce que c'est là que le front et le back se désynchronisent le plus vite.",
    },
    evolution: {
      targetLevel:
        "Concevoir des intégrations résilientes et observables, avec des contrats explicites et des stratégies de reprise assumées.",
      trainings: [
        "En cours — Renforcement des contrats typés et de la validation aux frontières",
        "Prévu — Approfondissement des patterns de résilience réseau",
      ],
    },
    relatedProjectIds: [
      "template-monorepo",
      "angularjs-angular18-migration",
      "admin-analysis-page",
      "admin-continuous-refactor",
      "self-hosted-deployment-platform",
    ],
  },
  {
    id: "angular-development",
    name: "Angular",
    category: "technique",
    level: 84,
    shortDescription: "Construire des interfaces solides sur des applications métier.",
    definition:
      "J'utilise Angular en entreprise sur des applications métier où la structure compte autant que la vitesse d'exécution : écrans d'administration, tableaux de bord, formulaires riches. Chez Affluences depuis novembre 2024, je travaille sur des applications métier et participe à la migration AngularJS → Angular 18 (sorti en 2024). La compétence ne se limite pas au framework : elle demande de comprendre les états, les règles métier et les composants partagés. Le framework évolue vite — signaux, composants standalone, nouvelles APIs de contrôle de flux — et cette accélération rend la veille indispensable pour ne pas figer une base sur des patterns déjà condamnés.",
    improvement:
      "Aller plus loin sur les patterns d'architecture Angular et sur la migration complète vers les signaux.",
    anecdotes: [
      {
        title: "Faire cohabiter deux versions du framework",
        body: "Sur un monolithe AngularJS, j'ai participé à une migration progressive vers Angular 18, avec un BFF pour centraliser les appels et une bascule zone par zone.",
        result:
          "Le produit a continué à livrer des fonctionnalités pendant la transition, sans arrêt de service.",
        valueAdded:
          "J'ai contribué à une trajectoire de modernisation réaliste plutôt qu'à une réécriture risquée.",
        projectId: "angularjs-angular18-migration",
      },
      {
        title: "Rendre un écran d'analyse lisible",
        body: "J'ai travaillé sur un écran métier dense, en réorganisant les composants et la hiérarchie des informations pour rendre les comparaisons immédiatement compréhensibles.",
        result:
          "Les utilisateurs métier ont gagné en lisibilité et les évolutions suivantes se sont appuyées sur des composants plus clairs.",
        valueAdded:
          "J'ai relié les contraintes métier à une structure de composants simple à maintenir.",
        projectId: "admin-analysis-page",
      },
    ],
    selfCritique: {
      mastery:
        "Bonne maîtrise des usages concrets : composants, services, formulaires, routing et intégration d'API.",
      margin:
        "Ma marge de progression concerne l'architecture avancée (état complexe, découpage de modules) et la maîtrise complète des nouveautés du framework. Ma compétence est plus solide sur un produit existant que sur la conception complète d'une application Angular neuve.",
      contextualization:
        "Sur une base existante, je privilégie l'intégration progressive et le respect des conventions locales ; sur un nouveau projet, je choisirais une structure plus stricte et plus moderne.",
      priority:
        "Importante dans mon parcours, car elle porte une grande partie de mon expérience produit en entreprise.",
      acquisitionSpeed:
        "Acquisition progressive, avec un vrai accélérateur lors de la migration AngularJS vers Angular 18.",
      advice:
        "Angular récompense la sobriété. Je résiste à empiler les abstractions : un composant lisible et un service clair valent mieux qu'une couche d'indirection supplémentaire, surtout quand l'équipe qui reprendra le code n'est pas celle qui l'a écrit.",
    },
    evolution: {
      targetLevel:
        "Maîtriser les patterns d'architecture Angular modernes et conduire sereinement une migration complète vers les signaux.",
      trainings: [
        "En cours — Approfondissement des bonnes pratiques Angular et des composants standalone",
        "Prévu — Expérimentation sur les signaux et la gestion d'état",
      ],
    },
    relatedProjectIds: [
      "angularjs-angular18-migration",
      "admin-analysis-page",
      "admin-continuous-refactor",
    ],
  },
  {
    id: "nest-development",
    name: "NestJS",
    category: "technique",
    level: 82,
    shortDescription: "Structurer des backends propres et lisibles.",
    definition:
      "NestJS est mon cadre de prédilection pour poser un backend compréhensible : modules, services, contrôleurs, validation et injection de dépendances. Sur le terrain, je l'utilise comme BFF pendant la migration AngularJS → Angular 18 chez Affluences depuis novembre 2024, et comme API du monorepo Fondations, pour construire des backends simples à faire évoluer. Le framework reste très présent dans l'écosystème Node : les versions se succèdent régulièrement et l'intérêt pour les architectures modulaires en fait un choix courant pour des backends d'équipe, à condition de ne pas confondre structure et complexité.",
    improvement:
      "Mieux découpler les modules et rendre les services plus faciles à tester isolément.",
    anecdotes: [
      {
        title: "Un BFF pour stabiliser une migration",
        body: "J'ai utilisé NestJS comme backend for frontend pendant la migration d'une application AngularJS, afin de centraliser la logique serveur et d'exposer une couche plus claire au front.",
        result:
          "Le front s'est appuyé sur une interface serveur unique au lieu de multiplier les appels directs.",
        valueAdded:
          "J'ai réduit les points d'entrée et simplifié l'intégration pendant une période de transition technique.",
        projectId: "angularjs-angular18-migration",
      },
      {
        title: "Une base d'API réutilisable",
        body: "Mon socle de démarrage embarque une API NestJS structurée pour l'authentification, les contrats typés et les conventions communes. En la réutilisant sur un deuxième projet, j'ai buté sur des modules trop couplés : j'ai revu les frontières, extrait la configuration partagée et documenté le rôle de chaque module.",
        result:
          "Un nouveau projet démarre avec une architecture backend cohérente, et les premiers changements ne se propagent plus dans tout le dépôt.",
        valueAdded:
          "J'ai transformé des choix dispersés en une base réutilisable, documentée et réellement éprouvée sur plusieurs projets.",
        projectId: "template-monorepo",
      },
    ],
    selfCritique: {
      mastery:
        "Bonne maîtrise pour des API métier : modules, validation, authentification et intégration de contrats.",
      margin:
        "Je dois progresser sur le découpage fin des domaines et sur les tests d'intégration. Sur un backend qui grossit, la structure initiale peut devenir un frein si les frontières entre modules ne sont pas assez explicites.",
      contextualization:
        "Sur un petit service, j'allège le cadre ; sur un produit multi-modules, je durcis les conventions et l'isolation des domaines.",
      priority:
        "Utile partout où il faut structurer un backend solide et compréhensible par une équipe.",
      acquisitionSpeed:
        "Progression constante, portée par des projets personnels qui me font pratiquer des cas plus variés que la seule production.",
      advice:
        "Le cadre ne fait pas l'architecture. Je pars des cas d'usage réels et je n'ajoute une abstraction que lorsqu'elle supprime une répétition observée ; sinon les modules deviennent une taxe payée par tous les futurs lecteurs.",
    },
    evolution: {
      targetLevel:
        "Concevoir des backends modulaires, testables et observables, avec des frontières de domaine explicites.",
      trainings: [
        "Terminé — Approfondissement des patterns NestJS et de l'architecture hexagonale",
        "En cours — Pratique des tests d'intégration sur API",
      ],
    },
    relatedProjectIds: ["template-monorepo", "angularjs-angular18-migration"],
  },
  {
    id: "dx-improvement",
    name: "Expérience développeur",
    category: "technique",
    level: 82,
    shortDescription: "Rendre le travail technique plus fluide pour les développeurs.",
    definition:
      "L'expérience développeur regroupe tout ce qui permet à une équipe d'avancer sans friction : conventions, outillage, documentation, structure du code, automatisation et qualité des messages d'erreur. Chez Affluences depuis novembre 2024, cela se traduit par des refactorings réguliers, un alignement des règles ESLint/Prettier et une migration progressive vers les signaux Angular ; sur Fondations, par un monorepo Turborepo/NestJS/Next.js/Docker Compose complet. Le sujet gagne en visibilité avec la multiplication des outils et des assistants de code : le DX n'est plus un confort, c'est un levier de qualité et d'attractivité pour les équipes.",
    improvement:
      "Mieux mesurer l'impact réel des améliorations de DX et documenter les décisions d'architecture.",
    anecdotes: [
      {
        title: "Un socle qui supprime les décisions répétitives",
        body: "J'ai construit un monorepo qui rassemble Docker, authentification, contrats typés, packages partagés et conventions communes. L'objectif était de ne plus repartir de zéro à chaque projet.",
        result:
          "Le temps de démarrage est passé de plusieurs jours à quelques heures, avec une base cohérente dès le premier commit.",
        valueAdded:
          "J'ai transformé des choix dispersés en une fondation réutilisable, documentée et testable.",
        projectId: "template-monorepo",
      },
      {
        title: "Laisser le code plus propre qu'à l'arrivée",
        body: "Sur l'administration d'un produit existant, une zone touchée pour une correction mineure accumulait des règles de lint désactivées et des composants dupliqués. J'ai profité de l'intervention pour réaligner les règles, fusionner les doublons et documenter le pattern retenu.",
        result:
          "La zone modifiée est sortie plus propre, et la fonctionnalité suivante s'y est intégrée sans rouvrir les mêmes questions.",
        valueAdded:
          "J'ai installé un réflexe d'amélioration continue plutôt qu'une accumulation de dette silencieuse.",
        projectId: "admin-continuous-refactor",
      },
    ],
    selfCritique: {
      mastery:
        "Très bonne intuition sur ce qui ralentit un développeur au quotidien : démarrage, build, conventions, lisibilité.",
      margin:
        "Ma marge de progression porte sur la mesure : je sais souvent ce qui est pénible, mais je quantifie encore peu le gain réel. Le DX est aussi très dépendant du contexte humain : une convention excellente sur un projet peut être contre-productive dans une équipe qui ne la partage pas.",
      contextualization:
        "Sur un projet individuel, j'optimise fortement l'outillage ; en équipe, je privilégie les changements progressifs et adoptés plutôt que les révolutions techniques.",
      priority:
        "Sujet central dans ma manière de travailler, au croisement du code, de l'infrastructure et de la pédagogie.",
      acquisitionSpeed:
        "Progression rapide grâce à mes projets personnels, qui me servent de laboratoire pour tester des outils avant de les proposer.",
      advice:
        "Le bon DX est invisible : on ne le remarque que lorsqu'il manque. Je commence par supprimer une friction observée — un démarrage manuel, une erreur muette — plutôt que d'ajouter un outil parce qu'il est populaire.",
    },
    evolution: {
      targetLevel:
        "Construire des bases prêtes à démarrer vite, avec des décisions d'architecture documentées et un impact mesurable sur le temps d'intégration.",
      trainings: [
        "En cours — Approfondissement des patterns de monorepo",
        "Terminé — Pratique de la documentation d'architecture et des décisions techniques",
      ],
    },
    relatedProjectIds: [
      "template-monorepo",
      "admin-continuous-refactor",
      "self-hosted-deployment-platform",
    ],
  },
  {
    id: "docker-compose",
    name: "Docker & environnements reproductibles",
    category: "technique",
    level: 79,
    shortDescription: "Rendre les environnements reproductibles et simples à lancer.",
    definition:
      "Docker et Compose me servent à décrire un environnement plutôt qu'à le reconstruire à la main sur chaque machine : services applicatifs, base de données, reverse proxy et dépendances. Sur Fondations, Docker Compose démarre le front, l'API et les services en une commande ; sur Amarrage, je pratique Docker Swarm, Traefik et PostgreSQL multi-nœuds. En contexte professionnel, cette compétence évite les divergences entre postes et facilite l'intégration ; sur mes projets, elle permet de reproduire une plateforme complète localement. Le sujet revient au premier plan avec la volonté de reprendre la main sur l'infrastructure : auto-hébergement, déploiements reproductibles et maîtrise des données redeviennent des critères de choix.",
    improvement:
      "Approfondir l'orchestration multi-services et la gestion des secrets en environnement conteneurisé.",
    anecdotes: [
      {
        title: "Un démarrage en une commande",
        body: "Le socle de démarrage lance le front, l'API et les services utiles via Docker Compose, avec une configuration commune.",
        result:
          "Un nouveau développeur peut reprendre le projet sur une machine neuve sans installation manuelle.",
        valueAdded:
          "J'ai supprimé la dépendance à des outils installés à la main et réduit les écarts entre environnements.",
        projectId: "template-monorepo",
      },
      {
        title: "Penser l'orchestration d'une plateforme",
        body: "Sur ma plateforme de déploiement auto-hébergée, un service qui démarrait avant la base globale provoquait des échecs au redémarrage du cluster. J'ai revu l'ordre de démarrage, rendu les dépendances explicites et ajouté des codes de sortie lisibles pour que l'orchestrateur sache quand réessayer.",
        result:
          "La plateforme redémarre dans un ordre prévisible, et une panne de dépendance devient un échec explicite au lieu d'un service bloqué.",
        valueAdded:
          "Docker m'aide à garder un projet portable et à rendre les déploiements reproductibles, y compris quand plusieurs nœuds entrent en jeu.",
        projectId: "self-hosted-deployment-platform",
      },
    ],
    selfCritique: {
      mastery:
        "Bonne maîtrise pratique : images, volumes, réseaux, Compose et orchestration locale.",
      margin:
        "Je dois progresser sur les sujets de production : gestion des secrets, montée en charge, supervision et stratégies de sauvegarde. Ma compétence est solide pour reproduire un environnement, plus fragile sur l'exploitation à long terme.",
      contextualization:
        "En local, je privilégie la simplicité et la vitesse de démarrage ; en production, la robustesse, la sécurité et l'observabilité deviennent prioritaires.",
      priority:
        "Très utile pour garder des projets reproductibles et pour comprendre les couches d'infrastructure.",
      acquisitionSpeed:
        "Progression régulière, accélérée par le projet de plateforme auto-hébergée.",
      advice:
        "Un Compose minimal qui démarre vaut mieux qu'une orchestration complète qui ne se lance pas. J'ajoute des services seulement quand ils apportent un confort mesurable, et je documente l'ordre de démarrage avant de multiplier les conteneurs.",
    },
    evolution: {
      targetLevel:
        "Maîtriser l'orchestration de services en production, avec supervision, secrets et procédures de reprise.",
      trainings: [
        "En cours — Approfondissement de l'orchestration locale et multi-nœuds",
        "Prévu — Pratique de la sécurité des environnements conteneurisés",
      ],
    },
    relatedProjectIds: ["template-monorepo", "self-hosted-deployment-platform"],
  },
  {
    id: "curiosity-learning",
    name: "Curiosité",
    category: "humaine",
    level: 92,
    shortDescription: "Apprendre en autonomie et aller chercher l'information soi-même.",
    definition:
      "La curiosité, dans mon travail, consiste à comprendre un sujet avant de l'utiliser : lire la documentation, comparer les approches, tester des hypothèses et accepter de revenir sur une conviction. Chez Affluences depuis novembre 2024, cela m'a demandé de comprendre le legacy AngularJS et les règles métier d'affluence avant la migration vers Angular 18 ; sur Amarrage, j'ai appris Docker Swarm, Traefik et oRPC par la pratique. Dans un métier où les outils et les pratiques évoluent vite — frameworks, infrastructures, assistants de code — elle conditionne la capacité à rester utile. Elle doit néanmoins rester cadrée par un objectif, sinon elle devient de la dispersion.",
    improvement: "Structurer davantage ma veille et mes apprentissages pour éviter la dispersion.",
    anecdotes: [
      {
        title: "Apprendre un domaine en construisant",
        body: "Ma plateforme de déploiement auto-hébergée m'a obligé à apprendre des sujets que je n'avais pas pratiqués en entreprise : orchestration multi-nœuds, protocoles de coordination, reverse proxy et sécurité des déploiements.",
        result: "J'ai pu transformer un ensemble de concepts en un socle fonctionnel et documenté.",
        valueAdded:
          "J'ai appris par la pratique, en acceptant de passer par des étapes d'essai et de correction.",
        projectId: "self-hosted-deployment-platform",
      },
      {
        title: "Tester avant d'adopter",
        body: "Avant d'intégrer un outil à mon socle, j'ai comparé deux solutions d'orchestration sur des critères concrets : coût de configuration, compatibilité avec l'existant et maintenance à prévoir. Le premier essai a révélé une dépendance trop lourde, et je suis revenu à une option plus simple.",
        result:
          "Les choix techniques de mes projets sont plus cohérents et plus simples à défendre.",
        valueAdded:
          "Je limite les dépendances adoptées par effet de mode et je privilégie celles qui apportent un gain concret.",
        projectId: "template-monorepo",
      },
    ],
    selfCritique: {
      mastery:
        "C'est probablement ma compétence la plus naturelle : j'apprends vite et j'aime comprendre le fond.",
      margin:
        "Ma marge de progression est l'organisation : la curiosité peut devenir une fuite en avant si elle n'est pas reliée à un livrable. J'ai encore tendance à ouvrir plusieurs sujets en parallèle.",
      contextualization:
        "Dans un contexte d'exploration, je laisse une grande place à l'expérimentation ; dans un contexte de production, je la canalise vers des choix vérifiés et documentés.",
      priority:
        "Elle alimente toutes les autres compétences et explique une bonne partie de ma progression technique.",
      acquisitionSpeed: "Rapide lorsque le sujet me passionne ou qu'il résout un problème concret.",
      advice:
        "Explorer sans conclure revient à ne rien apprendre. Je termine désormais chaque exploration par une trace écrite ou un petit livrable, même imparfait, pour transformer la curiosité en compétence réutilisable.",
    },
    evolution: {
      targetLevel:
        "Mieux organiser ma veille et mes apprentissages, avec des objectifs et des restitutions régulières.",
      trainings: [
        "En cours — Structuration de ma recherche personnelle et de ma veille",
        "Terminé — Pratique de la documentation comme support d'apprentissage",
      ],
    },
    relatedProjectIds: [
      "template-monorepo",
      "self-hosted-deployment-platform",
      "angularjs-angular18-migration",
    ],
  },
  {
    id: "problem-solving",
    name: "Résolution de problèmes",
    category: "humaine",
    level: 87,
    shortDescription: "Chercher la cause réelle avant de corriger le symptôme.",
    definition:
      "Résoudre un problème, c'est d'abord accepter de le comprendre : reproduire, isoler, formuler une hypothèse, puis choisir la correction la plus simple. Chez Affluences depuis novembre 2024, j'ai choisi une migration progressive d'AngularJS vers Angular 18 plutôt qu'une réécriture complète, et tracé une régression récurrente jusqu'à une règle de lint désactivée. Cette compétence reste centrale dans un métier où les incidents sont de plus en plus distribués — services tiers, files d'attente, environnements conteneurisés — et où un symptôme visible peut cacher une cause située plusieurs couches plus bas. Elle demande de résister à la tentation du correctif rapide, qui soulage sur le moment mais déplace souvent le problème.",
    improvement:
      "Arbitrer plus vite entre une correction immédiate et une correction structurelle.",
    anecdotes: [
      {
        title: "Découper une migration trop lourde",
        body: "Face à un monolithe AngularJS difficile à moderniser, la solution évidente était de tout réécrire. J'ai plutôt identifié les zones prioritaires et proposé une migration progressive, avec un BFF pour stabiliser les échanges.",
        result:
          "Le produit a continué à fonctionner pendant la transition et l'équipe a pu avancer par petits pas.",
        valueAdded: "J'ai transformé un problème massif en une suite de décisions soutenables.",
        projectId: "angularjs-angular18-migration",
      },
      {
        title: "Choisir les bons points d'entrée",
        body: "Sur une base ancienne, une régression revenait régulièrement sans cause évidente. Plutôt que de corriger l'écran à chaque fois, j'ai tracé le flux jusqu'à une règle de lint désactivée qui masquait un état non initialisé, puis j'ai corrigé la règle et la zone concernée.",
        result:
          "Les zones critiques sont améliorées sans bloquer la livraison ni déclencher de régression majeure.",
        valueAdded:
          "J'aide l'équipe à prioriser l'effort technique au lieu d'accumuler des refactorings isolés.",
        projectId: "admin-continuous-refactor",
      },
    ],
    selfCritique: {
      mastery:
        "Bonne maîtrise, avec un vrai goût pour le diagnostic technique et la décomposition des problèmes.",
      margin:
        "Je peux encore progresser sur la vitesse d'arbitrage et sur l'acceptation de solutions imparfaites mais suffisantes. Ma compétence est plus solide sur les problèmes techniques que sur les situations humaines ambiguës.",
      contextualization:
        "Sous forte contrainte de délai, je privilégie un correctif maîtrisé et documenté ; sur un sujet structurant, je prends le temps d'aller à la cause racine.",
      priority:
        "Structurante dans mes projets les plus complexes et très liée à ma capacité d'adaptation.",
      acquisitionSpeed:
        "Progression continue, nourrie par les migrations longues et les projets personnels.",
      advice:
        "Je me demande maintenant ce que le correctif coûtera dans six mois. Un correctif qui revient toutes les deux semaines n'est pas une correction, c'est un symptôme non traité.",
    },
    evolution: {
      targetLevel:
        "Renforcer ma capacité à arbitrer vite et proprement entre correction immédiate et correction structurelle.",
      trainings: [
        "Terminé — Pratique des migrations longues et des refactorings progressifs",
        "En cours — Approfondissement du diagnostic d'incidents en production",
      ],
    },
    relatedProjectIds: [
      "angularjs-angular18-migration",
      "admin-analysis-page",
      "admin-continuous-refactor",
      "self-hosted-deployment-platform",
    ],
  },
  {
    id: "adaptability-flexibility",
    name: "Adaptabilité",
    category: "humaine",
    level: 86,
    shortDescription: "S'ajuster vite sans perdre le cap.",
    definition:
      "L'adaptabilité consiste à changer de contexte, de stack ou de contrainte sans perdre le fil du projet. En alternance chez Sitel Group en 2022–2023, j'ai travaillé sur les API Facebook, Twitter et Twilio, puis chez Affluences depuis novembre 2024 sur la migration AngularJS → Angular 18, en parallèle de projets personnels qui couvrent front, API et infrastructure. Le contexte actuel l'accentue : les stacks se renouvellent vite, les projets changent de périmètre et les outils d'assistance modifient les habitudes de travail. Elle ne signifie pas accepter n'importe quelle direction : elle doit rester guidée par une compréhension claire de l'objectif.",
    improvement:
      "Mieux expliciter mes critères d'adaptation pour éviter de donner l'impression d'accepter toutes les directions.",
    anecdotes: [
      {
        title: "Accompagner une migration sans repartir de zéro",
        body: "J'ai travaillé sur une migration qui demandait d'accepter l'existant tout en poussant vers une base plus moderne, avec deux écosystèmes qui cohabitent pendant plusieurs mois.",
        result: "Le projet a pu évoluer sans réécriture complète et sans arrêt de service.",
        valueAdded: "J'ai maintenu un équilibre entre respect du legacy et évolution progressive.",
        projectId: "angularjs-angular18-migration",
      },
      {
        title: "Changer de contexte technique",
        body: "Mes projets personnels m'ont fait passer d'un front React/Next à une API NestJS, puis à des sujets d'infrastructure et d'orchestration de services. Sur la plateforme de déploiement, il a fallu accepter de travailler sur des protocoles et une sécurité que je n'avais jamais pratiqués en entreprise.",
        result: "Je peux aborder un nouveau domaine sans attendre une formation descendante.",
        valueAdded:
          "Je réduis le temps d'adaptation quand un projet change de périmètre ou de technologie.",
        projectId: "self-hosted-deployment-platform",
      },
    ],
    selfCritique: {
      mastery:
        "Bonne maîtrise : je m'adapte vite aux projets, aux contraintes et aux changements de priorités.",
      margin:
        "Ma marge de progression porte sur le cadrage : trop d'adaptabilité peut diluer les décisions. Je dois mieux distinguer ce qui relève d'un compromis temporaire et ce qui remet en cause l'objectif.",
      contextualization:
        "Dans une phase d'exploration, je m'adapte volontiers ; dans une phase de stabilisation, je défends davantage les choix structurants.",
      priority:
        "Très utile dans les équipes qui bougent beaucoup et dans les environnements techniques hétérogènes.",
      acquisitionSpeed:
        "Progression rapide grâce à la diversité des contextes rencontrés, en entreprise comme en projet personnel.",
      advice:
        "L'adaptabilité n'est utile que si elle reste lisible. Je nomme désormais ce qui est négociable, ce qui ne l'est pas, et je documente les compromis temporaires pour qu'ils ne deviennent pas des décisions par défaut.",
    },
    evolution: {
      targetLevel:
        "Être encore plus à l'aise dans des contextes hybrides, en sachant expliciter mes critères d'arbitrage.",
      trainings: [
        "Terminé — Pratique des migrations progressives",
        "En cours — Travail sur la communication des décisions techniques",
      ],
    },
    relatedProjectIds: [
      "template-monorepo",
      "angularjs-angular18-migration",
      "admin-continuous-refactor",
      "self-hosted-deployment-platform",
    ],
  },
  {
    id: "communication-listening",
    name: "Communication",
    category: "humaine",
    level: 83,
    shortDescription: "Faire circuler l'information sans perdre le sens.",
    definition:
      "Communiquer, dans un contexte technique, c'est comprendre une demande, la reformuler et restituer une solution sans la déformer. Chez Affluences depuis novembre 2024, cela passe par des échanges avec les équipes métier pour la page d'analyse d'affluence ; chez Sitel Group en 2020, par le support et la formation d'utilisateurs non techniques ; sur Amarrage, par la documentation Fumadocs. Dans un contexte où les équipes sont souvent distribuées et où les échanges passent de plus en plus par l'écrit et les outils collaboratifs, la communication n'est pas un supplément : elle conditionne la qualité de l'intégration et la confiance dans les choix techniques.",
    improvement: "Vulgariser plus rapidement et produire des restitutions plus courtes.",
    anecdotes: [
      {
        title: "Traduire un besoin métier en interface",
        body: "La refonte d'une page d'analyse m'a demandé d'écouter les besoins des équipes métier, de clarifier les indicateurs utiles et de les traduire en hiérarchie visuelle.",
        result:
          "Les utilisateurs ont gagné en lisibilité et les échanges suivants se sont appuyés sur un vocabulaire partagé.",
        valueAdded:
          "J'ai transformé une demande fonctionnelle complexe en interface compréhensible.",
        projectId: "admin-analysis-page",
      },
      {
        title: "Écrire les décisions avant de coder",
        body: "Sur ma plateforme de déploiement, deux choix d'architecture se contredisaient dans les notes. J'ai repris la documentation du monorepo, écrit une décision explicite pour chaque option et supprimé les passages devenus faux avant de poursuivre l'implémentation.",
        result:
          "Le projet reste compréhensible et les décisions sont défendables plutôt qu'implicites.",
        valueAdded: "J'utilise l'écrit pour stabiliser le contexte et éviter les malentendus.",
        projectId: "self-hosted-deployment-platform",
      },
    ],
    selfCritique: {
      mastery:
        "Bonne maîtrise, surtout quand il faut clarifier un sujet technique ou reformuler un besoin métier.",
      margin:
        "Je dois progresser sur la concision et sur la communication en situation de désaccord. Ma compétence est plus solide sur l'écrit structuré que sur l'oral improvisé face à un public non technique.",
      contextualization:
        "Avec des développeurs, je peux entrer dans le détail technique ; avec des utilisateurs métier, je privilégie les exemples et les conséquences concrètes.",
      priority:
        "Essentielle dans les projets collectifs, car une bonne solution mal comprise finit mal utilisée.",
      acquisitionSpeed:
        "Progression régulière, nourrie par les échanges métier et la documentation de mes projets.",
      advice:
        "Une explication utile part de ce que l'autre doit comprendre ou décider, pas de ce que je veux démontrer. Je réduis désormais mes restitutions à la décision, à ses raisons et à son coût.",
    },
    evolution: {
      targetLevel:
        "Mieux vulgariser mes choix techniques et produire des restitutions courtes, utiles et partageables.",
      trainings: [
        "En cours — Travail de restitutions plus courtes et orales",
        "Terminé — Pratique de l'écriture de documentation d'architecture",
      ],
    },
    relatedProjectIds: [
      "angularjs-angular18-migration",
      "admin-analysis-page",
      "admin-continuous-refactor",
      "self-hosted-deployment-platform",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "template-monorepo",
    name: "Fondations",
    shortDescription:
      "Un monorepo de départ pour lancer vite des projets web, API et SaaS avec des conventions communes.",
    presentation:
      "Ce socle est né d'un constat répété : sur chaque nouveau projet, je reconstruisais les mêmes fondations. J'ai donc rassemblé dans un monorepo cohérent tout ce qui manque au démarrage : une API NestJS, un front Next.js, des packages partagés pour la configuration, l'UI et les utilitaires, une authentification centralisée et une orchestration Docker pour garantir un environnement reproductible.",
    objectives:
      "L'objectif était double : gagner du temps sur les nouveaux projets et imposer une architecture claire dès le premier commit. Le contexte était celui de projets personnels et de prototypes, où la dispersion technique coûte plus cher que l'absence d'outil. L'enjeu consistait à rester générique sans devenir une usine à gaz, pour que le socle serve les projets au lieu de les ralentir.",
    risks:
      "Le risque principal est la sur-ingénierie : un socle qui accumule des packages et des conventions finit par ralentir au lieu d'accélérer. J'ai volontairement limité les abstractions aux répétitions réellement observées et gardé la possibilité de retirer une brique.",
    actors:
      "Le projet est mené en autonomie, sans commanditaire : je suis à la fois le concepteur et le premier utilisateur. Les choix sont confrontés aux besoins réels de mes autres projets — la plateforme de déploiement et les prototypes qui en dépendent — et aux retours que je recueille en entreprise sur les conventions d'équipe. Les mainteneurs des outils open-source utilisés (Turborepo, NestJS, Next.js, Docker) fournissent la documentation et les correctifs qui orientent les décisions.",
    steps: [
      "J'ai mis en place Turborepo et structuré les packages de configuration, UI et utilitaires",
      "J'ai créé une API NestJS avec authentification et contrats typés partagés",
      "J'ai configuré le front Next.js avec Tailwind et des composants réutilisables",
      "J'ai branché Docker et Docker Compose pour l'orchestration locale",
      "J'ai documenté les conventions, les décisions et les scripts de démarrage",
    ],
    results:
      "**Pour moi :** J'ai gagné un cadre de travail stable : le temps de démarrage est passé de plusieurs jours à quelques heures, les contrats circulent du front jusqu'à l'API sans traduction manuelle et les refactorings sont plus prévisibles. Il n'y avait pas de commanditaire : le projet est personnel et je suis le seul bénéficiaire direct. Le gain principal est de pouvoir consacrer le temps au produit plutôt qu'aux fondations.\n\n**Pour l'organisation / le projet :** Le socle sert de base à plusieurs projets personnels et réduit le temps consacré aux fondations au profit du produit. Les conventions documentées rendent chaque nouveau dépôt immédiatement lisible.",
    aftermath:
      "**Immédiat :** Le socle est devenu ma base par défaut pour tout nouveau projet, avec un démarrage en quelques commandes et une structure déjà cohérente.\n\n**À distance :** Il a servi de laboratoire pour tester des outils et des architectures avant de les réutiliser ailleurs, notamment sur la plateforme de déploiement.\n\n**Aujourd'hui :** J'ajoute une brique lorsqu'un motif récurrent apparaît et je retire ce qui ne sert plus ; le socle reste vivant plutôt que figé.",
    critique:
      "**Limites :** La base reste encore trop implicite : les décisions d'architecture mériteraient d'être documentées plus systématiquement et certains packages gagneraient à devenir de véritables librairies internes. Ma faiblesse assumée est d'avoir longtemps privilégié l'ajout de briques à la suppression de celles qui ne servaient plus.\n\n**Mon apport :** J'ai transformé une accumulation de choix personnels en une fondation cohérente, utilisable dès le premier commit.\n\n**Enseignement :** Un socle doit être jugé à la vitesse à laquelle il permet de livrer, pas au nombre de briques qu'il contient.",
    relatedSkillIds: [
      "typescript-javascript",
      "api-integration-development",
      "nest-development",
      "dx-improvement",
      "docker-compose",
      "curiosity-learning",
      "adaptability-flexibility",
    ],
    cover: "/project-covers/template-monorepo.png",
  },
  {
    id: "angularjs-angular18-migration",
    name: "Passerelle",
    shortDescription:
      "Reprise progressive d'une grosse application legacy vers une base Angular plus moderne.",
    presentation:
      "Ce projet concerne la modernisation d'une application métier écrite en AngularJS, devenue difficile à maintenir et à faire évoluer. Plutôt qu'une réécriture complète, j'ai participé à une approche progressive : construire un BFF NestJS pour centraliser la logique serveur, migrer zone par zone vers Angular 18, et maintenir les deux mondes cohabitants pendant la transition.",
    objectives:
      "L'objectif était de sortir d'une base AngularJS vieillissante tout en garantissant la continuité du service. Le contexte était celui d'un produit utilisé au quotidien par des équipes métier, avec des fonctionnalités à continuer de livrer pendant la migration. L'enjeu consistait à moderniser sans casser, en gardant le produit utilisable à chaque étape.",
    risks:
      "Le risque principal était double : casser des usages existants pendant la cohabitation des deux frameworks, et immobiliser l'équipe dans une migration sans fin. J'ai contribué à réduire ce risque en avançant par zones prioritaires et en stabilisant les échanges via un BFF.",
    actors:
      "J'ai travaillé au sein de l'équipe produit, en lien avec les développeurs front et back, les personnes en charge des tests et les utilisateurs métier qui validaient les écrans. La migration a demandé des arbitrages réguliers entre l'équipe technique et les besoins du produit.",
    steps: [
      "J'ai analysé l'existant et identifié les zones prioritaires",
      "J'ai construit le BFF NestJS pour centraliser les appels API",
      "J'ai mis en place Angular 18 en parallèle d'AngularJS",
      "J'ai migré progressivement les composants et services",
      "J'ai refondu l'authentification et harmonisé les règles de code",
    ],
    results:
      "**Pour moi :** J'ai appris à conduire une migration progressive de bout en bout : analyse de l'existant, BFF, cohabitation de deux versions du framework et arbitrages réguliers. J'ai gagné en confiance sur les bases legacy et sur la conduite du changement technique.\n\n**Pour l'organisation / le projet :** Le produit a continué à livrer des fonctionnalités pendant la transition, sans arrêt de production. Le code est plus cohérent, mieux typé et plus simple à faire évoluer, et l'équipe a gagné en confiance pour toucher des zones auparavant considérées comme critiques.",
    aftermath:
      "**Immédiat :** La migration a permis de sortir d'AngularJS sans arrêt de production et d'installer un BFF comme point d'entrée serveur unique.\n\n**À distance :** Ce chantier a installé des réflexes de migration progressive et de code plus propre dans l'équipe.\n\n**Aujourd'hui :** Les zones migrées servent de référence pour les évolutions suivantes, et la cohabitation des deux frameworks n'est plus vécue comme une fatalité.",
    critique:
      "**Limites :** Une migration de cette taille demande de la patience et accepte des compromis temporaires. Certaines zones de transition auraient pu être simplifiées plus tôt et la cohabitation a duré plus longtemps que prévu. Ma faiblesse assumée est d'avoir accepté trop longtemps ces zones par souci de ne pas ralentir la livraison.\n\n**Mon apport :** J'ai proposé une trajectoire réaliste plutôt qu'une réécriture risquée, et j'ai tenu la continuité du produit pendant la transition.\n\n**Enseignement :** La valeur d'une migration se mesure à la continuité du produit, pas à la pureté de la cible.",
    relatedSkillIds: [
      "typescript-javascript",
      "api-integration-development",
      "angular-development",
      "nest-development",
      "curiosity-learning",
      "problem-solving",
      "adaptability-flexibility",
      "communication-listening",
    ],
    cover: "/project-covers/angularjs-angular18-migration.png",
  },
  {
    id: "admin-analysis-page",
    name: "Prisme",
    shortDescription:
      "Refonte d'une page d'analyse pour comparer des périodes de fréquentation sans surcharger l'interface.",
    presentation:
      "Cette page d'administration permet aux équipes métier de visualiser et de comparer des données d'affluence entre différentes périodes. L'ancienne version était dense, peu lisible et rendait les comparaisons laborieuses. J'ai repensé l'interface pour hiérarchiser l'information, simplifier les comparaisons et rendre les tendances immédiatement lisibles, tout en conservant l'ensemble des données exploitables.",
    objectives:
      "L'objectif était de rendre l'analyse plus moderne, plus lisible et plus utile pour les équipes métier. Le contexte était celui d'un outil utilisé régulièrement, avec des utilisateurs qui connaissaient les données mais perdaient du temps à les comparer. L'enjeu consistait à transformer des données brutes en information exploitable sans perdre en précision.",
    risks:
      "Le risque était de sacrifier de l'information utile au nom de la lisibilité, ou d'imposer une nouvelle organisation sans comprendre les habitudes des utilisateurs. J'ai limité ce risque en partant de leurs retours et en conservant les données détaillées derrière une hiérarchie plus claire.",
    actors:
      "J'ai travaillé avec les équipes métier qui utilisaient la page, les développeurs en charge de l'administration et les personnes qui maintenaient les API de données. Les retours utilisateurs ont servi de fil conducteur pour arbitrer entre densité et clarté.",
    steps: [
      "J'ai audité l'existant et collecté les retours utilisateurs",
      "J'ai refondu la hiérarchie visuelle et les composants",
      "J'ai mis en place la comparaison entre périodes",
      "J'ai optimisé les performances et les requêtes API",
      "J'ai testé avec les utilisateurs et ajusté l'UX",
    ],
    results:
      "**Pour moi :** J'ai appris à traduire un besoin métier en hiérarchie visuelle et à arbitrer entre densité et lisibilité sans perdre l'information utile.\n\n**Pour l'organisation / le projet :** La page est utilisée quotidiennement par les équipes métier. Les comparaisons de périodes se font en quelques clics et les tendances sont immédiatement visibles, avec des retours positifs sur la lisibilité.",
    aftermath:
      "**Immédiat :** La page a remplacé une interface dense par une hiérarchie plus claire, et les comparaisons de périodes sont devenues une opération courante.\n\n**À distance :** Cette refonte a ouvert la voie à d'autres améliorations de l'administration et à une meilleure prise en compte des retours utilisateurs.\n\n**Aujourd'hui :** Elle reste une référence pour concevoir des écrans d'analyse sans sacrifier la précision des données.",
    critique:
      "**Limites :** Une page d'analyse doit rester sobre et aller à l'essentiel. J'aurais pu pousser plus loin l'accessibilité et les raccourcis clavier pour les utilisateurs avancés ; ma faiblesse assumée est d'avoir sous-estimé ces besoins au profit de la lisibilité visuelle.\n\n**Mon apport :** J'ai relié une contrainte métier à une structure d'interface claire, en partant des usages réels.\n\n**Enseignement :** La lisibilité n'est pas une fin en soi, elle doit servir une décision.",
    relatedSkillIds: [
      "typescript-javascript",
      "api-integration-development",
      "angular-development",
      "problem-solving",
      "communication-listening",
    ],
    cover: "/project-covers/admin-analysis-page.png",
  },
  {
    id: "admin-continuous-refactor",
    name: "Le ménage en marchant",
    shortDescription:
      "Modernisation progressive d'une base de code existante, sans bloquer la livraison.",
    presentation:
      "Ce n'est pas un projet avec une fin nette, mais une pratique continue : chaque fois que je touche une zone de code, j'essaie de la laisser plus propre qu'avant. Sur une administration existante, cela se traduit par des modernisations progressives, des migrations vers les signaux Angular, un alignement des règles de lint et un nettoyage au fil des fonctionnalités.",
    objectives:
      "L'objectif était de garder une base ancienne compatible avec les nouvelles pratiques sans accumuler de dette technique. Le contexte était celui d'un produit vivant, avec des livraisons régulières et une équipe qui ne pouvait pas suspendre son activité pour un grand chantier. L'enjeu consistait à trouver un équilibre entre livrer et maintenir la qualité.",
    risks:
      "Le risque était de transformer chaque intervention en refactoring incontrôlé, avec un effet inverse sur la livraison. J'ai limité ce risque en ciblant les zones réellement touchées et en acceptant qu'une base vivante ne soit jamais parfaite.",
    actors:
      "Le travail se fait avec l'équipe de développement, les relecteurs de code et les personnes qui testent les fonctionnalités. Concrètement, chaque refactoring passe par une revue où je défends le périmètre du changement, et les testeurs signalent les zones où la simplification a modifié un comportement. Les échanges portent autant sur les conventions que sur les priorités techniques.",
    steps: [
      "J'ai identifié les zones prioritaires à chaque intervention",
      "J'ai migré progressivement vers les signaux Angular",
      "J'ai aligné les deux outils de qualité, ESLint et Prettier",
      "J'ai nettoyé et simplifié au fil des modifications",
      "J'ai documenté les patterns et les conventions",
    ],
    results:
      "**Pour moi :** J'ai appris à améliorer une base vivante sans suspendre la livraison, en ciblant les zones réellement touchées plutôt qu'en lançant un grand chantier.\n\n**Pour l'organisation / le projet :** Le code est plus lisible, plus cohérent et plus simple à maintenir. Les nouvelles fonctionnalités s'intègrent plus naturellement et les bugs liés à la dette technique ont diminué.",
    aftermath:
      "**Immédiat :** Les zones modifiées sont sorties plus propres et les nouvelles fonctionnalités s'y sont intégrées sans rouvrir les mêmes questions.\n\n**À distance :** Le refactoring continu est devenu un réflexe d'équipe : on n'accepte plus d'ajouter du code sale sous prétexte que la zone est déjà dégradée.\n\n**Aujourd'hui :** La qualité se construit dans les petites décisions quotidiennes, avec des conventions documentées plutôt qu'un grand chantier ponctuel.",
    critique:
      "**Limites :** Si l'effort se relâche, la dette revient vite, et il faut accepter qu'une base vivante ne sera jamais parfaite. Ma faiblesse assumée est de vouloir nettoyer une zone au-delà du périmètre de la tâche, ce qui gonfle la revue et ralentit la livraison.\n\n**Mon apport :** J'ai installé une amélioration continue réaliste plutôt qu'un grand chantier ponctuel, en défendant un périmètre de changement à chaque revue.\n\n**Enseignement :** La qualité d'une base se construit dans les petites décisions quotidiennes.",
    relatedSkillIds: [
      "typescript-javascript",
      "api-integration-development",
      "angular-development",
      "dx-improvement",
      "problem-solving",
      "adaptability-flexibility",
      "communication-listening",
    ],
    cover: "/project-covers/admin-continuous-refactor.svg",
  },
  {
    id: "self-hosted-deployment-platform",
    name: "Amarrage",
    shortDescription:
      "Une PaaS maison pour déployer mes projets sur mes propres serveurs : multi-nœuds, sources Git et observabilité.",
    presentation:
      "Mon plus gros projet personnel : une plateforme de déploiement auto-hébergée, dans l'esprit d'un mini Heroku ou Vercel, qui me permet de déployer mes projets depuis mes dépôts Git sur ma propre flotte de serveurs. C'est un monorepo orchestré par Bun et Turborepo : une API NestJS qui porte la logique métier, un front Next.js, une documentation Fumadocs qui sert de source de vérité et un load-balancer dédié. Les contrats API sont définis une seule fois en oRPC dans un package partagé, et l'architecture cible repose sur Docker Swarm, Traefik et PostgreSQL.",
    objectives:
      "L'objectif est de déployer et d'opérer mes projets sans dépendre d'un service externe, tout en apprenant l'infrastructure pour de vrai : orchestration multi-serveurs, reverse proxy, sécurité des déploiements et migrations coordonnées. Le contexte est celui d'un projet personnel ambitieux, qui me sert aussi de laboratoire pour des patterns réutilisables. L'enjeu est de livrer un chemin fonctionnel de bout en bout sans me perdre dans une architecture théorique.",
    risks:
      "Le périmètre possible est quasi infini : registre d'images, CI/CD complet, fédération de flottes. Le vrai risque est de construire une plateforme impressionnante mais inutilisable. Je tiens la ligne en priorisant un déploiement fonctionnel de bout en bout avant d'élargir.",
    actors:
      "Le projet est développé en autonomie, sans commanditaire : je suis le seul développeur et le premier utilisateur. Les interactions se font avec les mainteneurs des outils open-source (Docker, Traefik, NestJS, oRPC, Bun) via leur documentation et leurs retours d'incidents, et avec mes propres projets, qui servent de premiers clients et imposent des contraintes réelles. Chaque déploiement raté devient un cas de test à corriger.",
    steps: [
      "J'ai documenté l'architecture cible : Swarm manager/worker, Traefik en ingress, PostgreSQL global et SQLite local par nœud",
      "J'ai posé le socle monorepo Bun + Turborepo avec les packages partagés : contrats oRPC, configurations, UI et utilitaires",
      "J'ai construit l'API NestJS modulaire : authentification, organisations multi-tenant et permissions RBAC",
      "J'ai écrit la séquence de démarrage progressive : assistant de configuration, initialisation du mesh, base globale, puis trafic métier",
      "J'ai coordonné les nœuds : enregistrement par phases, codes d'exit explicites et suivi des versions de schéma",
      "J'ai mis en place le pipeline de déploiement : machine à états builder/runner et sources Git multiples",
      "J'ai intégré le routage Traefik généré par l'API, les domaines et les environnements de prévisualisation",
      "J'ai ajouté un panneau Docker complet depuis l'interface : conteneurs, images, volumes, réseaux et stacks Compose",
      "J'ai agrégé les métriques hôte, conteneur et service par projet, avec une vue cluster",
    ],
    results:
      "**Pour moi :** J'ai construit une vision complète d'une plateforme : contrats typés, protocole d'initialisation, pipeline de build et coordination de plusieurs nœuds. C'est le projet qui m'a le plus fait progresser hors du cadre professionnel. Il n'y avait pas de commanditaire : le projet est personnel et sert d'abord à mes propres déploiements.\n\n**Pour l'organisation / le projet :** La fondation est solide et cohérente : les contrats typés circulent du front jusqu'à la base sans rupture, l'API démarre selon un protocole d'initialisation explicite et le pipeline de build/déploiement s'exécute derrière une machine à états observable. La documentation vit dans le monorepo, ce qui force à écrire les décisions d'architecture avant de les coder.",
    aftermath:
      "**Immédiat :** La plateforme a fourni un chemin de déploiement fonctionnel de bout en bout, avec documentation et protocole d'initialisation explicite.\n\n**À distance :** Elle est devenue ma réserve de patterns réutilisables : contrats partagés, validation aux frontières, découplage strict et documentation comme prérequis.\n\n**Aujourd'hui :** Les trois briques d'infrastructure — Docker Swarm, Traefik et PostgreSQL — servent de base aux projets suivants, et chaque déploiement nourrit les suivants.",
    critique:
      "**Limites :** Le risque permanent est de confondre architecture et livraison, et certaines fonctionnalités restent plus documentées qu'utilisées. Ma faiblesse assumée est que le périmètre technique m'attire plus que la finition produit.\n\n**Mon apport :** J'ai gardé un cap produit malgré l'ampleur technique, en refusant d'élargir le périmètre avant que le chemin principal fonctionne.\n\n**Enseignement :** Un projet d'infrastructure se juge à sa capacité à rendre les autres projets plus simples.",
    relatedSkillIds: [
      "typescript-javascript",
      "api-integration-development",
      "dx-improvement",
      "docker-compose",
      "curiosity-learning",
      "problem-solving",
      "adaptability-flexibility",
      "communication-listening",
    ],
    cover: "/project-covers/self-hosted-deployment-platform.png",
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-affluences",
    kind: "entreprise",
    period: "Nov. 2024 — aujourd'hui",
    startYear: 2024,
    endYear: 9999,
    location: "Paris Bastille",
    position: "Développeur full-stack",
    company: "Affluences",
    companyUrl: "https://www.affluences.com/",
    companyLogo: "/logos/affluences.webp",
    responsibility:
      "Développement de fonctionnalités front et back sur les outils internes d'analyse d'affluence.",
    status: "Alternant",
    missions:
      "Développement d'applications web pour l'analyse d'affluence, intégration d'API, participation aux migrations techniques et amélioration continue de l'administration.",
    missionPoints: [
      "Développement de fonctionnalités front et back sur les outils internes d'analyse",
      "Intégration d'API et stabilisation des flux de données métier",
      "Participation à la migration progressive d'une application AngularJS vers Angular 18",
      "Refactorings ciblés, alignement des conventions et amélioration de la lisibilité du code",
    ],
    difficulties:
      "La cohabitation de deux versions d'Angular et la densité des règles métier rendaient chaque évolution risquée ; il fallait comprendre l'existant avant de le modifier.",
    learnings:
      "J'ai appris à travailler dans une base vivante, à négocier le périmètre d'un refactoring et à relier une donnée métier à une décision d'interface.",
    wouldDoDifferently:
      "J'aurais documenté plus tôt les conventions de migration et les zones de transition, pour éviter de les redécouvrir à chaque intervention.",
    vision:
      "Je vois Affluences comme un produit qui transforme une donnée brute en décision utile pour les équipes et les lieux accueillant du public. Cette vision m'a poussé à privilégier la lisibilité et l'utilité réelle des écrans plutôt que la démonstration technique.",
    relatedSkillIds: [
      "typescript-javascript",
      "api-integration-development",
      "angular-development",
      "dx-improvement",
      "problem-solving",
      "communication-listening",
    ],
    relatedProjectIds: [
      "admin-analysis-page",
      "admin-continuous-refactor",
      "angularjs-angular18-migration",
    ],
  },
  {
    id: "exp-sitel-dev",
    kind: "entreprise",
    period: "2022 — 2023",
    startYear: 2022,
    endYear: 2023,
    location: "Paris",
    position: "Développeur full-stack",
    company: "Sitel Group (aujourd'hui Foundever)",
    companyUrl: "https://www.foundever.com/",
    companyLogo: "/logos/foundever.jpeg",
    responsibility:
      "Intégration d'API et contribution produit sur une plateforme de gestion des canaux de communication.",
    status: "Alternant",
    missions:
      "Intégration d'API Facebook, Twitter et Twilio, développement de fonctionnalités, tests et collaboration avec les équipes produit.",
    missionPoints: [
      "Connexion de plusieurs canaux de communication à une même interface",
      "Développement et correction de fonctionnalités full-stack",
      "Participation aux tests et aux échanges avec les équipes métier",
    ],
    difficulties:
      "Chaque fournisseur avait ses limites, ses formats et ses modes d'authentification, avec peu de marge d'erreur sur les messages envoyés.",
    learnings:
      "J'ai appris à traiter une intégration comme un contrat : valider les entrées, gérer les absences et documenter les erreurs.",
    wouldDoDifferently:
      "J'aurais isolé plus tôt chaque canal derrière une interface commune, au lieu de laisser les spécificités se diffuser dans le produit.",
    vision:
      "Sitel Group m'a montré l'importance d'un produit qui agrège des canaux hétérogènes sans perdre l'utilisateur. J'y ai appris à traiter les intégrations comme des contrats à part entière, avec leurs limites et leurs erreurs.",
    relatedSkillIds: [
      "api-integration-development",
      "typescript-javascript",
      "communication-listening",
      "adaptability-flexibility",
      "curiosity-learning",
    ],
    relatedProjectIds: [],
  },
  {
    id: "exp-vas-stage",
    kind: "entreprise",
    period: "2021",
    startYear: 2021,
    endYear: 2021,
    location: "Cergy",
    position: "Développeur full-stack (stage)",
    company: "VAS",
    companyLogo: "/logos/vas.svg",
    responsibility: "Participation à un projet SaaS, de l'API REST aux échanges avec l'équipe.",
    status: "Stagiaire",
    missions:
      "Participation à un projet SaaS : API REST, bases Python et découverte de la gestion de projet.",
    missionPoints: [
      "Découverte d'un cycle produit complet, de la demande à la livraison",
      "Premiers travaux sur une API REST et une base Python",
      "Apprentissage du travail en équipe et de la reformulation des besoins",
    ],
    difficulties:
      "Le périmètre du stage était large et le vocabulaire métier nouveau ; il fallait poser des questions sans ralentir l'équipe.",
    learnings:
      "J'ai découvert un cycle produit complet et compris que la clarté du besoin détermine une grande partie du résultat.",
    wouldDoDifferently:
      "J'aurais pris des notes structurées dès le début pour reformuler les besoins avec plus de précision.",
    vision:
      "Ce stage m'a fait comprendre qu'un projet ne se résume pas au code : la clarté du besoin et la qualité des échanges déterminent une grande partie du résultat.",
    relatedSkillIds: [
      "api-integration-development",
      "problem-solving",
      "curiosity-learning",
      "communication-listening",
    ],
    relatedProjectIds: [],
  },
  {
    id: "exp-sitel-tech",
    kind: "entreprise",
    period: "2020",
    startYear: 2020,
    endYear: 2020,
    location: "Paris",
    position: "Technicien informatique",
    company: "Sitel Group (aujourd'hui Foundever)",
    companyUrl: "https://www.foundever.com/",
    companyLogo: "/logos/foundever.jpeg",
    responsibility: "Support informatique et formation des utilisateurs aux outils internes.",
    status: "Alternant",
    missions:
      "Formation aux outils et aux processus, support informatique et diagnostic des incidents du quotidien.",
    missionPoints: [
      "Accompagnement des utilisateurs dans la prise en main des outils",
      "Diagnostic et résolution d'incidents matériels et logiciels",
      "Vulgarisation des procédures auprès de publics non techniques",
    ],
    difficulties:
      "Les incidents étaient variés et les utilisateurs parfois pressés ; il fallait diagnostiquer vite sans jargon.",
    learnings:
      "J'ai appris à écouter avant de corriger et à expliquer simplement, des réflexes que j'applique encore en conception d'interface.",
    wouldDoDifferently:
      "J'aurais capitalisé les incidents récurrents dans une base de connaissances partagée, plutôt que de les traiter un par un.",
    vision:
      "Le support m'a appris à écouter avant de corriger et à expliquer simplement. C'est une expérience qui a durablement orienté ma manière de concevoir des interfaces compréhensibles.",
    relatedSkillIds: [
      "communication-listening",
      "adaptability-flexibility",
      "problem-solving",
      "curiosity-learning",
    ],
    relatedProjectIds: [],
  },
  {
    id: "form-iscod",
    kind: "formation",
    period: "2024 — 2026",
    startYear: 2024,
    endYear: 2026,
    diploma: "Master Expert en Ingénierie Logicielle",
    level: "Bac+5",
    school: "ISCOD",
    schoolUrl: "https://www.iscod.fr/",
    schoolLogo: "/logos/iscod.png",
    schoolPresentation:
      "ISCOD est une école privée qui propose des formations en alternance, avec un rythme qui articule cours et missions en entreprise.",
    pedagogy:
      "Formation en alternance orientée mise en pratique, autonomie et montée en compétences continue. L'école privilégie les projets concrets et l'articulation entre les cours et les missions en entreprise.",
  },
  {
    id: "form-licence",
    kind: "formation",
    period: "2022 — 2023",
    startYear: 2022,
    endYear: 2023,
    diploma: "Licence Informatique — option Web",
    level: "Bac+3",
    school: "Lycée Saint-Vincent — Senlis",
    schoolUrl: "https://www.lycee-stvincent.fr/",
    schoolLogo: "/logos/lycee-saint-vincent.png",
    schoolPresentation:
      "Le lycée Saint-Vincent — Senlis est un établissement privé qui propose des formations générales, technologiques et supérieures.",
    pedagogy:
      "Formation qui m'a permis d'affiner mes bases web et de relier la théorie informatique à des réalisations concrètes.",
  },
  {
    id: "form-bts",
    kind: "formation",
    period: "2020 — 2022",
    startYear: 2020,
    endYear: 2022,
    diploma: "BTS SIO",
    level: "Bac+2",
    school: "Lycée Saint-Vincent — Senlis",
    schoolUrl: "https://www.lycee-stvincent.fr/",
    schoolLogo: "/logos/lycee-saint-vincent.png",
    schoolPresentation:
      "Le lycée Saint-Vincent — Senlis est un établissement privé qui propose des formations générales, technologiques et supérieures.",
    pedagogy:
      "Base technique solide et premières habitudes de travail en informatique : algorithmique, réseaux, développement et gestion de projet.",
  },
  {
    id: "form-bac",
    kind: "formation",
    period: "2017 — 2020",
    startYear: 2017,
    endYear: 2020,
    diploma: "Bac STI2D",
    level: "Bac",
    school: "Lycée Jean Monnet — Crépy-en-Valois",
    schoolUrl: "https://lgt-jean-monnet-crepy-en-valois.60.ac-amiens.fr/",
    schoolLogo: "/logos/lycee-jean-monnet.jpg",
    schoolPresentation:
      "Le lycée Jean Monnet — Crépy-en-Valois est un lycée public qui propose des formations générales et technologiques, dont la filière STI2D.",
    pedagogy:
      "Une formation qui m'a donné le goût des systèmes techniques et de la compréhension du fonctionnement des objets et des infrastructures.",
  },
];
