import type { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Heritage Bifold Wallet",
    price: 1299,
    originalPrice: 1599,
    category: "Wallets",
    image: "https://i.ibb.co/Ndt5L7k7/Screenshot-2026-06-27-164752.png",
    description:
      "Hand-stitched full-grain leather bifold wallet. Slim profile, generous card capacity, and a patina that deepens with time.",
    details: [
      "Full-grain vegetable-tanned leather",
      "6 card slots + 2 cash compartments",
      "Saddle-stitch construction",
      "Brass hardware accent",
    ],
    material: "Full-grain leather",
    colors: ["Tan", "Dark Brown", "Cognac"],
  },
  {
    id: 2,
    name: "Artisan Tote Bag",
    price: 4999,
    originalPrice: 6499,
    category: "Bags",
    image: "https://i.ibb.co/G3FJVWm7/Screenshot-2026-06-27-164845.png",
    description:
      "Structured carry-all crafted from thick pull-up leather. Develops a rich patina over years of daily use. Built to last a lifetime.",
    details: [
      "3mm pull-up leather body",
      "Solid brass rivets & buckles",
      "Suede-lined interior",
      "Interior zip pocket + 2 slip pockets",
    ],
    material: "Pull-up leather",
    sizes: ["Small (28cm)", "Medium (36cm)", "Large (42cm)"],
    colors: ["Honey Tan", "Mahogany", "Natural"],
  },
  {
    id: 3,
    name: "Slim Card Holder",
    price: 699,
    category: "Accessories",
    image: "https://i.ibb.co/HfvP3wbQ/Screenshot-2026-06-27-165053.png",
    description:
      "Minimalist card holder machined to razor-thin tolerances. Holds 4–8 cards without any bulk. The everyday carry essential.",
    details: [
      "4–8 card capacity",
      "Waxed thread saddle stitch",
      "Burnished edges by hand",
      "Fits front pocket perfectly",
    ],
    material: "Bridle leather",
    colors: ["Chestnut", "Black", "Tan"],
  },
  {
    id: 4,
    name: "Classic Leather Belt",
    price: 1899,
    originalPrice: 2299,
    category: "Belts",
    image: "https://i.ibb.co/xqG8LZDw/Screenshot-2026-06-27-170625.png",
    description:
      "Cut from a single piece of harness leather, this belt is built to outlast fashion. Traditional roller-bar buckle in aged brass.",
    details: [
      "Single-piece harness leather",
      "Aged brass roller-bar buckle",
      "38mm width",
      "Hand-beveled & burnished edges",
    ],
    material: "Harness leather",
    sizes: ["28\"", "30\"", "32\"", "34\"", "36\"", "38\"", "40\""],
    colors: ["Dark Tan", "Dark Brown", "Black"],
  },
];
