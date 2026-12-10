export const DEMO_EMAIL = 'demo@slopbattle.local';
export const DEMO_PASSWORD_ENV = 'DEMO_USER_PASSWORD';
export const DEMO_COINS = 1000;

// A quantity above 1 is a duplicate.
export const DEMO_COLLECTION = [
  { title: 'Skibidi Toilet', quantity: 3 },
  { title: 'Ohio Final Boss', quantity: 1 },
  { title: 'Tung Tung Sahur', quantity: 1 },
  { title: 'Ballerina Cappuccina', quantity: 1 },
];

export function assertDemoSeedAllowed(
  env: NodeJS.ProcessEnv = process.env,
): void {
  if (env.NODE_ENV === 'production') {
    throw new Error(
      'db:seed:demo est interdit en production (NODE_ENV=production).',
    );
  }
}

export function readDemoPassword(env: NodeJS.ProcessEnv = process.env): string {
  const password = env[DEMO_PASSWORD_ENV];
  if (!password) {
    throw new Error(
      `La variable d'environnement ${DEMO_PASSWORD_ENV} est absente : définis le mot de passe du joueur de démo.`,
    );
  }
  return password;
}
