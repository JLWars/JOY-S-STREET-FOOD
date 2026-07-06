export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  tagline: string;
  items: MenuItem[];
};

// ⚠️ CONTENU PLACEHOLDER — à remplacer par le vrai menu et les vrais tarifs du client
export const menu: MenuCategory[] = [
  {
    id: "pizzas",
    label: "Pizzas",
    tagline: "Pâte fine, cuisson au four, garnitures généreuses",
    items: [
      {
        name: "Margherita",
        description: "Sauce tomate, mozzarella, basilic",
        price: "9,50 €",
      },
      {
        name: "Regina",
        description: "Sauce tomate, mozzarella, jambon, champignons",
        price: "11,50 €",
      },
      {
        name: "Joy's Spéciale",
        description: "Sauce tomate, mozzarella, viande hachée, poivrons, oignons",
        price: "13,90 €",
      },
      {
        name: "Chèvre Miel",
        description: "Crème, mozzarella, chèvre, miel, noix",
        price: "12,50 €",
      },
    ],
  },
  {
    id: "tacos",
    label: "Tacos",
    tagline: "Généreux, sauce au choix, préparés minute",
    items: [
      {
        name: "Tacos Poulet",
        description: "Poulet mariné, frites, fromage, sauce au choix",
        price: "8,50 €",
      },
      {
        name: "Tacos Viande Hachée",
        description: "Viande hachée, frites, fromage, sauce au choix",
        price: "8,50 €",
      },
      {
        name: "Tacos Mixte",
        description: "Poulet + viande hachée, frites, fromage, sauce au choix",
        price: "9,90 €",
      },
      {
        name: "Tacos XL",
        description: "Double portion, 2 viandes, fromage fondu, sauce au choix",
        price: "11,90 €",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    tagline: "Pain moelleux, steak grillé minute",
    items: [
      {
        name: "Cheeseburger",
        description: "Steak, cheddar, salade, tomate, oignons",
        price: "7,90 €",
      },
      {
        name: "Joy's Burger",
        description: "Double steak, cheddar, bacon, sauce maison",
        price: "11,50 €",
      },
      {
        name: "Burger Chicken Crispy",
        description: "Poulet croustillant, salade, sauce burger",
        price: "9,50 €",
      },
    ],
  },
  {
    id: "crousty",
    label: "Crousty",
    tagline: "Croustillant dehors, tendre dedans",
    items: [
      {
        name: "Crousty Poulet (6 pièces)",
        description: "Filet de poulet pané croustillant",
        price: "6,50 €",
      },
      {
        name: "Crousty Menu",
        description: "6 pièces + frites + boisson",
        price: "9,90 €",
      },
    ],
  },
  {
    id: "sandwichs",
    label: "Sandwichs",
    tagline: "Simples, frais, efficaces",
    items: [
      {
        name: "Sandwich Kebab",
        description: "Viande de kebab, salade, tomate, oignons, sauce",
        price: "6,90 €",
      },
      {
        name: "Sandwich Américain",
        description: "Steak, fromage, salade, tomate, frites, sauce",
        price: "7,50 €",
      },
      {
        name: "Sandwich Thon",
        description: "Thon, œuf, salade, tomate, sauce",
        price: "6,50 €",
      },
    ],
  },
];
