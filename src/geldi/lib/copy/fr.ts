/**
 * Tous les textes français de la page de Geldi (funfit.ai/geldi/fr). Même forme que copy/en.ts :
 * TypeScript signale toute ligne qui manque d'un côté. BROUILLON : les lignes VERIFY doivent être
 * validées par Geldi et son manager. On tutoie le visiteur sur la page ; les CGV vouvoient.
 */
import { code, partners, plan as planFacts, site } from "../shared";
import type { Copy } from "./en";

const planName = "The Blueprint"; // le titre du PDF, en anglais comme le livre
/** "-15 %" (espace insécable avant %, comme en typographie française). */
const off = (percent: number) => `-${percent} %`;

export const fr: Copy = {
  lang: "fr",
  numberLocale: "fr-FR",
  ogLocale: "fr_FR",
  stripeLocale: "fr",
  newTab: " (ouvre un nouvel onglet)",
  off,
  currency: "USD",

  meta: {
    title: planFacts.ready
      ? `${site.name} — ${planName} sur FunFit`
      : `${site.name} sur FunFit — programme d'entraînement bientôt disponible`,
    description: `${site.name}, bodybuilder albanais de 16 ans basé en France et coach sur l'app FunFit. Son programme d'entraînement arrive bientôt. Le code ${code.value} donne ${off(partners.youngla.percent)} chez YoungLA et ${off(partners.funfit.percent)} sur FunFit.`,
    keywords: ["Geldi Zhara", "geldizhara", "programme musculation", "bodybuilding", "FunFit", "code GELDI"],
    ogAlt: `${site.name} sur FunFit : programme d'entraînement, parcours et code ${code.value}`,
  },

  location: "Albanais · basé en France",

  langSwitch: { label: "EN", name: "English", aria: "Read this page in English" },

  nav: {
    skip: "Aller au contenu",
    backToTop: `${site.name}, retour en haut`,
    onFunfit: "sur FunFit",
    primary: "Principal",
    mobile: "Mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    links: [
      { label: "Le programme", href: "#plan" },
      { label: "Parcours", href: "#journey" },
      { label: "Galerie", href: "#gallery" },
      { label: `Code ${code.value}`, href: "#partners" },
    ],
  },

  mainCta: planFacts.ready ? { label: `Obtenir ${planName}`, href: "#plan" } : { label: "Me prévenir", href: "#waitlist" },

  hero: {
    headline: ["Objectif", "pro."],
    headlineOutline: "16 ans.",
    sub: "Moi, c'est Geldi Zhara : 16 ans, Albanais, je m'entraîne en France. J'ai commencé la muscu il y a environ deux ans avec un seul objectif, passer pro, et je partage tout le parcours depuis. Aujourd'hui, je mets ma façon de m'entraîner dans un programme que tu peux suivre.",
    secondaryCta: { label: "Lire mon parcours", href: "#journey" },
    pill: `Code ${code.value} · ${off(code.younglaPercent)} YoungLA`,
    card: { label: "Sur l'app FunFit", value: "Entraîne-toi avec moi" }, // VERIFY : profil coach de Geldi en ligne dans FunFit
    photoAlt: "Geldi Zhara en débardeur noir, en pleine séance à la salle",
    photoPlaceholder: "Photo à venir",
  },

  statsLabel: "Chiffres clés",
  stats: [
    { value: "180K+", label: "Abonnés sur Instagram, TikTok et YouTube" },
    { value: "5,5M+", label: "J'aime sur TikTok" },
    { value: "16", label: "Ans" },
    { value: "FunFit", label: "Coach sur l'app" },
  ],

  marquee: {
    items: [
      planFacts.ready ? `${planName} · disponible` : "Programme d'entraînement · bientôt",
      `Code ${code.value} · ${off(code.younglaPercent)} YoungLA`,
      `Code ${code.value} · ${off(partners.funfit.percent)} FunFit`,
      "Objectif pro",
      "180K+ abonnés",
      "Zéro jour off",
      "Coach FunFit",
    ],
    play: "Relancer le défilement",
    pause: "Mettre le défilement en pause",
  },

  plan: {
    name: planName,
    tagline: "Mon guide complet",
    /** Le PDF n'existe qu'en anglais : on le dit avant l'achat. */
    lead: "Mon split sur 5 jours, comment je mange et comment je récupère, écrit pour que tu puisses le suivre dès le premier jour. Le PDF est en anglais.",
    subtitle: "Tout ce que j'ai appris en 2 ans de salle : mon split sur 5 jours, l'alimentation et la récupération.",
    coverAlt: `${planName} de ${site.name}, couverture`,
    highlights: [
      "Mon split complet sur 5 jours : chaque exercice, avec séries et répétitions",
      "Comment je mange : les bases et comment composer une assiette, sans compter les calories",
      "La récupération, les jours off et le vacuum chaque matin",
      "Mes débuts, mon père, et la route vers le pro",
    ],
    parts: [
      { number: "01", title: "Les débuts", chapters: ["Mes débuts", "Mon père", "Avant / après"] },
      { number: "02", title: "Les bases", chapters: ["Les fondations", "La nutrition", "La récupération", "Avant de t'entraîner"] },
      { number: "03", title: "Le split", chapters: ["Mon split de la semaine", "Les jours pull", "Les jours jambes", "Le jour push"] },
      { number: "04", title: "Le reste", chapters: ["Le week-end", "Abdos et vacuum", "La route vers le pro", "Merci"] },
    ],
    previews: [
      { src: "/geldi/plan/preview-contents.webp", label: "Sommaire" },
      { src: "/geldi/plan/preview-build-your-plate.webp", label: "Composer ton assiette" },
      { src: "/geldi/plan/preview-weekly-split.webp", label: "Mon split de la semaine" },
      { src: "/geldi/plan/preview-pull-day.webp", label: "Pull 1 · lundi" },
    ],
    startHere: [
      { page: "p. 13", text: "Lis d'abord « Before you train ». Une seule page, et elle compte." },
      { page: "p. 14", text: "Regarde ta semaine en un coup d'œil. Débutant ? Mêmes exercices, moins de séries, charges légères." },
      { page: "p. 08", text: "Lis les pages nutrition, puis commence par Pull 1, page 16." },
    ],
    /**
     * Case obligatoire au-dessus de chaque bouton d'achat (article L221-28 13° du Code de la
     * consommation) : demande expresse d'exécution immédiate et renoncement exprès au droit de
     * rétractation. Le texte exact est enregistré sur chaque paiement Stripe comme preuve.
     */
    withdrawalWaiver:
      "Je demande à recevoir mon téléchargement immédiatement et je renonce expressément à mon droit de rétractation de 14 jours dès qu'il m'est fourni.",
    finePrint:
      "PDF numérique en anglais, livré dès le paiement. Tu confirmes au moment de payer vouloir le recevoir tout de suite : le droit de rétractation de 14 jours prend donc fin à la livraison, et un fichier défectueux est toujours remplacé (voir les CGV). Contenu éducatif, pas un avis médical. Moins de 18 ans ? Entraîne-toi avec un parent ou un tuteur dans la boucle.",
    comingSoon: {
      badge: "Bientôt",
      teaser:
        "Comment je m'entraîne vraiment, écrit pour que tu puisses le suivre dès le premier jour. Il n'est pas encore sorti, mais tu peux être le premier sur la liste.",
      eyebrow: "Pas encore sorti",
      title: "Sois le premier.",
      body: `Laisse ton e-mail et tu seras prévenu dès sa sortie. En attendant, entraîne-toi avec moi sur FunFit et suis les séances sur ${site.handle}.`,
      cta: "Me prévenir",
    },
    offerEyebrow: "L'offre",
    outNow: "Disponible",
    inside: "Dans le programme",
    partsPages: (parts: number, pages: number) => `${parts} parties · ${pages} pages`,
    previewAlt: (label: string) => `Aperçu de ${planName} : ${label}`,
    buy: (price: string) => `Obtenir ${planName} · ${price}`,
    regularPrice: "Prix normal ",
    saveToday: (amount: string) => `${amount} USD d'économie aujourd'hui`,
    checkoutNote: "Paiement sécurisé par Stripe · Téléchargement immédiat",
    orPlanOnly: (price: string) => `ou le programme seul, ${price}`,
  },

  bundle: {
    name: `${planName} + FunFit Premium`,
    badge: "Meilleure offre",
    lead: "Mon programme plus une année complète de FunFit, l'app où je suis coach.",
    highlights: [
      `${planName} : le PDF complet, en téléchargement immédiat`,
      "1 an de FunFit Premium : scanner de repas IA, suivi des séances, coach IA et body scan",
      "Le programme t'attend aussi dans ton compte FunFit, sur mon profil", // VERIFY avec l'équipe FunFit
      "Un seul paiement. Pas d'abonnement, rien ne se renouvelle",
    ],
    withdrawalWaiver:
      "Je demande à recevoir mon téléchargement et FunFit Premium immédiatement et je renonce expressément à mon droit de rétractation de 14 jours dès qu'ils me sont fournis.",
    finePrint:
      "FunFit Premium dure 1 an à partir du jour où il se débloque dans l'app FunFit : connecte-toi avec l'e-mail utilisé pour payer. Un seul paiement, sans renouvellement.",
    buy: (price: string) => `Obtenir le pack · ${price}`,
    separately: "séparément",
    boughtSeparately: "Acheté séparément ",
    save: (amount: string) => `${amount} USD d'économie`,
    checkoutNote: "Paiement sécurisé par Stripe · ",
  },

  offer: {
    choose: "Choisis ta formule",
    bundleToggle: "Programme + app FunFit",
    bundleEyebrow: "Le programme + 1 an d'app",
    planToggle: "Programme seul",
    appIconAlt: "Icône de l'app FunFit",
    premiumYear: "1 an de Premium",
    parts: (n: number) => `${n} parties`,
    pages: (n: number) => `${n} pages`,
    plusApp: "+ app FunFit",
    secure: "Paiement sécurisé par Stripe",
    instant: "Téléchargement immédiat",
    phones: "iPhone et Android",
    pagesFormat: (pages: number, format: string) => `${format} de ${pages} pages`,
  },

  buy: {
    unavailable: "Le paiement n'a pas pu démarrer. Réessaie dans une minute.",
    consentNeeded: "Coche la case ci-dessus pour confirmer que tu veux ton téléchargement tout de suite.",
    timeout: "C'est trop long. Vérifie ta connexion et réessaie.",
    opening: "Ouverture du paiement sécurisé",
    terms: "CGV",
  },

  journey: {
    eyebrow: "L'histoire",
    title: "Mon parcours",
    photoAlt: "Geldi Zhara à l'entraînement",
    story: [
      "Je suis albanais et je vis en France. Il y a environ deux ans, j'ai commencé la muscu sans coach et sans programme, avec un seul objectif que je répète depuis le premier jour : passer pro.",
      "Alors j'ai tout filmé. Chaque séance est partie sur TikTok, Instagram et YouTube, les bons jours comme les plus durs, et les gens ont commencé à suivre. Aujourd'hui, plus de 180 000 personnes suivent l'aventure.",
      "En chemin, je me suis entraîné devant la caméra avec ImTarzan et Nassim Sahili, et j'ai rejoint FunFit comme coach pour que tu puisses t'entraîner avec moi dans l'app. Même routine qu'au premier jour : venir, s'entraîner dur, montrer les preuves.",
    ],
    quote: "Il y a deux ans, je n'avais pas de programme. Aujourd'hui, j'écris le tien.",
    timeline: [
      { year: "2024", title: "Jour 1", body: "Il commence la muscu sans coach ni programme, et lance sa chaîne YouTube pour tout filmer." },
      {
        year: "2024–25",
        title: "Chaque séance en ligne",
        body: "Chaque entraînement part sur TikTok et Instagram. 5,5 millions de j'aime plus tard, la communauté continue de grandir.",
      },
      {
        year: "2025",
        title: "Devant la caméra avec les grands noms",
        body: "Il s'entraîne devant la caméra avec ImTarzan et Nassim Sahili, deux des plus grands noms du fitness français.",
      },
      {
        year: "2026",
        title: "Coach FunFit",
        body: "Il rejoint FunFit, l'app pour suivre son alimentation et ses séances, comme coach avec qui t'entraîner.",
      },
      {
        year: "Aujourd'hui",
        title: "Le programme",
        body: "16 ans, et il met par écrit exactement comment il s'entraîne, pour que tu puisses le suivre aussi.",
      },
      { year: "Ensuite", title: "Passer pro", body: "L'objectif n'a pas changé depuis le premier jour." },
    ],
  },

  gallery: {
    eyebrow: "Devant la caméra",
    title: "Galerie",
    lead: "Shootings, jours de salle et tout le reste. Le feed, sans l'algorithme.",
    more: "Plus sur Instagram",
    follow: `Suivre ${site.firstName}`,
    photoAlt: (i: number) => `${site.name}, photo ${i}`,
    captions: [],
  },

  partners: {
    eyebrow: `Code ${code.value}`,
    title: "Partenaires & réductions",
    lead: "Les marques que j'utilise vraiment, et FunFit, l'app où je suis coach. Mes codes te font économiser sur les trois.",
    useCode: "Code",
    onInstagram: " sur Instagram",
    youngla: {
      tagline: "Vêtements",
      logoAlt: "Logo YoungLA",
      blurb: "Ce que je porte pour m'entraîner, devant la caméra et en dehors. Utilise mon code à chaque commande.",
      finePrint: "Un code par commande. Non valable pendant les promotions sur tout le site.",
      shop: "Boutique YoungLA",
    },
    funfit: {
      tagline: "App santé & fitness",
      role: `${site.firstName} est coach sur FunFit`,
      iconAlt: "Icône de l'app FunFit",
      blurb:
        "L'app où je suis coach. Prends ton repas en photo pour avoir les macros, enregistre chaque séance et entraîne-toi avec moi dans l'app. Gratuite au téléchargement ; Premium débloque tous les outils.",
      features: ["Scanner de repas IA", `Entraîne-toi avec ${site.firstName}`, "Suivi des séances", "Body scan & défis quotidiens"],
      instagramTitle: "FunFit sur Instagram",
      freeLead: "Gratuite au téléchargement. Le code",
      freeTail: (discount: string) => `donne ${discount} dans l'app.`,
    },
    extra: {
      line: (codeValue: string, discount: string) => `Bandes de coude : code ${codeValue} pour ${discount}`,
      shop: (name: string) => `Boutique ${name}`,
    },
  },

  copyCode: {
    copy: "Copier le code",
    copied: "Copié",
    selectAndCopy: (value: string) => `Sélectionne et copie ${value}`,
    copiedStatus: (value: string) => `Code ${value} copié`,
    failedStatus: "La copie a échoué, sélectionne le code à la main",
  },

  waitlist: {
    eyebrow: "Reste informé",
    title: planFacts.ready ? "Sois le premier pour la prochaine sortie." : "Sois prévenu dès sa sortie.",
    sub: planFacts.ready
      ? "Les nouveaux programmes et quelques nouvelles de temps en temps. Jamais de spam."
      : "Inscris-toi et tu seras le premier au courant quand mon programme sortira, avec quelques nouvelles de temps en temps. Jamais de spam.",
    name: "Ton prénom",
    email: "Ton e-mail",
    submit: "M'inscrire",
    sending: "Envoi",
    done: "C'est noté. Surveille ta boîte mail.",
    note: "Pas de spam, seulement l'essentiel · Dès 15 ans, ou avec l'accord d'un parent",
    tooMany: "Trop d'essais. Attends une minute.",
    tooLong: "C'est trop long. Fais plus court.",
    generic: "Un problème est survenu. Réessaie dans un instant.",
    timeout: "C'est trop long. Vérifie ta connexion et réessaie.",
  },

  footer: {
    role: "Coach sur FunFit",
    business: "Contact pro :",
    privacy: "Confidentialité",
    terms: "CGV",
    legal: "Mentions légales",
    nav: "Pied de page",
    rights: "Tous droits réservés.",
    partOf: "Une page",
    trademarks: "YoungLA et Trenzone sont des marques de leurs propriétaires respectifs.",
  },

  legal: {
    back: "Retour à l'accueil",
    updated: (date: string) => `Dernière mise à jour : ${date}`,
    date: "novembre 2026",
    termsTitle: "Conditions générales de vente",
    termsDescription: `Conditions d'achat et d'utilisation de ${planName} de ${site.name}.`,
    privacyTitle: "Politique de confidentialité",
    privacyDescription: `Comment la page de ${site.name} sur FunFit traite les données de la liste d'attente et des achats.`,
  },

  order: {
    title: "Ta commande",
    back: "Retour à l'accueil",
    problems: {
      invalid: {
        title: "Commande introuvable.",
        body: "Ce lien ne contient pas de commande valide. Utilise le lien reçu juste après le paiement, ou écris-nous depuis l'adresse utilisée pour payer et on t'enverra ton exemplaire.",
      },
      unpaid: {
        title: "Ton paiement est en cours.",
        body: "Ta banque confirme encore le paiement. Actualise cette page dans une minute et ton téléchargement sera là.",
      },
      refunded: {
        title: "Cette commande a été remboursée.",
        body: "Le téléchargement n'est plus disponible pour cette commande. Si c'est une erreur, écris-nous et on règle ça.",
      },
      unavailable: {
        title: "Téléchargements momentanément indisponibles.",
        body: "Ton achat est en sécurité. Réessaie dans quelques minutes, ou écris-nous depuis l'adresse utilisée pour payer.",
      },
    },
    refresh: "Actualiser",
    see: (product: string) => `Voir ${product}`,
    emailUs: "Nous écrire",
    emailSubject: (product: string) => `Commande ${product}`,
    confirmed: "Commande confirmée",
    test: "Achat test",
    youreIn: (firstName: string | null) => `C'est parti${firstName ? `, ${firstName}` : ""}.`,
    ready: `Ton exemplaire de ${planName} est prêt. Télécharge-le maintenant et garde-le sur ton téléphone pour l'avoir à la salle.`,
    download: `Télécharger ${planName} (PDF)`,
    keepLink:
      "Garde cette page en favori : ce lien, c'est ton exemplaire, alors garde-le précieusement et ne le partage pas. Perdu ? Écris à",
    keepLinkTail: "depuis l'adresse utilisée pour payer.",
    waiverDone:
      "Tu as demandé un accès immédiat au moment de payer : le droit de rétractation de 14 jours a donc pris fin dès que ton téléchargement était disponible. Un fichier défectueux est toujours remplacé (voir les",
    terms: "CGV",
    whereToStart: "Par où commencer",
    partnerBox: (funfitDiscount: string, younglaDiscount: string) =>
      `Entraîne-toi avec moi et suis chaque série et chaque repas sur FunFit, et équipe-toi chez YoungLA. Le code ${code.value} donne ${funfitDiscount} sur FunFit et ${younglaDiscount} chez YoungLA.`,
    bundle: {
      intro: "Deux choses à récupérer : ton programme tout de suite, et ton année de FunFit Premium dans l'app.",
      step: (n: number) => `Étape ${n}`,
      planTitle: "Ton programme",
      planNote: `Garde cette page en favori : ce lien, c'est ton exemplaire, alors ne le partage pas. Le programme t'attend aussi dans ton compte FunFit, sur le profil de ${site.firstName}.`,
      appTitle: "Ton année de FunFit Premium",
      appLead: "Télécharge FunFit et connecte-toi avec",
      appEmailFallback: "l'e-mail utilisé pour payer",
      appTail: ". Premium se débloque tout seul, et ton année commence ce jour-là.",
      otherEmail:
        "Connecté avec Apple en masquant ton e-mail, ou déjà sur FunFit avec un autre e-mail ? Ouvre cette page sur ce téléphone, avec FunFit installé et connecté, puis appuie sur :",
      unlock: "Débloquer FunFit sur ce téléphone",
      footer:
        "Un seul paiement, rien ne se renouvelle. Tu as demandé un accès immédiat au moment de payer : le droit de rétractation de 14 jours a donc pris fin dès que ton téléchargement et FunFit Premium étaient disponibles. Un souci ? Écris à",
      footerTail: "depuis l'adresse utilisée pour payer (voir les",
    },
  },

  api: {
    tooMany: "Trop d'essais. Attends une minute.",
    notOut: "Le programme n'est pas encore sorti. Inscris-toi sur la liste pour être prévenu.",
    consent: "Coche la case pour confirmer que tu veux ton téléchargement tout de suite.",
    bundleClosed: "Le pack n'est pas encore en vente.",
    notConnected: "Le paiement n'est pas encore branché. Réessaie bientôt.",
    checkoutDown: "Le paiement est indisponible pour le moment. Réessaie dans une minute.",
    stripeSubmit:
      "Téléchargement du PDF dès le paiement. Comme tu l'as confirmé, le droit de rétractation de 14 jours prend fin dès que ton téléchargement est disponible. Fichier défectueux ? On s'en occupe.",
    stripeSubmitBundle:
      "Téléchargement du PDF dès le paiement. Connecte-toi ensuite à l'app FunFit avec cet e-mail et ton année de Premium se débloque. Un seul paiement, rien ne se renouvelle. Comme tu l'as confirmé, le droit de rétractation de 14 jours prend fin dès que les deux sont disponibles.",
    tooManyDownloads: "Trop de téléchargements. Réessaie dans une minute.",
    downloadsDown: "Les téléchargements sont momentanément indisponibles. Réessaie dans une minute.",
    fileMissing: "Le téléchargement est momentanément indisponible. Écris-nous et on te l'envoie.",
    invalidRequest: "Requête invalide",
    tooLarge: "Requête trop volumineuse",
    badEmail: "Entre une adresse e-mail valide",
    busy: "Beaucoup d'inscriptions en ce moment. Réessaie dans une minute.",
    saveFailed: "Impossible d'enregistrer. Réessaie dans un instant.",
    listNotOpen: `La liste ouvre bientôt. Suis ${site.handle} pour la sortie.`,
    listDown: "Momentanément indisponible. Réessaie plus tard.",
  },
};
