/** Returns an integer in [0, max). Default is the CSPRNG; the engine uses seededRng(random seed) so a draw can be replayed. */
export type Rng = (max: number) => number;
