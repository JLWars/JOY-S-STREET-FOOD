export const SITE = {
  name: "Joy's Street Food",
  phoneDisplay: "04 94 53 19 12",
  phoneHref: "tel:+33494531912",
  address: "1623 Rue des Combattants d'Afrique du Nord, 83600 Fréjus",
  mapsDirectionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=1623+Rue+des+Combattants+d%27Afrique+du+Nord%2C+83600+Fr%C3%A9jus",
  // Généré via Google Maps > Partager > Intégrer une carte, pour l'adresse exacte ci-dessus.
  mapsEmbedSrc:
    "https://www.google.com/maps?q=1623+Rue+des+Combattants+d%27Afrique+du+Nord%2C+83600+Fr%C3%A9jus&output=embed",
  averageBudget: "10-20€ / personne",
  // ⚠️ PLACEHOLDER — horaires à confirmer avec le client avant mise en ligne
  hours: [
    { days: "Lundi - Vendredi", ranges: "11h - 14h  /  17h - 22h" },
    { days: "Samedi - Dimanche", ranges: "17h - 22h" },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Menu" },
  { href: "/infos-pratiques", label: "Infos pratiques" },
] as const;

export type OrderMode = {
  id: "sur-place" | "a-emporter" | "livraison";
  label: string;
  description: string;
};

export const ORDER_MODES: OrderMode[] = [
  {
    id: "sur-place",
    label: "Sur place",
    description: "Installez-vous et dégustez fraîchement préparé.",
  },
  {
    id: "a-emporter",
    label: "À emporter",
    description: "Commandez par téléphone, récupérez rapidement.",
  },
  {
    id: "livraison",
    label: "Livraison",
    description: "Livré chez vous, contactez-nous pour la zone et les délais.",
  },
];
