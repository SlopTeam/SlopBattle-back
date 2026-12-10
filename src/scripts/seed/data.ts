// Seed content, reviewed in PR. Pure data: no database access, so it can be unit-tested.

export const RARITIES = [
  { name: 'Mid', sortOrder: 1 },
  { name: 'Based', sortOrder: 2 },
  { name: 'Sigma', sortOrder: 3 },
  { name: 'Chad', sortOrder: 4 },
  { name: 'Ascended', sortOrder: 5 },
  { name: 'Goated', sortOrder: 6 },
];

export const CATEGORIES = ['Brainrot', 'Meme FR', 'Gaming', 'Internet'];

export const TYPES = ['Créature', 'Personnage', 'Objet', 'Concept'];

export interface SeedCard {
  title: string;
  description: string;
  rarity: string;
  categories: string[];
  types: string[];
}

// No image on purpose: media are added later from the back-office.
export const CARDS: SeedCard[] = [
  {
    title: 'Skibidi Toilet',
    description:
      'Une tête qui chante dans des toilettes. Personne ne sait pourquoi.',
    rarity: 'Mid',
    categories: ['Brainrot'],
    types: ['Personnage'],
  },
  {
    title: 'Le Chat qui Danse',
    description: 'Il danse sur le même refrain depuis des heures.',
    rarity: 'Mid',
    categories: ['Internet'],
    types: ['Créature'],
  },
  {
    title: 'Bonjour Tout le Monde',
    description: 'Le salut qui lance chaque vidéo de mauvaise qualité.',
    rarity: 'Mid',
    categories: ['Meme FR', 'Internet'],
    types: ['Concept'],
  },
  {
    title: 'Ohio Final Boss',
    description: 'Là-bas, tout est possible. Surtout le pire.',
    rarity: 'Based',
    categories: ['Brainrot', 'Internet'],
    types: ['Personnage', 'Concept'],
  },
  {
    title: 'Le Pouce Bleu',
    description: 'Il valide tout, même ce qui ne devrait pas l’être.',
    rarity: 'Based',
    categories: ['Meme FR'],
    types: ['Objet'],
  },
  {
    title: 'Noob Pro',
    description: 'Mort en trois secondes, mais très sûr de lui.',
    rarity: 'Based',
    categories: ['Gaming'],
    types: ['Personnage'],
  },
  {
    title: 'Tung Tung Sahur',
    description:
      'Un bâton, un tambour, et une présence inquiétante à 3 h du matin.',
    rarity: 'Sigma',
    categories: ['Brainrot'],
    types: ['Créature', 'Personnage'],
  },
  {
    title: 'Le Café du Lundi',
    description: 'Le seul à comprendre ta fatigue.',
    rarity: 'Sigma',
    categories: ['Meme FR'],
    types: ['Objet'],
  },
  {
    title: 'Speedrunner Anonyme',
    description: 'Il a fini le jeu avant que tu aies lancé le téléchargement.',
    rarity: 'Sigma',
    categories: ['Gaming', 'Internet'],
    types: ['Personnage'],
  },
  {
    title: 'Ballerina Cappuccina',
    description: 'Une tête de tasse, un tutu, et beaucoup de grâce.',
    rarity: 'Chad',
    categories: ['Brainrot'],
    types: ['Personnage', 'Objet'],
  },
  {
    title: 'Le Baguette Man',
    description: 'Béret, baguette, et une confiance inébranlable.',
    rarity: 'Chad',
    categories: ['Meme FR'],
    types: ['Personnage'],
  },
  {
    title: 'Le Boss Final du Lobby',
    description: 'Il t’attend à la sortie du tutoriel.',
    rarity: 'Chad',
    categories: ['Gaming'],
    types: ['Créature'],
  },
  {
    title: 'Tralalero Tralala',
    description: 'Un requin en baskets qui court plus vite que tes excuses.',
    rarity: 'Ascended',
    categories: ['Brainrot', 'Internet'],
    types: ['Créature'],
  },
  {
    title: 'La Grosse Réf',
    description: 'Tout le monde l’a comprise, sauf toi.',
    rarity: 'Ascended',
    categories: ['Meme FR', 'Internet'],
    types: ['Concept'],
  },
  {
    title: 'Le Lag Éternel',
    description: 'Il frappe toujours au pire moment du combat.',
    rarity: 'Ascended',
    categories: ['Gaming'],
    types: ['Concept', 'Créature'],
  },
  {
    title: 'Bombardino Crocodilo',
    description: 'Un crocodile bombardier. Rien de plus à savoir.',
    rarity: 'Goated',
    categories: ['Brainrot', 'Gaming'],
    types: ['Créature', 'Personnage'],
  },
  {
    title: 'Le Roi du Rizz',
    description: 'Une seule réplique et la pièce entière se retourne.',
    rarity: 'Goated',
    categories: ['Brainrot', 'Meme FR'],
    types: ['Personnage'],
  },
  {
    title: 'L’Algorithme Suprême',
    description: 'Il sait ce que tu veux regarder avant toi.',
    rarity: 'Goated',
    categories: ['Internet'],
    types: ['Concept', 'Objet'],
  },
];

export const STARTER_BOOSTER = {
  name: 'Starter',
  type: 'standard',
  price: 100,
  numberOfCards: 5,
  imageUrl: 'https://placehold.co/400x600?text=Starter',
  isActive: true,
  // Drop rates in thousandths (1000 = 100 %), one per rarity.
  dropRates: {
    Mid: 450,
    Based: 250,
    Sigma: 150,
    Chad: 100,
    Ascended: 40,
    Goated: 10,
  } as Record<string, number>,
  featuredCards: ['Bombardino Crocodilo', 'Tralalero Tralala'],
};

const ONE_YEAR_DAYS = 365;

/** Availability window recomputed on every run: from `now` to one year later. */
export function buildAvailabilityWindow(now: Date = new Date()): {
  availableFrom: Date;
  availableUntil: Date;
} {
  const availableUntil = new Date(now);
  availableUntil.setDate(availableUntil.getDate() + ONE_YEAR_DAYS);
  return { availableFrom: new Date(now), availableUntil };
}
